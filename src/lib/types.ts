// ============================================================
// JanVaani AI – Core Type Definitions
// ============================================================

export type Priority = 'critical' | 'high' | 'medium' | 'low';
export type SubmissionStatus = 'pending' | 'in_progress' | 'resolved' | 'escalated';
export type InputMethod = 'voice' | 'text' | 'image' | 'whatsapp' | 'social_media';
export type Language = 'english' | 'tamil' | 'hindi' | 'telugu' | 'kannada' | 'malayalam';
export type UserRole = 'mp' | 'mla' | 'district_admin' | 'planning_officer' | 'citizen';

export type IssueCategory =
  | 'road_infrastructure'
  | 'water_supply'
  | 'electricity'
  | 'healthcare'
  | 'education'
  | 'sanitation'
  | 'waste_management'
  | 'transportation'
  | 'agriculture'
  | 'public_safety'
  | 'housing'
  | 'employment'
  | 'other';

export const CATEGORY_LABELS: Record<IssueCategory, string> = {
  road_infrastructure: 'Road Infrastructure',
  water_supply: 'Water Supply',
  electricity: 'Electricity',
  healthcare: 'Healthcare',
  education: 'Education',
  sanitation: 'Sanitation',
  waste_management: 'Waste Management',
  transportation: 'Transportation',
  agriculture: 'Agriculture',
  public_safety: 'Public Safety',
  housing: 'Housing',
  employment: 'Employment',
  other: 'Other',
};

export const LANGUAGE_LABELS: Record<Language, string> = {
  english: 'English',
  tamil: 'தமிழ்',
  hindi: 'हिन्दी',
  telugu: 'తెలుగు',
  kannada: 'ಕನ್ನಡ',
  malayalam: 'മലയാളം',
};

export interface GeoLocation {
  lat: number;
  lng: number;
}

export interface Village {
  id: string;
  name: string;
  block: string;
  district: string;
  state: string;
  population: number;
  location: GeoLocation;
  wardCount: number;
}

export interface CitizenSubmission {
  id: string;
  ticketId: string;
  citizenName: string;
  phone: string;
  village: Village;
  ward: string;
  category: IssueCategory;
  inputMethod: InputMethod;
  language: Language;
  originalText: string;
  translatedText: string;
  summary: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  urgency: Priority;
  status: SubmissionStatus;
  imageUrl?: string;
  audioUrl?: string;
  duplicateOf?: string;
  theme: string;
  createdAt: string;
  updatedAt: string;
}

export interface KPIMetric {
  id: string;
  label: string;
  value: number;
  formattedValue: string;
  trend: 'up' | 'down' | 'stable';
  trendValue: number;
  trendLabel: string;
  icon: string;
  color: string;
}

export interface TimeSeriesPoint {
  month: string;
  value: number;
  label?: string;
}

export interface CategoryDistribution {
  category: IssueCategory;
  label: string;
  count: number;
  percentage: number;
  color: string;
}

export interface PriorityScoreBreakdown {
  citizenDemand: number;
  populationImpact: number;
  infrastructureDeficit: number;
  distanceToServices: number;
  budgetEfficiency: number;
  planAlignment: number;
  historicalRequests: number;
  urgencyScore: number;
}

export interface AIRecommendation {
  id: string;
  projectName: string;
  village: Village;
  category: IssueCategory;
  priorityScore: number;
  priority: Priority;
  reasoning: string[];
  beneficiaries: number;
  estimatedBudget: number;
  budgetUnit: string;
  scoreBreakdown: PriorityScoreBreakdown;
  linkedSubmissions: number;
  projectedImpact: {
    travelTimeReduction: string;
    serviceAccessibility: string;
    satisfactionImprovement: string;
    budgetUtilization: string;
  };
  alignmentTags: string[];
  createdAt: string;
}

export interface DevelopmentProject {
  id: string;
  name: string;
  description: string;
  village: Village;
  category: IssueCategory;
  priority: Priority;
  priorityScore: number;
  status: 'draft' | 'proposed' | 'approved' | 'in_progress' | 'completed';
  budget: number;
  budgetAllocated: number;
  startDate: string;
  endDate: string;
  beneficiaries: number;
  completionPercentage: number;
  assignedTo: string;
  linkedRecommendation?: string;
  activityLog: ActivityLogEntry[];
  impactForecast: ImpactForecast;
}

export interface ActivityLogEntry {
  id: string;
  action: string;
  description: string;
  user: string;
  timestamp: string;
}

export interface ImpactForecast {
  beneficiaries: number;
  travelTimeReduction: number;
  serviceAccessibility: number;
  satisfactionImprovement: number;
  budgetUtilization: number;
}

export interface CopilotMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  data?: CopilotResponseData;
}

export interface CopilotResponseData {
  type: 'text' | 'table' | 'chart' | 'recommendations' | 'report';
  tableData?: { headers: string[]; rows: string[][] };
  chartData?: TimeSeriesPoint[];
  recommendations?: AIRecommendation[];
}

export interface Report {
  id: string;
  title: string;
  type: 'constituency_development' | 'monthly_summary' | 'budget_analysis' | 'impact_assessment';
  status: 'draft' | 'generated' | 'published';
  createdAt: string;
  dateRange: { start: string; end: string };
  sections: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  constituency: string;
  district: string;
  state: string;
  email: string;
  avatar?: string;
}

export interface NavigationItem {
  label: string;
  href: string;
  icon: string;
  badge?: number;
}

export interface DevelopmentPlan {
  id: string;
  name: string;
  status: 'draft' | 'active' | 'completed';
  totalBudget: number;
  allocatedBudget: number;
  projects: DevelopmentProject[];
  createdAt: string;
  updatedAt: string;
}
