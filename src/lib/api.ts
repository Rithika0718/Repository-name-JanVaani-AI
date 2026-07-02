// ============================================================
// JanVaani AI – API Integration Layer
// ============================================================

import type {
  Village,
  CitizenSubmission,
  AIRecommendation,
  DevelopmentProject,
  DevelopmentPlan,
  Report,
  UserProfile,
  IssueCategory,
  InputMethod,
  Language,
  Priority,
  SubmissionStatus
} from './types';

let baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';
if (baseUrl && !baseUrl.endsWith('/api/v1')) {
  if (baseUrl.endsWith('/')) {
    baseUrl = baseUrl.slice(0, -1);
  }
  if (!baseUrl.endsWith('/api/v1')) {
    baseUrl = `${baseUrl}/api/v1`;
  }
}
const API_BASE_URL = baseUrl;

// Token helpers
export function getAccessToken(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('jv_access_token');
  }
  return null;
}

export function setAccessToken(token: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('jv_access_token', token);
  }
}

export function clearAccessToken() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('jv_access_token');
    localStorage.removeItem('jv_user_role');
  }
}

export function getStoredRole(): string | null {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('jv_user_role');
  }
  return null;
}

export function setStoredRole(role: string) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('jv_user_role', role);
  }
}

// Fetch helper with auth header
async function apiFetch(endpoint: string, options: RequestInit = {}) {
  const token = getAccessToken();
  const headers = new Headers(options.headers || {});
  
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  // Auto-detect JSON payload
  if (options.body && !(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let errorDetail = 'API Request Failed';
    try {
      const errJson = await response.json();
      errorDetail = errJson.detail || errorDetail;
    } catch {
      // ignore
    }
    throw new Error(errorDetail);
  }

  return response;
}

// ============================================================
// Response Mappers
// ============================================================

export function mapVillageToFrontend(v: any): Village {
  return {
    id: v.id,
    name: v.name,
    block: v.block,
    district: v.district,
    state: v.state,
    population: v.population || 0,
    location: {
      lat: v.lat || 0,
      lng: v.lng || 0,
    },
    wardCount: v.ward_count || 1,
  };
}

export function mapComplaintToFrontend(c: any): CitizenSubmission {
  return {
    id: c.id,
    ticketId: c.ticket_id,
    citizenName: c.citizen_name,
    phone: c.phone,
    village: c.village ? mapVillageToFrontend(c.village) : {
      id: c.village_id,
      name: 'Unknown',
      block: 'Unknown',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      population: 0,
      location: { lat: 11.0168, lng: 76.9558 },
      wardCount: 1,
    },
    ward: c.ward,
    category: c.category as IssueCategory,
    inputMethod: c.input_method as InputMethod,
    language: c.language as Language,
    originalText: c.original_text,
    translatedText: c.translated_text,
    summary: c.summary,
    sentiment: c.sentiment as 'positive' | 'negative' | 'neutral',
    urgency: c.urgency as Priority,
    status: c.status as SubmissionStatus,
    imageUrl: c.image_url || undefined,
    audioUrl: c.audio_url || undefined,
    duplicateOf: c.duplicate_of || undefined,
    theme: c.theme || 'General',
    createdAt: c.created_at,
    updatedAt: c.updated_at,
  };
}

export function mapRecommendationToFrontend(r: any): AIRecommendation {
  return {
    id: r.id,
    projectName: r.project_name,
    village: r.village ? mapVillageToFrontend(r.village) : {
      id: r.village_id,
      name: 'Unknown',
      block: 'Unknown',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      population: 0,
      location: { lat: 11.0168, lng: 76.9558 },
      wardCount: 1,
    },
    category: r.category as IssueCategory,
    priorityScore: r.priority_score,
    priority: r.priority as Priority,
    reasoning: r.reasoning || [],
    beneficiaries: r.beneficiaries || 0,
    estimatedBudget: r.estimated_budget || 0,
    budgetUnit: r.budget_unit || 'Cr',
    scoreBreakdown: {
      citizenDemand: r.score_breakdown?.citizenDemand || 0,
      populationImpact: r.score_breakdown?.populationImpact || 0,
      infrastructureDeficit: r.score_breakdown?.infrastructureDeficit || 0,
      distanceToServices: r.score_breakdown?.distanceToServices || 0,
      budgetEfficiency: r.score_breakdown?.budgetEfficiency || 0,
      planAlignment: r.score_breakdown?.planAlignment || 0,
      historicalRequests: r.score_breakdown?.historicalRequests || 0,
      urgencyScore: r.score_breakdown?.urgencyScore || 0,
    },
    linkedSubmissions: r.linked_submissions || 0,
    projectedImpact: {
      travelTimeReduction: r.projected_impact?.travelTimeReduction || '',
      serviceAccessibility: r.projected_impact?.serviceAccessibility || '',
      satisfactionImprovement: r.projected_impact?.satisfactionImprovement || '',
      budgetUtilization: r.projected_impact?.budgetUtilization || '',
    },
    alignmentTags: r.alignment_tags || [],
    createdAt: r.created_at,
  };
}

export function mapProjectToFrontend(p: any): DevelopmentProject {
  return {
    id: p.id,
    name: p.name,
    description: p.description || '',
    village: p.village ? mapVillageToFrontend(p.village) : {
      id: p.village_id,
      name: 'Unknown',
      block: 'Unknown',
      district: 'Coimbatore',
      state: 'Tamil Nadu',
      population: 0,
      location: { lat: 11.0168, lng: 76.9558 },
      wardCount: 1,
    },
    category: p.category as IssueCategory,
    priority: p.priority as Priority,
    priorityScore: p.priority_score || 0,
    status: p.status as 'draft' | 'proposed' | 'approved' | 'in_progress' | 'completed',
    budget: p.budget || 0,
    budgetAllocated: p.budget_allocated || 0,
    startDate: p.start_date || '',
    endDate: p.end_date || '',
    beneficiaries: p.beneficiaries || 0,
    completionPercentage: p.completion_percentage || 0,
    assignedTo: p.assigned_to || '',
    linkedRecommendation: p.linked_recommendation || undefined,
    activityLog: (p.activity_log || []).map((log: any) => ({
      id: log.id,
      action: log.action,
      description: log.description,
      user: log.user,
      timestamp: log.timestamp,
    })),
    impactForecast: {
      beneficiaries: p.impact_forecast?.beneficiaries || 0,
      travelTimeReduction: p.impact_forecast?.travelTimeReduction || 0,
      serviceAccessibility: p.impact_forecast?.serviceAccessibility || 0,
      satisfactionImprovement: p.impact_forecast?.satisfactionImprovement || 0,
      budgetUtilization: p.impact_forecast?.budgetUtilization || 0,
    },
  };
}

// ============================================================
// API Endpoints
// ============================================================

export const api = {
  // Authentication
  async login(email: string, role: string): Promise<{ access_token: string; role: string }> {
    const response = await apiFetch('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: 'password123', role })
    });
    const data = await response.json();
    setAccessToken(data.access_token);
    setStoredRole(data.role);
    return data;
  },

  async getMe(): Promise<UserProfile> {
    const response = await apiFetch('/auth/me');
    const user = await response.json();
    return {
      id: String(user.id),
      name: user.name,
      role: user.role as UserProfile['role'],
      constituency: user.constituency || '',
      district: user.district || '',
      state: user.state || '',
      email: user.email,
      avatar: user.avatar || undefined,
    };
  },

  // Villages
  async getVillages(): Promise<Village[]> {
    const response = await apiFetch('/villages');
    const list = await response.json();
    return list.map(mapVillageToFrontend);
  },

  // Complaints / Citizen Submissions
  async getComplaints(filters?: { category?: string; village_id?: string; status?: string }): Promise<CitizenSubmission[]> {
    const params = new URLSearchParams();
    if (filters?.category) params.set('category', filters.category);
    if (filters?.village_id) params.set('village_id', filters.village_id);
    if (filters?.status) params.set('status', filters.status);

    const query = params.toString() ? `?${params.toString()}` : '';
    const response = await apiFetch(`/complaints${query}`);
    const list = await response.json();
    return list.map(mapComplaintToFrontend);
  },

  async createComplaint(formData: FormData): Promise<CitizenSubmission> {
    const response = await apiFetch('/complaints', {
      method: 'POST',
      body: formData, // browser automatically sets multipart headers
    });
    const c = await response.json();
    return mapComplaintToFrontend(c);
  },

  async updateComplaint(ticketId: string, updates: { status?: string; urgency?: string; category?: string; duplicate_of?: string; theme?: string }): Promise<CitizenSubmission> {
    const response = await apiFetch(`/complaints/${ticketId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    const data = await response.json();
    return mapComplaintToFrontend(data);
  },

  // Projects
  async getProjects(): Promise<DevelopmentProject[]> {
    const response = await apiFetch('/projects');
    const list = await response.json();
    return list.map(mapProjectToFrontend);
  },

  async updateProject(projectId: string, updates: { status?: string; budget_allocated?: number; completion_percentage?: number; assigned_to?: string }): Promise<DevelopmentProject> {
    const response = await apiFetch(`/projects/${projectId}`, {
      method: 'PUT',
      body: JSON.stringify(updates)
    });
    const data = await response.json();
    return mapProjectToFrontend(data);
  },

  // Recommendations
  async getRecommendations(): Promise<AIRecommendation[]> {
    const response = await apiFetch('/recommendations');
    const list = await response.json();
    return list.map(mapRecommendationToFrontend);
  },

  async recalculateRecommendations(): Promise<AIRecommendation[]> {
    const response = await apiFetch('/recommendations/recalculate', {
      method: 'POST'
    });
    const list = await response.json();
    return list.map(mapRecommendationToFrontend);
  },

  // Development Plans
  async getPlans(): Promise<DevelopmentPlan[]> {
    const response = await apiFetch('/plans');
    const list = await response.json();
    return list.map((p: any) => ({
      id: p.id,
      name: p.name,
      status: p.status as DevelopmentPlan['status'],
      totalBudget: p.total_budget || 0,
      allocatedBudget: p.allocated_budget || 0,
      projects: (p.projects || []).map(mapProjectToFrontend),
      createdAt: p.created_at,
      updatedAt: p.updated_at
    }));
  },

  // Reports
  async getReports(): Promise<Report[]> {
    const response = await apiFetch('/reports');
    const list = await response.json();
    return list.map((r: any) => ({
      id: r.id,
      title: r.title,
      type: r.type as Report['type'],
      status: r.status as Report['status'],
      createdAt: r.created_at,
      dateRange: { start: r.date_range?.start || '', end: r.date_range?.end || '' },
      sections: r.sections || []
    }));
  },

  // AI Copilot
  async askCopilot(query: string): Promise<{ reply: string; data?: any }> {
    const response = await apiFetch('/copilot', {
      method: 'POST',
      body: JSON.stringify({ query })
    });
    return response.json();
  },

  // Analytics
  async getDashboardAnalytics(): Promise<{ kpis: any[]; category_distribution: any[] }> {
    const response = await apiFetch('/analytics/dashboard');
    return response.json();
  }
};
