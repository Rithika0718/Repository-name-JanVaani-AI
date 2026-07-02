import datetime
import json
from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text
from sqlalchemy.orm import relationship
from backend.app.database.session import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    name = Column(String, nullable=False)
    role = Column(String, default="citizen", nullable=False)  # mp, mla, district_admin, planning_officer, citizen
    constituency = Column(String, nullable=True)
    district = Column(String, nullable=True)
    state = Column(String, nullable=True)
    avatar = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    notifications = relationship("Notification", back_populates="user", cascade="all, delete-orphan")
    audit_logs = relationship("AuditLog", back_populates="user")

class Village(Base):
    __tablename__ = "villages"

    id = Column(String, primary_key=True, index=True)  # e.g., 'v1', 'v2'
    name = Column(String, nullable=False, index=True)
    block = Column(String, nullable=False, index=True)
    district = Column(String, nullable=False)
    state = Column(String, nullable=False)
    population = Column(Integer, default=0)
    lat = Column(Float, nullable=False)
    lng = Column(Float, nullable=False)
    ward_count = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    complaints = relationship("Complaint", back_populates="village")
    projects = relationship("Project", back_populates="village")
    recommendations = relationship("Recommendation", back_populates="village")
    predictions = relationship("Prediction", back_populates="village")

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(String, primary_key=True, index=True)  # e.g., 'sub-0001'
    ticket_id = Column(String, unique=True, index=True, nullable=False)  # e.g., 'JV-2026-10001'
    citizen_name = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    village_id = Column(String, ForeignKey("villages.id"), nullable=False)
    ward = Column(String, nullable=False)
    category = Column(String, nullable=False, index=True)  # road_infrastructure, water_supply, etc.
    input_method = Column(String, nullable=False)  # voice, text, image, whatsapp, etc.
    language = Column(String, nullable=False)  # english, tamil, hindi, etc.
    original_text = Column(Text, nullable=False)
    translated_text = Column(Text, nullable=False)
    summary = Column(Text, nullable=False)
    sentiment = Column(String, default="neutral")  # positive, negative, neutral
    urgency = Column(String, default="medium")  # critical, high, medium, low
    status = Column(String, default="pending", index=True)  # pending, in_progress, resolved, escalated
    image_url = Column(String, nullable=True)
    audio_url = Column(String, nullable=True)
    duplicate_of = Column(String, nullable=True)
    theme = Column(String, default="General")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    village = relationship("Village", back_populates="complaints")

class Project(Base):
    __tablename__ = "projects"

    id = Column(String, primary_key=True, index=True)  # e.g., 'proj-001'
    name = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    village_id = Column(String, ForeignKey("villages.id"), nullable=False)
    category = Column(String, nullable=False, index=True)
    priority = Column(String, default="medium")  # critical, high, medium, low
    priority_score = Column(Integer, default=0)
    status = Column(String, default="draft")  # draft, proposed, approved, in_progress, completed
    budget = Column(Float, default=0.0)
    budget_allocated = Column(Float, default=0.0)
    start_date = Column(String, nullable=True)
    end_date = Column(String, nullable=True)
    beneficiaries = Column(Integer, default=0)
    completion_percentage = Column(Integer, default=0)
    assigned_to = Column(String, nullable=True)
    linked_recommendation = Column(String, nullable=True)
    activity_log_json = Column(Text, default="[]")  # Serialized JSON list of activity events
    impact_forecast_json = Column(Text, default="{}")  # Serialized JSON forecast metrics
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    village = relationship("Village", back_populates="projects")

    @property
    def activity_log(self):
        try:
            return json.loads(self.activity_log_json)
        except Exception:
            return []

    @activity_log.setter
    def activity_log(self, value):
        self.activity_log_json = json.dumps(value)

    @property
    def impact_forecast(self):
        try:
            return json.loads(self.impact_forecast_json)
        except Exception:
            return {}

    @impact_forecast.setter
    def impact_forecast(self, value):
        self.impact_forecast_json = json.dumps(value)

