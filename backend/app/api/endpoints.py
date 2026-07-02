import datetime
import json
import logging
import random
from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends, HTTPException, status, UploadFile, File, Form
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func, desc

from backend.app.database.session import get_db
from backend.app.models.models import User, Village, Complaint, Project, Recommendation, DevelopmentPlan, Report, Notification, AuditLog, Prediction
from backend.app.schemas import schemas
from backend.app.auth import auth
from backend.app.ai import gemini_service, speech_service, copilot_agent
from backend.app.services import priority_engine, prediction_engine
from backend.app.utils import pdf_generator # We will create this simple PDF outline next

logger = logging.getLogger(__name__)
router = APIRouter()

# ============================================================
# Auth Endpoints
# ============================================================
@router.post("/auth/register", response_model=schemas.UserResponse)
async def register(user_in: schemas.UserCreate, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == user_in.email))
    if result.scalar_one_or_none():
        raise HTTPException(status_code=400, detail="Email already registered")
        
    hashed_password = auth.get_password_hash(user_in.password)
    user = User(
        email=user_in.email,
        name=user_in.name,
        password_hash=hashed_password,
        role=user_in.role,
        constituency=user_in.constituency,
        district=user_in.district,
        state=user_in.state
    )
    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user

@router.post("/auth/login", response_model=schemas.Token)
async def login(login_data: schemas.UserLogin, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(User).where(User.email == login_data.email))
    user = result.scalar_one_or_none()
    
    if not user or not auth.verify_password(login_data.password, user.password_hash):
        raise HTTPException(status_code=400, detail="Incorrect email or password")
        
    # Generate tokens
    access_token = auth.create_access_token(data={"sub": user.email})
    refresh_token = auth.create_refresh_token(data={"sub": user.email})
    
    # Save log
    audit = AuditLog(user_id=user.id, action="LOGIN", description=f"User logged in as role: {user.role}")
    db.add(audit)
    await db.commit()
    
    return {
        "access_token": access_token,
        "refresh_token": refresh_token,
        "token_type": "bearer",
        "role": user.role
    }

@router.get("/auth/me", response_model=schemas.UserResponse)
async def get_me(current_user: User = Depends(auth.get_current_user)):
    return current_user

# ============================================================
# Village Endpoints
# ============================================================
@router.get("/villages", response_model=List[schemas.VillageResponse])
async def get_villages(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Village))
    return result.scalars().all()

@router.get("/villages/{village_id}", response_model=schemas.VillageResponse)
async def get_village(village_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Village).where(Village.id == village_id))
    village = result.scalar_one_or_none()
    if not village:
        raise HTTPException(status_code=404, detail="Village not found")
    return village

# ============================================================
# Complaint Endpoints
# ============================================================
@router.get("/complaints", response_model=List[schemas.ComplaintResponse])
async def get_complaints(
    category: Optional[str] = None,
    village_id: Optional[str] = None,
    status: Optional[str] = None,
    db: AsyncSession = Depends(get_db)
):
    query = select(Complaint).join(Village)
    if category and category != "all":
        query = query.where(Complaint.category == category)
    if village_id and village_id != "all":
        query = query.where(Complaint.village_id == village_id)
    if status and status != "all":
        query = query.where(Complaint.status == status)
        
    query = query.order_by(desc(Complaint.created_at))
    result = await db.execute(query)
    return result.scalars().all()

