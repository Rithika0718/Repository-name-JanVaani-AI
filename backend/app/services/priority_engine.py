import math
from typing import Dict, Any, List
from backend.app.models.models import Village, Complaint

def compute_priority_score(
    village: Village,
    complaints: List[Complaint],
    estimated_budget: float,
    category: str
) -> Dict[str, Any]:
    """
    Computes a composite priority score (0-100) dynamically.
    Factors:
    - Citizen Demand (20%): Volume of complaints in the category for this village.
    - Population Impact (15%): Population scale.
    - Infrastructure Deficit (15%): Estimated based on category complaints ratio.
    - Distance to Services (12%): Hardcoded estimation based on village location.
    - Budget Efficiency (12%): Cost per beneficiary ratio.
    - Plan Alignment (10%): Alignment score.
    - Historical Requests (8%): Cumulative repeat issues.
    - Urgency Score (8%): Ratio of critical-urgency complaints.
    """
    
    # 1. Citizen Demand (Score 0-100)
    category_complaints = [c for c in complaints if c.category == category]
    demand_count = len(category_complaints)
    # Scale demand logarithmic base
    citizen_demand_score = min(100, int(15 * math.log(demand_count + 1) + (demand_count * 2)))
    
    # 2. Population Impact (Score 0-100)
    # Sulur has 52k, Pollachi 95k, Ettimadai 12k. Scale linearly relative to 100k maximum.
    population_impact_score = min(100, int((village.population / 100000) * 100))
    if population_impact_score < 30:
        population_impact_score = 30 # Baseline impact
        
    # 3. Infrastructure Deficit (Score 0-100)
    # The more unresolved complaints exist, the higher the deficit
    unresolved_count = len([c for c in category_complaints if c.status != "resolved"])
    infra_deficit_score = min(100, 40 + min(60, unresolved_count * 5))
    
    # 4. Distance to Services (Score 0-100)
    # Remote villages get higher score. Simulate based on block name
    if village.block in ["Valparai", "Mettupalayam"]:
        distance_score = 90  # Hills / forest edges
    elif village.block in ["Sulur", "Perur"]:
        distance_score = 60  # Semi-urban
    else:
        distance_score = 75  # Rural plains

    # 5. Budget Efficiency (Score 0-100)
    # Cost per beneficiary = budget / (population * 0.1)
    beneficiaries = max(100, int(village.population * 0.1))
    cost_per_beneficiary = estimated_budget / beneficiaries
    # Low cost per beneficiary is highly efficient (score 100). High cost gets lower score.
    if cost_per_beneficiary <= 1000:
        budget_efficiency_score = 95
    elif cost_per_beneficiary <= 5000:
        budget_efficiency_score = 85
    elif cost_per_beneficiary <= 20000:
        budget_efficiency_score = 75
    else:
        budget_efficiency_score = 60
        
    # 6. Plan Alignment (Score 0-100)
    # Preset policy compliance indicator
    plan_alignment_score = 90
    
    # 7. Historical Requests (Score 0-100)
    # Total historical submissions count
    historical_requests_score = min(100, int(10 * math.log(len(complaints) + 1) + 20))
    
    # 8. Urgency Score (Score 0-100)
    critical_complaints = [c for c in category_complaints if c.urgency == "critical"]
    if category_complaints:
        urgency_ratio = len(critical_complaints) / len(category_complaints)
    else:
        urgency_ratio = 0.0
    urgency_score = int(40 + (urgency_ratio * 60))
    
    # Weighted composite total
    composite_score = int(
        (citizen_demand_score * 0.20) +
        (population_impact_score * 0.15) +
        (infra_deficit_score * 0.15) +
        (distance_score * 0.12) +
        (budget_efficiency_score * 0.12) +
        (plan_alignment_score * 0.10) +
        (historical_requests_score * 0.08) +
        (urgency_score * 0.08)
    )
    
    # Normalize limits
    composite_score = max(30, min(99, composite_score))
    
    # Determine general priority tag
    if composite_score >= 85:
        priority_level = "critical"
    elif composite_score >= 70:
        priority_level = "high"
    elif composite_score >= 50:
        priority_level = "medium"
    else:
        priority_level = "low"
        
    return {
        "composite_score": composite_score,
        "priority_level": priority_level,
        "breakdown": {
            "citizenDemand": citizen_demand_score,
            "populationImpact": population_impact_score,
            "infrastructureDeficit": infra_deficit_score,
            "distanceToServices": distance_score,
            "budgetEfficiency": budget_efficiency_score,
            "planAlignment": plan_alignment_score,
            "historicalRequests": historical_requests_score,
            "urgencyScore": urgency_score
        }
    }