class Recommendation(Base):
    __tablename__ = "recommendations"

    id = Column(String, primary_key=True, index=True)  # e.g., 'rec-001'
    project_name = Column(String, nullable=False)
    village_id = Column(String, ForeignKey("villages.id"), nullable=False)
    category = Column(String, nullable=False, index=True)
    priority_score = Column(Integer, default=0)
    priority = Column(String, default="medium")
    reasoning_json = Column(Text, default="[]")  # Serialized JSON list of bullet reasons
    beneficiaries = Column(Integer, default=0)
    estimated_budget = Column(Float, default=0.0)
    budget_unit = Column(String, default="Cr")
    score_breakdown_json = Column(Text, default="{}")  # Serialized JSON breakdown object
    linked_submissions = Column(Integer, default=0)
    projected_impact_json = Column(Text, default="{}")  # Serialized JSON impact metrics
    alignment_tags_json = Column(Text, default="[]")  # Serialized JSON list of alignment tags
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    village = relationship("Village", back_populates="recommendations")

    @property
    def reasoning(self):
        try:
            return json.loads(self.reasoning_json)
        except Exception:
            return []

    @reasoning.setter
    def reasoning(self, value):
        self.reasoning_json = json.dumps(value)

    @property
    def score_breakdown(self):
        try:
            return json.loads(self.score_breakdown_json)
        except Exception:
            return {}

    @score_breakdown.setter
    def score_breakdown(self, value):
        self.score_breakdown_json = json.dumps(value)

    @property
    def projected_impact(self):
        try:
            return json.loads(self.projected_impact_json)
        except Exception:
            return {}

    @projected_impact.setter
    def projected_impact(self, value):
        self.projected_impact_json = json.dumps(value)

    @property
    def alignment_tags(self):
        try:
            return json.loads(self.alignment_tags_json)
        except Exception:
            return []

    @alignment_tags.setter
    def alignment_tags(self, value):
        self.alignment_tags_json = json.dumps(value)

class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    village_id = Column(String, ForeignKey("villages.id"), nullable=False)
    ward = Column(String, nullable=False)
    category = Column(String, nullable=False, index=True)
    probability = Column(Float, default=0.0)  # 0.0 to 1.0
    risk_level = Column(String, default="low")  # critical, high, medium, low
    reasoning_json = Column(Text, default="[]")  # Serialized JSON list of warning points
    data_points_json = Column(Text, default="{}")  # Serialized JSON supporting metrics
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    village = relationship("Village", back_populates="predictions")

    @property
    def reasoning(self):
        try:
            return json.loads(self.reasoning_json)
        except Exception:
            return []

    @reasoning.setter
    def reasoning(self, value):
        self.reasoning_json = json.dumps(value)

    @property
    def data_points(self):
        try:
            return json.loads(self.data_points_json)
        except Exception:
            return {}

    @data_points.setter
    def data_points(self, value):
        self.data_points_json = json.dumps(value)

class Notification(Base):
    __tablename__ = "notifications"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    message = Column(Text, nullable=False)
    read = Column(Boolean, default=False)
    type = Column(String, default="general")  # alert, update, system
    priority = Column(String, default="medium")  # critical, high, medium, low
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="notifications")

class AuditLog(Base):
    __tablename__ = "audit_logs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    action = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)

    user = relationship("User", back_populates="audit_logs")

class Report(Base):
    __tablename__ = "reports"

    id = Column(String, primary_key=True, index=True)  # e.g., 'rpt-001'
    title = Column(String, nullable=False)
    type = Column(String, nullable=False)  # monthly_summary, budget_analysis, etc.
    status = Column(String, default="draft")  # draft, generated, published
    sections_json = Column(Text, default="[]")  # Serialized JSON list of report sections
    date_range_json = Column(Text, default="{}")  # Serialized JSON starting and ending dates
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    @property
    def sections(self):
        try:
            return json.loads(self.sections_json)
        except Exception:
            return []

    @sections.setter
    def sections(self, value):
        self.sections_json = json.dumps(value)

    @property
    def date_range(self):
        try:
            return json.loads(self.date_range_json)
        except Exception:
            return {}

    @date_range.setter
    def date_range(self, value):
        self.date_range_json = json.dumps(value)

class DevelopmentPlan(Base):
    __tablename__ = "development_plans"

    id = Column(String, primary_key=True, index=True)  # e.g. 'plan-001'
    name = Column(String, nullable=False)
    status = Column(String, default="draft")  # draft, active, completed
    total_budget = Column(Float, default=0.0)
    allocated_budget = Column(Float, default=0.0)
    project_ids_json = Column(Text, default="[]")  # Serialized JSON list of project IDs
    created_at = Column(DateTime, default=datetime.datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.datetime.utcnow, onupdate=datetime.datetime.utcnow)

    @property
    def project_ids(self):
        try:
            return json.loads(self.project_ids_json)
        except Exception:
            return []

    @project_ids.setter
    def project_ids(self, value):
        self.project_ids_json = json.dumps(value)