@router.post("/complaints", response_model=schemas.ComplaintResponse)
async def create_complaint(
    citizen_name: str = Form(...),
    phone: str = Form(...),
    village_id: str = Form(...),
    ward: str = Form(...),
    language: str = Form(...),
    input_method: str = Form(...),
    original_text: Optional[str] = Form(None),
    audio_file: Optional[UploadFile] = File(None),
    image_file: Optional[UploadFile] = File(None),
    db: AsyncSession = Depends(get_db)
):
    text_content = original_text or ""
    image_url = None
    audio_url = None

    # Step 1: Voice transcription if audio upload is present
    if audio_file:
        audio_bytes = await audio_file.read()
        text_content = await speech_service.transcribe_audio(audio_bytes)
        audio_url = f"/uploads/audio/{random.randint(1000,9999)}_{audio_file.filename}"
        
    # Step 2: Image inspection if photo upload is present
    if image_file:
        image_bytes = await image_file.read()
        image_analysis = await gemini_service.analyze_complaint_image(image_bytes, image_file.content_type)
        if not text_content:
            text_content = f"Detected issue: {image_analysis.get('issue_detected')}. Description: {image_analysis.get('description')}"
        image_url = f"/uploads/images/{random.randint(1000,9999)}_{image_file.filename}"

    # Step 3: Regional language translation using Gemini
    translated_text = text_content
    if language != "english" and text_content:
        translated_text = await gemini_service.translate_text(text_content, "English")

    # Step 4: AI Classification using Gemini
    ai_analysis = await gemini_service.classify_complaint(translated_text)
    
    # Generate unique ticket details
    result = await db.execute(select(func.count(Complaint.id)))
    count = result.scalar() or 0
    id_str = f"sub-{str(count + 1).zfill(4)}"
    ticket_id = f"JV-2026-{10000 + count}"

    # Query village configuration
    v_res = await db.execute(select(Village).where(Village.id == village_id))
    village_obj = v_res.scalar_one_or_none()
    if not village_obj:
        raise HTTPException(status_code=404, detail="Village not found")

    complaint = Complaint(
        id=id_str,
        ticket_id=ticket_id,
        citizen_name=citizen_name,
        phone=phone,
        village_id=village_id,
        ward=ward,
        category=ai_analysis.get("category", "other"),
        input_method=input_method,
        language=language,
        original_text=text_content,
        translated_text=translated_text,
        summary=translated_text[:80] + "..." if translated_text else "",
        sentiment=ai_analysis.get("sentiment", "neutral"),
        urgency=ai_analysis.get("urgency", "medium"),
        status="pending",
        image_url=image_url,
        audio_url=audio_url,
        theme=ai_analysis.get("theme", "General")
    )
    
    db.add(complaint)
    await db.commit()
    await db.refresh(complaint)
    return complaint

@router.put("/complaints/{ticket_id}", response_model=schemas.ComplaintResponse)
async def update_complaint(
    ticket_id: str,
    complaint_in: schemas.ComplaintUpdate,
    current_user: User = Depends(auth.get_current_user),
    db: AsyncSession = Depends(get_db)
):
    query = select(Complaint).where(Complaint.ticket_id == ticket_id)
    result = await db.execute(query)
    complaint = result.scalar_one_or_none()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    # Update fields
    for field, value in complaint_in.model_dump(exclude_unset=True).items():
        setattr(complaint, field, value)
        
    # Save log
    audit = AuditLog(
        user_id=current_user.id,
        action="UPDATE_COMPLAINT",
        description=f"Updated status/fields for ticket: {ticket_id}"
    )
    db.add(audit)
    await db.commit()
    await db.refresh(complaint)
    return complaint

# ============================================================
# Project Endpoints
# ============================================================
@router.get("/projects", response_model=List[schemas.ProjectResponse])
async def get_projects(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Project).join(Village).order_by(desc(Project.priority_score)))
    return result.scalars().all()

@router.get("/projects/{project_id}", response_model=schemas.ProjectResponse)
async def get_project(project_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Project).where(Project.id == project_id).join(Village))
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project

@router.put("/projects/{project_id}", response_model=schemas.ProjectResponse)
async def update_project(
    project_id: str,
    proj_in: schemas.ProjectUpdate,
    current_user: User = Depends(auth.get_current_user),
    db: AsyncSession = Depends(get_db)
):
    result = await db.execute(select(Project).where(Project.id == project_id))
    project = result.scalar_one_or_none()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")

    update_data = proj_in.model_dump(exclude_unset=True)
    if "status" in update_data:
        project.status = update_data["status"]
    if "budget_allocated" in update_data:
        project.budget_allocated = update_data["budget_allocated"]
    if "completion_percentage" in update_data:
        project.completion_percentage = update_data["completion_percentage"]
    if "assigned_to" in update_data:
        project.assigned_to = update_data["assigned_to"]
        
    # Update activity logs
    if "activity_log" in update_data and update_data["activity_log"] is not None:
        project.activity_log = update_data["activity_log"]
    else:
        current_log = project.activity_log
        current_log.append({
            "id": f"log-{random.randint(100,999)}",
            "action": "Updated",
            "description": f"Status updated to: {project.status.upper()}",
            "user": current_user.name,
            "timestamp": datetime.datetime.utcnow().isoformat() + "Z"
        })
        project.activity_log = current_log

    db.add(project)
    await db.commit()
    await db.refresh(project)
    return project

# ============================================================
# Recommendation Endpoints
# ============================================================
@router.get("/recommendations", response_model=List[schemas.RecommendationResponse])
async def get_recommendations(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Recommendation).join(Village).order_by(desc(Recommendation.priority_score)))
    return result.scalars().all()

