import asyncio
import datetime
import random
from sqlalchemy.future import select
from backend.app.database.session import AsyncSessionLocal, Base, engine
from backend.app.models.models import User, Village, Complaint, Project, Recommendation, DevelopmentPlan, Report
from backend.app.auth.auth import get_password_hash

# ─── Villages ───
VILLAGES_SEED = [
    { "id": "v1", "name": "Sulur", "block": "Sulur", "district": "Coimbatore", "state": "Tamil Nadu", "population": 52340, "lat": 11.0382, "lng": 77.1270, "ward_count": 18 },
    { "id": "v2", "name": "Pollachi", "block": "Pollachi", "district": "Coimbatore", "state": "Tamil Nadu", "population": 95682, "lat": 10.6580, "lng": 77.0082, "ward_count": 36 },
    { "id": "v3", "name": "Mettupalayam", "block": "Mettupalayam", "district": "Coimbatore", "state": "Tamil Nadu", "population": 75430, "lat": 11.2990, "lng": 76.9378, "ward_count": 24 },
    { "id": "v4", "name": "Annur", "block": "Annur", "district": "Coimbatore", "state": "Tamil Nadu", "population": 28710, "lat": 11.2340, "lng": 77.1080, "ward_count": 12 },
    { "id": "v5", "name": "Kinathukadavu", "block": "Kinathukadavu", "district": "Coimbatore", "state": "Tamil Nadu", "population": 18920, "lat": 10.8020, "lng": 76.9880, "ward_count": 8 },
    { "id": "v6", "name": "Perur", "block": "Perur", "district": "Coimbatore", "state": "Tamil Nadu", "population": 34560, "lat": 10.9670, "lng": 76.9130, "ward_count": 14 },
    { "id": "v7", "name": "Madukkarai", "block": "Madukkarai", "district": "Coimbatore", "state": "Tamil Nadu", "population": 45230, "lat": 10.9120, "lng": 76.9560, "ward_count": 16 },
    { "id": "v8", "name": "Thondamuthur", "block": "Thondamuthur", "district": "Coimbatore", "state": "Tamil Nadu", "population": 22890, "lat": 11.0150, "lng": 76.8340, "ward_count": 10 },
    { "id": "v9", "name": "Karamadai", "block": "Karamadai", "district": "Coimbatore", "state": "Tamil Nadu", "population": 41670, "lat": 11.2460, "lng": 76.9580, "ward_count": 15 },
    { "id": "v10", "name": "Valparai", "block": "Valparai", "district": "Coimbatore", "state": "Tamil Nadu", "population": 31250, "lat": 10.3270, "lng": 76.9510, "ward_count": 12 },
    { "id": "v11", "name": "Sarcarsamakulam", "block": "Sulur", "district": "Coimbatore", "state": "Tamil Nadu", "population": 15340, "lat": 11.0820, "lng": 77.0630, "ward_count": 6 },
    { "id": "v12", "name": "Vadavalli", "block": "Perur", "district": "Coimbatore", "state": "Tamil Nadu", "population": 38740, "lat": 11.0210, "lng": 76.9010, "ward_count": 14 },
    { "id": "v13", "name": "Kovaipudur", "block": "Madukkarai", "district": "Coimbatore", "state": "Tamil Nadu", "population": 27650, "lat": 10.9550, "lng": 76.8920, "ward_count": 10 },
    { "id": "v14", "name": "Narasimhanaickenpalayam", "block": "Annur", "district": "Coimbatore", "state": "Tamil Nadu", "population": 19870, "lat": 11.1890, "lng": 77.0940, "ward_count": 8 },
    { "id": "v15", "name": "Ettimadai", "block": "Madukkarai", "district": "Coimbatore", "state": "Tamil Nadu", "population": 12430, "lat": 10.9050, "lng": 76.8440, "ward_count": 5 }
]

