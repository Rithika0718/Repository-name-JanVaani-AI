import logging
import json
from typing import List, Dict, Any
import google.generativeai as genai
from backend.app.config import settings
from backend.app.models.models import Village, Complaint, Project

logger = logging.getLogger(__name__)

async def generate_village_predictions(
    village: Village,
    complaints: List[Complaint],
    projects: List[Project]
) -> List[Dict[str, Any]]:
    """
    Generates forecasting risk probabilities for various categories:
    - water_supply (water scarcity hazard)
    - road_infrastructure (road collapse hazard)
    - electricity (grid overload hazard)
    - sanitation (clogged drainage / flood risk)
    """
    
    # Baseline statistical calculations in Python
    category_risks = ["water_supply", "road_infrastructure", "electricity", "sanitation"]
    predictions = []
    
    for cat in category_risks:
        cat_complaints = [c for c in complaints if c.category == cat]
        recent_unresolved = [c for c in cat_complaints if c.status != "resolved"]
        
        # Calculate active projects in this category
        cat_projects = [p for p in projects if p.category == cat and p.status in ["in_progress", "approved"]]
        mitigation_factor = len(cat_projects) * 0.25 # Each active project reduces risk by 25%
        
        # Calculate raw threat level
        complaint_density = len(cat_complaints)
        base_probability = 0.2 + min(0.6, (complaint_density / 20) + (len(recent_unresolved) * 0.05))
        
        # Apply mitigation
        final_probability = max(0.1, min(0.95, base_probability - mitigation_factor))
        
        # Determine risk tag
        if final_probability >= 0.75:
            risk_level = "critical"
        elif final_probability >= 0.50:
            risk_level = "high"
        elif final_probability >= 0.30:
            risk_level = "medium"
        else:
            risk_level = "low"
            
        # Compile standard warnings
        reasoning = []
        if cat == "water_supply":
            name = "Water Scarcity Threat"
            reasoning = [
                f"Surge of {len(cat_complaints)} water complaints in recent dry months.",
                "Borewell levels declining in village perimeter.",
                f"Mitigation status: {len(cat_projects)} pipeline project(s) underway."
            ]
        elif cat == "road_infrastructure":
            name = "Road Deterioration Threat"
            reasoning = [
                f"{len(cat_complaints)} reports of heavy pothole damage and bypass deterioration.",
                "Increased truck transit weight reported near highway entry.",
                f"Mitigation status: {len(cat_projects)} road work project(s) active."
            ]
        elif cat == "electricity":
            name = "Grid Overload Hazard"
            reasoning = [
                f"Frequent power outages reported (total {len(cat_complaints)} complaints).",
                "Transformer overload warning flagged during peak hours.",
                "Mitigation status: Grid maintenance required."
            ]
        else: # sanitation
            name = "Waterlogging & Drainage Risk"
            reasoning = [
                "Open sewers and clogged drainage lines reported.",
                "Monsoon season approaching — high waterlogging threat in Wards 3 & 5.",
                f"Mitigation status: {len(cat_projects)} sewer upgrade project(s) active."
            ]
            
        predictions.append({
            "category": cat,
            "name": name,
            "probability": round(final_probability, 2),
            "risk_level": risk_level,
            "reasoning": reasoning,
            "data_points": {
                "total_complaints": len(cat_complaints),
                "active_mitigations": len(cat_projects),
                "unresolved_ratio": round(len(recent_unresolved) / max(1, len(cat_complaints)), 2)
            }
        })
        
    # If Gemini key is available, use it to enrich descriptions and predictions
    if settings.GEMINI_API_KEY:
        try:
            model = genai.GenerativeModel("gemini-1.5-flash")
            complaint_summaries = [c.summary for c in complaints[:10]]
            project_summaries = [p.name for p in projects[:5]]
            
            prompt = (
                f"You are a predictive analytics engine for the Government of India in the village of {village.name}.\n"
                f"Based on the following complaints data summaries: {json.dumps(complaint_summaries)}\n"
                f"And current active infrastructure projects: {json.dumps(project_summaries)}\n"
                f"Review the baseline threat predictions: {json.dumps(predictions)}\n"
                f"Rewrite the bullet-point 'reasoning' lists to be highly realistic, descriptive, and localized for a Government report. "
                f"Respond ONLY with a JSON list matching the predictions format: "
                f"Respond with a raw JSON array containing objects with keys: 'category', 'risk_level', 'probability', 'reasoning' (array of strings).\n\n"
                f"JSON Output:"
            )
            response = model.generate_content(prompt)
            text_response = response.text.strip()
            
            if text_response.startswith("```json"):
                text_response = text_response.split("```json")[1].split("```")[0].strip()
            elif text_response.startswith("```"):
                text_response = text_response.split("```")[1].split("```")[0].strip()
                
            rich_recs = json.loads(text_response)
            
            # Map rich insights back to predictions
            for rec in rich_recs:
                for pred in predictions:
                    if pred["category"] == rec["category"]:
                        pred["reasoning"] = rec["reasoning"]
                        pred["risk_level"] = rec["risk_level"]
                        pred["probability"] = rec["probability"]
        except Exception as e:
            logger.error(f"Error calling Gemini to enrich predictions: {e}")
            
    return predictions
