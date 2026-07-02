from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List, Dict, Any
from datetime import datetime

# ============================================================
# Token Schemas
# ============================================================
class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"
    role: str

class TokenPayload(BaseModel):
    sub: Optional[str] = None
    type: Optional[str] = None

# ============================================================
# User Schemas
# ============================================================
class UserBase(BaseModel):
    email: EmailStr
    name: str
    role: str
    constituency: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None

class UserCreate(UserBase):
    password: str

class UserLogin(BaseModel):
    email: EmailStr
    password: str
    role: Optional[str] = None

class UserUpdate(BaseModel):
    name: Optional[str] = None
    password: Optional[str] = None
    role: Optional[str] = None
    constituency: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    avatar: Optional[str] = None

class UserResponse(UserBase):
    id: int
    avatar: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# ============================================================
# Village Schemas
# ============================================================
class VillageBase(BaseModel):
    id: str
    name: str
    block: str
    district: str
    state: str
    population: int
    lat: float
    lng: float
    ward_count: int

class VillageCreate(VillageBase):
    pass

class VillageResponse(VillageBase):
    created_at: datetime

    class Config:
        from_attributes = True

# ============================================================
# Complaint/Submission Schemas
# ============================================================
class ComplaintBase(BaseModel):
    citizen_name: str
    phone: str
    village_id: str
    ward: str
    category: str
    input_method: str
    language: str
    original_text: str
    translated_text: str
    summary: str
    sentiment: str
    urgency: str
    status: str
    image_url: Optional[str] = None
    audio_url: Optional[str] = None
    theme: Optional[str] = "General"

class ComplaintCreate(ComplaintBase):
    pass

class ComplaintUpdate(BaseModel):
    status: Optional[str] = None
    urgency: Optional[str] = None
    category: Optional[str] = None
    duplicate_of: Optional[str] = None
    theme: Optional[str] = None

class ComplaintResponse(BaseModel):
    id: str
    ticket_id: str
    citizen_name: str
    phone: str
    village_id: str
    ward: str
    category: str
    input_method: str
    language: str
    original_text: str
    translated_text: str
    summary: str
    sentiment: str
    urgency: str
    status: str
    image_url: Optional[str] = None
    audio_url: Optional[str] = None
    duplicate_of: Optional[str] = None
    theme: str
    created_at: datetime
    updated_at: datetime
    village: VillageResponse

    class Config:
        from_attributes = True

# ============================================================
# Project Schemas
# ============================================================
class ProjectBase(BaseModel):
    id: str
    name: str
    description: Optional[str] = None
    village_id: str
    category: str
    priority: str
    priority_score: int
    status: str
    budget: float
    budget_allocated: float
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    beneficiaries: int
    completion_percentage: int
    assigned_to: Optional[str] = None
    linked_recommendation: Optional[str] = None

class ProjectCreate(ProjectBase):
    activity_log: Optional[List[Dict[str, Any]]] = []
    impact_forecast: Optional[Dict[str, Any]] = {}

class ProjectUpdate(BaseModel):
    status: Optional[str] = None
    budget_allocated: Optional[float] = None
    completion_percentage: Optional[int] = None
    assigned_to: Optional[str] = None
    activity_log: Optional[List[Dict[str, Any]]] = None

class ProjectResponse(ProjectBase):
    activity_log: List[Dict[str, Any]]
    impact_forecast: Dict[str, Any]
    created_at: datetime
    updated_at: datetime
    village: VillageResponse

    class Config:
        from_attributes = True

# ============================================================
# Recommendation Schemas
# ============================================================
class RecommendationBase(BaseModel):
    id: str
    project_name: str
    village_id: str
    category: str
    priority_score: int
    priority: str
    beneficiaries: int
    estimated_budget: float
    budget_unit: str
    linked_submissions: int

class RecommendationResponse(RecommendationBase):
    reasoning: List[str]
    score_breakdown: Dict[str, Any]
    projected_impact: Dict[str, Any]
    alignment_tags: List[str]
    created_at: datetime
    village: VillageResponse

    class Config:
        from_attributes = True

# ============================================================
# Prediction Schemas
# ============================================================
class PredictionResponse(BaseModel):
    id: int
    village_id: str
    ward: str
    category: str
    probability: float
    risk_level: str
    reasoning: List[str]
    data_points: Dict[str, Any]
    created_at: datetime
    village: VillageResponse

    class Config:
        from_attributes = True

# ============================================================
# Budget / Plan Schemas
# ============================================================
class DevelopmentPlanBase(BaseModel):
    id: str
    name: str
    status: str
    total_budget: float
    allocated_budget: float

class DevelopmentPlanCreate(DevelopmentPlanBase):
    project_ids: List[str]

class DevelopmentPlanResponse(DevelopmentPlanBase):
    projects: List[ProjectResponse]
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True

# ============================================================
# Report Schemas
# ============================================================
class ReportResponse(BaseModel):
    id: str
    title: str
    type: str
    status: str
    sections: List[str]
    date_range: Dict[str, str]
    created_at: datetime

    class Config:
        from_attributes = True

# ============================================================
# Notification & Logs
# ============================================================
class NotificationResponse(BaseModel):
    id: int
    user_id: int
    title: str
    message: str
    read: bool
    type: str
    priority: str
    created_at: datetime

    class Config:
        from_attributes = True

class AuditLogResponse(BaseModel):
    id: int
    user_id: Optional[int]
    action: str
    description: str
    timestamp: datetime

    class Config:
        from_attributes = True