# ─── Initial Recommendations ───
RECS_SEED = [
    {
        "id": "rec-001",
        "project_name": "Road Upgrade — Sulur to Highway NH-47 Connector",
        "village_id": "v1",
        "category": "road_infrastructure",
        "priority_score": 94,
        "priority": "critical",
        "reasoning": [
            "Highest citizen demand category with 847 related submissions in 6 months",
            "Estimated 5,400 direct beneficiaries across 3 wards",
            "Critical school accessibility improvement — 1,200 students use this route daily",
            "Nearest hospital accessibility reduced from 45 min to 18 min",
            "Strong alignment with District Development Plan 2025-2030 road network targets",
            "Cost-effective — ₹2.8 Cr for 4.2 km stretch with 15-year projected utility"
        ],
        "beneficiaries": 5400,
        "estimated_budget": 28000000.0,
        "budget_unit": "Cr",
        "score_breakdown": { "citizenDemand": 95, "populationImpact": 88, "infrastructureDeficit": 92, "distanceToServices": 90, "budgetEfficiency": 85, "planAlignment": 96, "historicalRequests": 91, "urgencyScore": 94 },
        "linked_submissions": 847,
        "projected_impact": { "travelTimeReduction": "60% reduction in commute time", "serviceAccessibility": "3 new services within 15 min reach", "satisfactionImprovement": "22% projected increase", "budgetUtilization": "94% cost efficiency rating" },
        "alignment_tags": ["District Dev Plan", "NH Connectivity", "School Safety", "Healthcare Access"]
    },
    {
        "id": "rec-002",
        "project_name": "Water Supply Network — Pollachi East Zone",
        "village_id": "v2",
        "category": "water_supply",
        "priority_score": 89,
        "priority": "critical",
        "reasoning": [
            "623 citizen complaints about water supply in the past 4 months",
            "Population density zone serving 8,200 residents",
            "Current supply covers only 40% of households",
            "Water quality test results show contamination in 3 borewells",
            "Alignment with Jal Jeevan Mission functional household tap targets"
        ],
        "beneficiaries": 8200,
        "estimated_budget": 45000000.0,
        "budget_unit": "Cr",
        "score_breakdown": { "citizenDemand": 92, "populationImpact": 95, "infrastructureDeficit": 88, "distanceToServices": 78, "budgetEfficiency": 82, "planAlignment": 90, "historicalRequests": 87, "urgencyScore": 91 },
        "linked_submissions": 623,
        "projected_impact": { "travelTimeReduction": "90% reduction in water fetching time", "serviceAccessibility": "Full coverage for 8,200 residents", "satisfactionImprovement": "35% projected increase", "budgetUtilization": "88% cost efficiency rating" },
        "alignment_tags": ["Jal Jeevan Mission", "Public Health", "Women Empowerment", "SDG Goal 6"]
    },
    {
        "id": "rec-003",
        "project_name": "Primary Health Centre Upgrade — Mettupalayam",
        "village_id": "v3",
        "category": "healthcare",
        "priority_score": 86,
        "priority": "critical",
        "reasoning": [
            "412 healthcare-related complaints from Mettupalayam block",
            "Nearest hospital is 25 km away with no ambulance service",
            "PHC has been without a resident doctor for 4 months",
            "Maternal health emergency response time exceeds safe thresholds",
            "Serves tribal population in nearby hill areas with limited mobility"
        ],
        "beneficiaries": 12500,
        "estimated_budget": 35000000.0,
        "budget_unit": "Cr",
        "score_breakdown": { "citizenDemand": 85, "populationImpact": 92, "infrastructureDeficit": 90, "distanceToServices": 95, "budgetEfficiency": 78, "planAlignment": 88, "historicalRequests": 80, "urgencyScore": 89 },
        "linked_submissions": 412,
        "projected_impact": { "travelTimeReduction": "75% reduction in healthcare access time", "serviceAccessibility": "5 new specialties available locally", "satisfactionImprovement": "28% projected increase", "budgetUtilization": "82% cost efficiency rating" },
        "alignment_tags": ["National Health Mission", "Tribal Welfare", "Maternal Health", "SDG Goal 3"]
    },
    {
        "id": "rec-004",
        "project_name": "Solar Street Lighting — Annur Municipality",
        "village_id": "v4",
        "category": "electricity",
        "priority_score": 78,
        "priority": "high",
        "reasoning": [
            "289 complaints about non-functional street lights and safety concerns",
            "Crime incidents increased 40% in poorly lit areas",
            "Solar installation reduces recurring electricity costs by 70%",
            "Covers 42 streets across 8 wards",
            "Supports Smart City mission renewable energy targets"
        ],
        "beneficiaries": 28710,
        "estimated_budget": 12000000.0,
        "budget_unit": "Cr",
        "score_breakdown": { "citizenDemand": 78, "populationImpact": 80, "infrastructureDeficit": 75, "distanceToServices": 60, "budgetEfficiency": 90, "planAlignment": 82, "historicalRequests": 72, "urgencyScore": 76 },
        "linked_submissions": 289,
        "projected_impact": { "travelTimeReduction": "N/A — safety improvement project", "serviceAccessibility": "100% street coverage target", "satisfactionImprovement": "18% projected increase", "budgetUtilization": "91% cost efficiency rating" },
        "alignment_tags": ["Smart City", "Public Safety", "Renewable Energy", "Crime Reduction"]
    }
]