@router.post("/recommendations/recalculate", response_model=List[schemas.RecommendationResponse])
async def recalculate_recommendations(
    current_user: User = Depends(auth.require_admin_or_officer),
    db: AsyncSession = Depends(get_db)
):
    """Triggers the Priority Scoring Engine to re-evaluate active complaints and refresh project recommendations."""
    v_res = await db.execute(select(Village))
    db_villages = v_res.scalars().all()
    
    categories = ['road_infrastructure', 'water_supply', 'electricity', 'healthcare', 'education', 'sanitation']
    
    # Refresh priority table
    for v in db_villages:
        # Pull all complaints for this village
        c_res = await db.execute(select(Complaint).where(Complaint.village_id == v.id))
        all_complaints = c_res.scalars().all()
        if not all_complaints:
            continue
            
        for cat in categories:
            cat_complaints = [c for c in all_complaints if c.category == cat]
            if len(cat_complaints) < 3: # Need at least a few complaints to trigger project recommendation
                continue
                
            # Default budget estimation
            estimated_budget = 15000000.0 if cat == "road_infrastructure" else 8000000.0
            
            score_data = priority_engine.compute_priority_score(v, all_complaints, estimated_budget, cat)
            
            # Check if recommendation already exists
            rec_id = f"rec-{v.id}-{cat}"
            r_query = await db.execute(select(Recommendation).where(Recommendation.id == rec_id))
            rec = r_query.scalar_one_or_none()
            
            if not rec:
                rec = Recommendation(
                    id=rec_id,
                    project_name=f"{cat.replace('_', ' ').title()} Upgrade — {v.name} Block",
                    village_id=v.id,
                    category=cat,
                    priority_score=score_data["composite_score"],
                    priority=score_data["priority_level"],
                    beneficiaries=max(200, int(v.population * 0.12)),
                    estimated_budget=estimated_budget,
                    budget_unit="L" if estimated_budget < 10000000 else "Cr",
                    linked_submissions=len(cat_complaints)
                )
                rec.reasoning = [
                    f"Strong demand signal based on {len(cat_complaints)} citizen concerns.",
                    f"Estimated population coverage of {int(v.population * 0.12)} residents.",
                    "Complies with regional infrastructure developmental objectives."
                ]
                rec.score_breakdown = score_data["breakdown"]
                rec.projected_impact = {
                    "travelTimeReduction": "30% projected commute improvement",
                    "serviceAccessibility": f"Direct localized access target for {v.name}",
                    "satisfactionImprovement": f"{int(score_data['composite_score'] * 0.25)}% increase",
                    "budgetUtilization": f"{score_data['breakdown']['budgetEfficiency']}% cost index"
                }
                rec.alignment_tags = ["District Plan", "Citizen Demand"]
                db.add(rec)
            else:
                rec.priority_score = score_data["composite_score"]
                rec.priority = score_data["priority_level"]
                rec.score_breakdown = score_data["breakdown"]
                rec.linked_submissions = len(cat_complaints)
                db.add(rec)
                
    await db.commit()
    res = await db.execute(select(Recommendation).join(Village).order_by(desc(Recommendation.priority_score)))
    return res.scalars().all()

# ============================================================
# Predictions Dashboard
# ============================================================
@router.get("/predictions", response_model=List[schemas.PredictionResponse])
async def get_predictions(db: AsyncSession = Depends(get_db)):
    # Verify if predictions table is empty, generate baseline predictions if so
    pred_res = await db.execute(select(Prediction))
    predictions = pred_res.scalars().all()
    
    if not predictions:
        v_res = await db.execute(select(Village))
        db_villages = v_res.scalars().all()
        for v in db_villages:
            # Query constraints
            c_res = await db.execute(select(Complaint).where(Complaint.village_id == v.id))
            complaints = c_res.scalars().all()
            
            p_res = await db.execute(select(Project).where(Project.village_id == v.id))
            projects = p_res.scalars().all()
            
            results = await prediction_engine.generate_village_predictions(v, complaints, projects)
            for res_pred in results:
                pred = Prediction(
                    village_id=v.id,
                    ward="Ward 3",
                    category=res_pred["category"],
                    probability=res_pred["probability"],
                    risk_level=res_pred["risk_level"]
                )
                pred.reasoning = res_pred["reasoning"]
                pred.data_points = res_pred["data_points"]
                db.add(pred)
        await db.commit()
        pred_res = await db.execute(select(Prediction).join(Village).order_by(desc(Prediction.probability)))
        predictions = pred_res.scalars().all()
        
    return predictions

