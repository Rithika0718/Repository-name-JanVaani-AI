import json
import logging
from typing import Dict, Any, Optional
import google.generativeai as genai
from backend.app.config import settings

logger = logging.getLogger(__name__)

# Initialize Gemini if API key is provided
if settings.GEMINI_API_KEY:
    genai.configure(api_key=settings.GEMINI_API_KEY)
    logger.info("Google Gemini API configured successfully.")
else:
    logger.warning("GEMINI_API_KEY is not set. Using local mock fallbacks for AI features.")

async def translate_text(text: str, target_lang: str = "English") -> str:
    """Translates regional text to the target language (default: English) using Gemini."""
    if not text.strip():
        return ""

    if not settings.GEMINI_API_KEY:
        # Fallback: return original text
        return text

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        prompt = (
            f"You are a translation assistant for the Government of India. "
            f"Translate the following regional text to {target_lang}. "
            f"Only return the translated text without comments or introductions:\n\n{text}"
        )
        response = model.generate_content(prompt)
        return response.text.strip()
    except Exception as e:
        logger.error(f"Error in translate_text: {e}")
        return text

async def classify_complaint(text: str) -> Dict[str, Any]:
    """Classifies citizen complaint text into category, urgency, department, sentiment, and theme."""
    default_response = {
        "category": "other",
        "urgency": "medium",
        "sentiment": "neutral",
        "theme": "General",
        "department": "Public Grievance",
        "severity": 5,
        "confidence": 0.5
    }

    if not text.strip():
        return default_response

    # Local keyword check fallback
    lower_text = text.lower()
    if not settings.GEMINI_API_KEY:
        if any(w in lower_text for w in ["road", "pothole", "bridge", "highway", "pavement"]):
            return {**default_response, "category": "road_infrastructure", "urgency": "high", "theme": "Road Repair", "department": "Public Works Department (PWD)"}
        if any(w in lower_text for w in ["water", "borewell", "pipe", "leak", "tanker"]):
            return {**default_response, "category": "water_supply", "urgency": "critical", "theme": "Water Shortage", "department": "Municipal Water Board"}
        if any(w in lower_text for w in ["power", "electricity", "light", "transformer", "blackout"]):
            return {**default_response, "category": "electricity", "urgency": "medium", "theme": "Street Lighting", "department": "Electricity Board (TNEB)"}
        if any(w in lower_text for w in ["hospital", "doctor", "medicine", "clinic", "phc", "nurse"]):
            return {**default_response, "category": "healthcare", "urgency": "critical", "theme": "Doctor Shortage", "department": "District Health Office"}
        if any(w in lower_text for w in ["school", "education", "classroom", "teacher", "student"]):
            return {**default_response, "category": "education", "urgency": "medium", "theme": "School Infrastructure", "department": "School Education Department"}
        return default_response

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        prompt = (
            "You are an AI Classifier for the Government of India's JanVaani AI Governance Platform.\n"
            "Analyze this citizen complaint and categorize it. You MUST respond ONLY with a raw JSON object containing these keys:\n"
            "- 'category': String matching one of: 'road_infrastructure', 'water_supply', 'electricity', 'healthcare', 'education', 'sanitation', 'waste_management', 'transportation', 'agriculture', 'public_safety', 'housing', 'employment', 'other'\n"
            "- 'urgency': String matching one of: 'critical', 'high', 'medium', 'low'\n"
            "- 'sentiment': String matching one of: 'positive', 'negative', 'neutral'\n"
            "- 'theme': Short 2-3 word string summary of the core topic (e.g., 'Borewell Repair', 'Pothole Fix')\n"
            "- 'department': Official governmental department to assign this to\n"
            "- 'severity': Integer scale 1 to 10 rating the issue seriousness\n"
            "- 'confidence': Float 0.0 to 1.0 confidence rating of classification\n\n"
            f"Citizen Complaint: \"{text}\"\n\nJSON Output:"
        )
        response = model.generate_content(prompt)
        text_response = response.text.strip()
        
        # Strip potential markdown code blocks
        if text_response.startswith("```json"):
            text_response = text_response.split("```json")[1].split("```")[0].strip()
        elif text_response.startswith("```"):
            text_response = text_response.split("```")[1].split("```")[0].strip()

        result = json.loads(text_response)
        return {**default_response, **result}
    except Exception as e:
        logger.error(f"Error in classify_complaint: {e}")
        return default_response

async def analyze_complaint_image(image_bytes: bytes, mime_type: str = "image/jpeg") -> Dict[str, Any]:
    """Analyzes uploaded image bytes using Gemini Vision to detect infrastructure damage."""
    default_response = {
        "issue_detected": "Unknown Damage",
        "description": "Visual evaluation is not available (mock fallback).",
        "severity": "medium",
        "confidence": 0.5
    }

    if not settings.GEMINI_API_KEY:
        return default_response

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        image_part = {
            "mime_type": mime_type,
            "data": image_bytes
        }
        prompt = (
            "You are a Government Civil Inspector AI. Inspect this citizen-submitted grievance photo. "
            "Detect the core issue (e.g., road potholes, garbage dumping, flooding/waterlogging, broken streetlight, or illegal construction). "
            "Explain what you see in the photo and estimate the severity. "
            "Respond ONLY with a JSON object containing keys:\n"
            "- 'issue_detected': Name of the issue (e.g., 'Road Potholes')\n"
            "- 'description': Short 1-2 sentence description of the damage observed\n"
            "- 'severity': 'critical', 'high', 'medium', or 'low'\n"
            "- 'confidence': Float 0.0 to 1.0\n\nJSON Output:"
        )
        response = model.generate_content([prompt, image_part])
        text_response = response.text.strip()

        # Clean markdown code blocks
        if text_response.startswith("```json"):
            text_response = text_response.split("```json")[1].split("```")[0].strip()
        elif text_response.startswith("```"):
            text_response = text_response.split("```")[1].split("```")[0].strip()

        result = json.loads(text_response)
        return {**default_response, **result}
    except Exception as e:
        logger.error(f"Error in analyze_complaint_image: {e}")
        return default_response