# Seed complaint templates
COMPLAINT_TEMPLATES = {
    "road_infrastructure": [
        "The main road connecting our village to the highway has been severely damaged for over 6 months. Heavy trucks have created deep potholes making it dangerous for two-wheelers.",
        "Street lights on the bypass road are not functioning. Accidents have increased at night near the school zone.",
        "We need a proper bridge over the canal near the agricultural market. During monsoon, the temporary bridge gets submerged."
    ],
    "water_supply": [
        "Our ward has not received piped water supply for the past 3 weeks. We are dependent on private tankers which is costly.",
        "The borewell in our area has dried up. Over 200 families are affected. We need a new borewell immediately.",
        "Water contamination has been reported in our area. Several children have fallen sick with waterborne diseases."
    ],
    "electricity": [
        "Frequent power cuts lasting 4-6 hours daily are affecting small businesses. Transformer replacement was promised.",
        "Multiple streetlights in our ward have been non-functional for months. Crime incidents are up.",
        "The transformer serving our agricultural area is overloaded. Voltage fluctuations damage motor pumps."
    ],
    "healthcare": [
        "The primary health centre in our village has been functioning without a doctor for 4 months. Travel is needed.",
        "We need a 24/7 ambulance service. Last month, a pregnant woman had complications and delay occurred.",
        "The government hospital needs additional beds. Currently patients are referred to private hospitals."
    ],
    "education": [
        "The government school building roof is leaking. During monsoon, classes cannot be conducted properly.",
        "We need a computer lab in our middle school. Students from rural areas fall behind in digital literacy.",
        "The school does not have adequate toilet facilities. Girl students skip school."
    ]
}