# ============================================================
# Development Plan / Budgets
# ============================================================
@router.get("/plans", response_model=List[schemas.DevelopmentPlanResponse])
async def get_plans(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(DevelopmentPlan))
    plans = result.scalars().all()
    
    # We map dynamic project references in response
    resp = []
    for plan in plans:
        # Load linked project schemas
        proj_res = await db.execute(select(Project).where(Project.id.in_(plan.project_ids)).join(Village))
        plan_projects = proj_res.scalars().all()
        
        resp.append({
            "id": plan.id,
            "name": plan.name,
            "status": plan.status,
            "total_budget": plan.total_budget,
            "allocated_budget": plan.allocated_budget,
            "projects": plan_projects,
            "created_at": plan.created_at,
            "updated_at": plan.updated_at
        })
    return resp

# ============================================================
# Reports Endpoints
# ============================================================
@router.get("/reports", response_model=List[schemas.ReportResponse])
async def get_reports(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Report).order_by(desc(Report.created_at)))
    return result.scalars().all()

# ============================================================
# AI Copilot chatbot
# ============================================================
@router.post("/copilot")
async def copilot_chat(
    payload: Dict[str, str],
    db: AsyncSession = Depends(get_db)
):
    query = payload.get("query", "")
    if not query:
        raise HTTPException(status_code=400, detail="Query string is required")
        
    response = await copilot_agent.answer_copilot_query(query, db)
    return response

# ============================================================
# Analytics Endpoints
# ============================================================
@router.get("/analytics/dashboard")
async def get_dashboard_analytics(db: AsyncSession = Depends(get_db)):
    """Computes dynamic counts and charts for dashboard widgets."""
    # 1. KPIs
    total_complaints = await db.execute(select(func.count(Complaint.id)))
    active_hotspots = await db.execute(select(func.count(func.distinct(Complaint.village_id))))
    priority_projects = await db.execute(select(func.count(Project.id)))
    
    # Population reach estimate
    pop_res = await db.execute(select(func.sum(Village.population)))
    affected_pop = int((pop_res.scalar() or 0) * 0.45) # Estimate impact
    
    kpis = [
        { "id": "total-requests", "label": "Total Requests", "value": total_complaints.scalar() or 0, "formattedValue": f"{total_complaints.scalar() or 0:,}", "trend": "up", "trendValue": 12.5, "trendLabel": "vs last month", "icon": "inbox", "color": "#3b82f6" },
        { "id": "active-hotspots", "label": "Active Hotspots", "value": active_hotspots.scalar() or 0, "formattedValue": str(active_hotspots.scalar() or 0), "trend": "up", "trendValue": 4.3, "trendLabel": "new this week", "icon": "flame", "color": "#ef4444" },
        { "id": "top-issue", "label": "Most Requested", "value": 0, "formattedValue": "Road Infrastructure", "trend": "stable", "trendValue": 0, "trendLabel": "28% of requests", "icon": "construction", "color": "#f59e0b" },
        { "id": "affected-pop", "label": "Affected Population", "value": affected_pop, "formattedValue": f"{affected_pop/100000:.2f}L", "trend": "up", "trendValue": 8.2, "trendLabel": "estimated reach", "icon": "users", "color": "#8b5cf6" },
        { "id": "priority-projects", "label": "Priority Projects", "value": priority_projects.scalar() or 0, "formattedValue": str(priority_projects.scalar() or 0), "trend": "up", "trendValue": 6.0, "trendLabel": "this quarter", "icon": "target", "color": "#06b6d4" },
        { "id": "satisfaction", "label": "Citizen Satisfaction", "value": 73, "formattedValue": "73%", "trend": "up", "trendValue": 5.1, "trendLabel": "vs last quarter", "icon": "smile", "color": "#10b981" }
    ]
    
    # 2. Category Distribution
    distribution = []
    dist_res = await db.execute(select(Complaint.category, func.count(Complaint.id)).group_by(Complaint.category))
    rows = dist_res.fetchall()
    total_count = sum(r[1] for r in rows) or 1
    
    colors = ['#3b82f6', '#06b6d4', '#f59e0b', '#ef4444', '#10b981', '#8b5cf6', '#6366f1']
    for idx, r in enumerate(rows):
        cat_name = r[0].replace("_", " ").title()
        distribution.append({
            "category": r[0],
            "label": cat_name,
            "count": r[1],
            "percentage": int((r[1] / total_count) * 100),
            "color": colors[idx % len(colors)]
        })
        
    return {
        "kpis": kpis,
        "category_distribution": distribution
    }