async def seed_db():
    print("Initializing Database tables...")
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        # 1. Seed MP User
        result = await session.execute(select(User).where(User.email == "mp.coimbatore@gov.in"))
        mp_user = result.scalar_one_or_none()
        if not mp_user:
            print("Seeding Users...")
            mp_user = User(
                email="mp.coimbatore@gov.in",
                name="Dr. K. Nandakumar",
                password_hash=get_password_hash("password123"),
                role="mp",
                constituency="Coimbatore",
                district="Coimbatore",
                state="Tamil Nadu",
                avatar=""
            )
            session.add(mp_user)
            await session.flush()

        # 2. Seed Villages
        result = await session.execute(select(Village))
        if not result.scalars().first():
            print("Seeding Villages...")
            for v_data in VILLAGES_SEED:
                village = Village(**v_data)
                session.add(village)
            await session.flush()

        # 3. Seed Recommendations & Projects
        result = await session.execute(select(Recommendation))
        if not result.scalars().first():
            print("Seeding Recommendations & Projects...")
            for idx, r_data in enumerate(RECS_SEED):
                rec = Recommendation(
                    id=r_data["id"],
                    project_name=r_data["project_name"],
                    village_id=r_data["village_id"],
                    category=r_data["category"],
                    priority_score=r_data["priority_score"],
                    priority=r_data["priority"],
                    beneficiaries=r_data["beneficiaries"],
                    estimated_budget=r_data["estimated_budget"],
                    budget_unit=r_data["budget_unit"],
                    linked_submissions=r_data["linked_submissions"]
                )
                rec.reasoning = r_data["reasoning"]
                rec.score_breakdown = r_data["score_breakdown"]
                rec.projected_impact = r_data["projected_impact"]
                rec.alignment_tags = r_data["alignment_tags"]
                session.add(rec)

                # Create corresponding Project
                project = Project(
                    id=f"proj-{str(idx + 1).zfill(3)}",
                    name=r_data["project_name"],
                    description=". ".join(r_data["reasoning"]),
                    village_id=r_data["village_id"],
                    category=r_data["category"],
                    priority=r_data["priority"],
                    priority_score=r_data["priority_score"],
                    status="in_progress" if idx == 0 else "approved" if idx < 3 else "proposed",
                    budget=r_data["estimated_budget"],
                    budget_allocated=r_data["estimated_budget"] * (0.8 if idx < 3 else 0.3),
                    start_date="2026-07-01",
                    end_date="2027-03-31",
                    beneficiaries=r_data["beneficiaries"],
                    completion_percentage=35 if idx == 0 else 15 if idx == 1 else 0,
                    assigned_to="District Engineer" if idx == 0 else "Jal Nigam" if idx == 1 else "DHO Office",
                    linked_recommendation=r_data["id"]
                )
                project.activity_log = [
                    { "id": f"log-{idx}-1", "action": "Created", "description": "Project created from AI recommendation", "user": "System", "timestamp": "2026-06-20T10:00:00Z" },
                    { "id": f"log-{idx}-2", "action": "Reviewed", "description": "Reviewed by District Planning Officer", "user": "R. Venkatesh, DPO", "timestamp": "2026-06-22T10:00:00Z" }
                ]
                project.impact_forecast = {
                    "beneficiaries": r_data["beneficiaries"],
                    "travelTimeReduction": r_data["score_breakdown"]["distanceToServices"],
                    "serviceAccessibility": r_data["score_breakdown"]["infrastructureDeficit"],
                    "satisfactionImprovement": int(r_data["priority_score"] * 0.3),
                    "budgetUtilization": r_data["score_breakdown"]["budgetEfficiency"]
                }
                session.add(project)
            await session.flush()

        # 4. Seed Development Plan
        result = await session.execute(select(DevelopmentPlan))
        if not result.scalars().first():
            print("Seeding Plans...")
            plan = DevelopmentPlan(
                id="plan-001",
                name="Coimbatore District FY 2026-27 Development Plan",
                status="active",
                total_budget=250000000.0,
                allocated_budget=170500000.0
            )
            plan.project_ids = ["proj-001", "proj-002", "proj-003"]
            session.add(plan)
            await session.flush()

        # 5. Seed Reports
        result = await session.execute(select(Report))
        if not result.scalars().first():
            print("Seeding Reports...")
            reports_data = [
                { "id": "rpt-001", "title": "Coimbatore Constituency Monthly Report — June 2026", "type": "monthly_summary", "status": "generated", "sections": ["Executive Summary", "KPI Overview", "Category Analysis", "Geographic Distribution", "Priority Recommendations", "Budget Summary"], "date_range": { "start": "2026-06-01", "end": "2026-06-30" } },
                { "id": "rpt-002", "title": "FY 2026-27 Development Plan Report", "type": "constituency_development", "status": "generated", "sections": ["Vision Statement", "Priority Projects", "Budget Allocation", "Timeline", "Impact Projections", "Risk Assessment"], "date_range": { "start": "2026-04-01", "end": "2027-03-31" } }
            ]
            for r_item in reports_data:
                rep = Report(
                    id=r_item["id"],
                    title=r_item["title"],
                    type=r_item["type"],
                    status=r_item["status"]
                )
                rep.sections = r_item["sections"]
                rep.date_range = r_item["date_range"]
                session.add(rep)
            await session.flush()

        # 6. Seed initial Complaints (Submissions)
        result = await session.execute(select(Complaint))
        if not result.scalars().first():
            print("Seeding Grievance Complaints...")
            categories = list(COMPLAINT_TEMPLATES.keys())
            names = ["Rajesh Kumar", "Priya Devi", "Murugan S", "Lakshmi N", "Karthik R", "Anitha M", "Senthil V", "Kavitha P", "Ravi Shankar", "Meena K"]
            input_methods = ["text", "voice", "image", "whatsapp"]
            languages = ["english", "tamil", "hindi"]

            # Query seeded villages
            res = await session.execute(select(Village))
            db_villages = res.scalars().all()

            for i in range(50):
                cat = random.choice(categories)
                v = random.choice(db_villages)
                template_text = random.choice(COMPLAINT_TEMPLATES[cat])
                days_ago = random.randint(1, 60)
                created_date = datetime.datetime.utcnow() - datetime.timedelta(days=days_ago)

                comp = Complaint(
                    id=f"sub-{str(i+1).zfill(4)}",
                    ticket_id=f"JV-2026-{10000+i}",
                    citizen_name=random.choice(names),
                    phone=f"+91 9876{random.randint(100000, 999999)}",
                    village_id=v.id,
                    ward=f"Ward {random.randint(1, v.ward_count)}",
                    category=cat,
                    input_method=random.choice(input_methods),
                    language=random.choice(languages),
                    original_text=template_text,
                    translated_text=template_text,
                    summary=template_text[:75] + "...",
                    sentiment=random.choice(["negative", "neutral"]),
                    urgency=random.choice(["critical", "high", "medium", "low"]),
                    status=random.choice(["pending", "in_progress", "resolved"]),
                    theme=cat.replace("_", " ").title(),
                    created_at=created_date,
                    updated_at=created_date
                )
                session.add(comp)
            await session.flush()

        await session.commit()
    print("Database seeding completed successfully.")

if __name__ == "__main__":
    asyncio.run(seed_db())
