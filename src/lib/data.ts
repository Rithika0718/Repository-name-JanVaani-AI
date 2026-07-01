// ============================================================
// JanVaani AI – Comprehensive Mock Data Layer
// ============================================================

import type {
  Village,
  CitizenSubmission,
  KPIMetric,
  TimeSeriesPoint,
  CategoryDistribution,
  AIRecommendation,
  DevelopmentProject,
  Report,
  UserProfile,
  IssueCategory,
  Priority,
  SubmissionStatus,
  InputMethod,
  Language,
  DevelopmentPlan,
} from './types';
import { CATEGORY_LABELS } from './types';

// ─── Villages (Coimbatore District) ─────────────────────────
export const villages: Village[] = [
  { id: 'v1', name: 'Sulur', block: 'Sulur', district: 'Coimbatore', state: 'Tamil Nadu', population: 52340, location: { lat: 11.0382, lng: 77.1270 }, wardCount: 18 },
  { id: 'v2', name: 'Pollachi', block: 'Pollachi', district: 'Coimbatore', state: 'Tamil Nadu', population: 95682, location: { lat: 10.6580, lng: 77.0082 }, wardCount: 36 },
  { id: 'v3', name: 'Mettupalayam', block: 'Mettupalayam', district: 'Coimbatore', state: 'Tamil Nadu', population: 75430, location: { lat: 11.2990, lng: 76.9378 }, wardCount: 24 },
  { id: 'v4', name: 'Annur', block: 'Annur', district: 'Coimbatore', state: 'Tamil Nadu', population: 28710, location: { lat: 11.2340, lng: 77.1080 }, wardCount: 12 },
  { id: 'v5', name: 'Kinathukadavu', block: 'Kinathukadavu', district: 'Coimbatore', state: 'Tamil Nadu', population: 18920, location: { lat: 10.8020, lng: 76.9880 }, wardCount: 8 },
  { id: 'v6', name: 'Perur', block: 'Perur', district: 'Coimbatore', state: 'Tamil Nadu', population: 34560, location: { lat: 10.9670, lng: 76.9130 }, wardCount: 14 },
  { id: 'v7', name: 'Madukkarai', block: 'Madukkarai', district: 'Coimbatore', state: 'Tamil Nadu', population: 45230, location: { lat: 10.9120, lng: 76.9560 }, wardCount: 16 },
  { id: 'v8', name: 'Thondamuthur', block: 'Thondamuthur', district: 'Coimbatore', state: 'Tamil Nadu', population: 22890, location: { lat: 11.0150, lng: 76.8340 }, wardCount: 10 },
  { id: 'v9', name: 'Karamadai', block: 'Karamadai', district: 'Coimbatore', state: 'Tamil Nadu', population: 41670, location: { lat: 11.2460, lng: 76.9580 }, wardCount: 15 },
  { id: 'v10', name: 'Valparai', block: 'Valparai', district: 'Coimbatore', state: 'Tamil Nadu', population: 31250, location: { lat: 10.3270, lng: 76.9510 }, wardCount: 12 },
  { id: 'v11', name: 'Sarcarsamakulam', block: 'Sulur', district: 'Coimbatore', state: 'Tamil Nadu', population: 15340, location: { lat: 11.0820, lng: 77.0630 }, wardCount: 6 },
  { id: 'v12', name: 'Vadavalli', block: 'Perur', district: 'Coimbatore', state: 'Tamil Nadu', population: 38740, location: { lat: 11.0210, lng: 76.9010 }, wardCount: 14 },
  { id: 'v13', name: 'Kovaipudur', block: 'Madukkarai', district: 'Coimbatore', state: 'Tamil Nadu', population: 27650, location: { lat: 10.9550, lng: 76.8920 }, wardCount: 10 },
  { id: 'v14', name: 'Narasimhanaickenpalayam', block: 'Annur', district: 'Coimbatore', state: 'Tamil Nadu', population: 19870, location: { lat: 11.1890, lng: 77.0940 }, wardCount: 8 },
  { id: 'v15', name: 'Ettimadai', block: 'Madukkarai', district: 'Coimbatore', state: 'Tamil Nadu', population: 12430, location: { lat: 10.9050, lng: 76.8440 }, wardCount: 5 },
];

export const blocks = [...new Set(villages.map(v => v.block))];

// ─── Citizen Submissions ────────────────────────────────────
const categories: IssueCategory[] = ['road_infrastructure', 'water_supply', 'electricity', 'healthcare', 'education', 'sanitation', 'waste_management', 'transportation', 'agriculture', 'public_safety', 'housing', 'employment'];
const priorities: Priority[] = ['critical', 'high', 'medium', 'low'];
const statuses: SubmissionStatus[] = ['pending', 'in_progress', 'resolved', 'escalated'];
const inputMethods: InputMethod[] = ['voice', 'text', 'image', 'whatsapp', 'social_media'];
const languages: Language[] = ['english', 'tamil', 'hindi', 'telugu', 'kannada', 'malayalam'];
const sentiments = ['positive', 'negative', 'neutral'] as const;

const submissionTemplates: Record<IssueCategory, { texts: string[]; themes: string[] }> = {
  road_infrastructure: {
    texts: [
      'The main road connecting our village to the highway has been severely damaged for over 6 months. Heavy trucks have created deep potholes making it dangerous for two-wheelers.',
      'Street lights on the bypass road are not functioning. Accidents have increased at night near the school zone.',
      'We need a proper bridge over the canal near the agricultural market. During monsoon, the temporary bridge gets submerged.',
      'The road from our village to the bus stop is unpaved. Children walking to school face difficulties during rainy season.',
      'Speed breakers are needed near the primary school. Vehicles pass at high speed creating safety risks for children.',
    ],
    themes: ['Road Repair', 'Street Lighting', 'Bridge Construction', 'Road Paving', 'Traffic Safety'],
  },
  water_supply: {
    texts: [
      'Our ward has not received piped water supply for the past 3 weeks. We are dependent on private tankers which is costly for daily wage workers.',
      'The borewell in our area has dried up. Over 200 families are affected. We need a new borewell or alternative water supply arrangement.',
      'The overhead tank was constructed 2 years ago but the pipeline connection to our street was never completed.',
      'Water contamination has been reported in our area. Several children have fallen sick with waterborne diseases.',
      'The water supply timing is only 30 minutes per day which is insufficient for families with elderly members.',
    ],
    themes: ['Water Shortage', 'Borewell', 'Pipeline', 'Water Quality', 'Supply Timing'],
  },
  electricity: {
    texts: [
      'Frequent power cuts lasting 4-6 hours daily are affecting small businesses in our area. Transformer replacement was promised but not done.',
      'Multiple streetlights in our ward have been non-functional for months. Crime incidents have increased in poorly lit areas.',
      'The transformer serving our agricultural area is overloaded. Voltage fluctuations are damaging irrigation pump motors.',
      'We request installation of new electricity connections for 45 houses in the newly developed layout.',
      'Power lines are dangerously sagging near the residential area. One pole is tilted and poses risk during storms.',
    ],
    themes: ['Power Cuts', 'Street Lighting', 'Transformer', 'New Connections', 'Safety Hazard'],
  },
  healthcare: {
    texts: [
      'The primary health centre in our village has been functioning without a doctor for 4 months. Patients have to travel 25 km to the district hospital.',
      'We need a 24/7 ambulance service. Last month, a pregnant woman had complications and the nearest ambulance took 2 hours to arrive.',
      'The government hospital needs additional beds. Currently patients are being turned away and referred to private hospitals.',
      'Our village needs a dedicated maternal health facility. Women have to travel far for prenatal checkups.',
      'The pharmacy at the PHC frequently runs out of essential medicines. Diabetic and hypertension patients are most affected.',
    ],
    themes: ['Doctor Shortage', 'Ambulance Service', 'Hospital Capacity', 'Maternal Health', 'Medicine Supply'],
  },
  education: {
    texts: [
      'The government school building roof is leaking. During monsoon, classes cannot be conducted properly. Students sit in water-logged classrooms.',
      'We need a computer lab in our middle school. Students from rural areas are falling behind in digital literacy.',
      'The school does not have adequate toilet facilities. Girl students often skip school due to lack of separate toilets.',
      'We request a library with Tamil and English books for our village school. Currently there are no reading materials available.',
      'Mid-day meal quality has declined significantly. Parents are concerned about nutritional value of food being served.',
    ],
    themes: ['Infrastructure', 'Digital Education', 'Sanitation', 'Library', 'Mid-day Meals'],
  },
  sanitation: {
    texts: [
      'Open drainage in our street is causing health hazards. Mosquito breeding has increased leading to dengue cases.',
      'The public toilet constructed under Swachh Bharat is not maintained. It has become unusable within 6 months.',
      'We need underground drainage system. Currently sewage flows openly on the main road affecting shops and residents.',
      'Stagnant water near the temple pond area is breeding mosquitoes. Fogging has not been done in months.',
      'The community septic tank is overflowing. The waste is seeping into the nearby water source.',
    ],
    themes: ['Drainage', 'Public Toilets', 'Underground Drainage', 'Mosquito Control', 'Sewage Management'],
  },
  waste_management: {
    texts: [
      'Garbage collection has been irregular for the past month. Waste is piling up near the bus stop creating unhygienic conditions.',
      'We need segregated waste collection bins in our ward. Currently all waste goes to a single dump.',
      'The garbage dump near our residential area needs to be relocated. The smell and health risks are unbearable.',
      'Plastic waste is accumulating in the river near our village. We request a cleanup drive and proper waste disposal.',
      'Construction debris has been dumped on the roadside near our village entrance. It has been there for 3 months.',
    ],
    themes: ['Collection', 'Segregation', 'Dump Relocation', 'River Cleanup', 'Debris Removal'],
  },
  transportation: {
    texts: [
      'Bus frequency to our village has reduced from 8 to 3 buses per day. Students and workers are severely affected.',
      'We need a proper bus shelter at the main junction. During monsoon, passengers including elderly wait in the rain.',
      'The last bus service to our village is at 6 PM. Workers returning from evening shifts have no public transport.',
      'Our village is not connected to the new express bus route. We request at least 2 express stops daily.',
      'The road to the nearest railway station is in poor condition. An auto ride costs ₹200 for just 8 km.',
    ],
    themes: ['Bus Frequency', 'Bus Shelter', 'Evening Service', 'Route Connectivity', 'Station Access'],
  },
  agriculture: {
    texts: [
      'Crop insurance claims from last year drought have not been processed. Over 300 farmers are waiting for compensation.',
      'We need repair of the irrigation canal. Water is not reaching the tail-end farms affecting 150 acres of paddy cultivation.',
      'Fertilizer subsidy distribution center is 30 km away. We request a local distribution point for our block.',
      'Wild animal intrusion from the forest area is destroying crops. We need solar fencing along the forest boundary.',
      'The soil testing laboratory appointment takes 3 months. Farmers cannot plan crops without timely soil reports.',
    ],
    themes: ['Crop Insurance', 'Irrigation', 'Fertilizer Access', 'Crop Protection', 'Soil Testing'],
  },
  public_safety: {
    texts: [
      'There is no police outpost in our village. The nearest station is 15 km away. Response time for emergencies is very high.',
      'Illegal sand mining near the river is weakening the bridge foundation. Despite complaints, no action has been taken.',
      'Street lighting and CCTV cameras are needed at the bus stop area. Multiple theft incidents have been reported.',
      'Stray dog menace has increased. Several children have been bitten. Animal control has not responded to complaints.',
      'The fire station is 20 km from our village. We request at least a fire hydrant installation in our area.',
    ],
    themes: ['Police Outpost', 'Illegal Mining', 'Surveillance', 'Animal Control', 'Fire Safety'],
  },
  housing: {
    texts: [
      'PMAY housing allotment for our ward has been pending for 2 years. Eligible beneficiaries are still living in temporary shelters.',
      'The community housing scheme walls are developing cracks within 1 year of construction. Quality investigation is needed.',
      'We need affordable housing for 60 families displaced by the road widening project. Rehabilitation has not been provided.',
      'Patta transfer for government housing has been delayed. Residents cannot get bank loans without proper documentation.',
      'The housing colony lacks basic amenities - no streetlights, no drainage, and unpaved internal roads.',
    ],
    themes: ['PMAY', 'Construction Quality', 'Rehabilitation', 'Documentation', 'Colony Infrastructure'],
  },
  employment: {
    texts: [
      'MGNREGA work has not been provided this season. Over 200 families depend on it during the agricultural off-season.',
      'We request skill development training center in our block. Youth have to travel to the city for any vocational training.',
      'The government employment exchange has not updated job listings for 6 months. Registration process is also very slow.',
      'Women self-help groups need working capital loans. The current microfinance interest rates are too high.',
      'Local artisans need a marketplace or exhibition facility to sell products. Current marketing channels are limited.',
    ],
    themes: ['MGNREGA', 'Skill Development', 'Employment Exchange', 'SHG Support', 'Artisan Market'],
  },
  other: {
    texts: [
      'The community hall needs renovation. It is the only public gathering space in our village.',
    ],
    themes: ['Community Infrastructure'],
  },
};

function randomFromArray<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateSubmissions(): CitizenSubmission[] {
  const subs: CitizenSubmission[] = [];
  const names = ['Rajesh Kumar', 'Priya Devi', 'Murugan S', 'Lakshmi N', 'Karthik R', 'Anitha M', 'Senthil V', 'Kavitha P', 'Ravi Shankar', 'Meena K', 'Arjun B', 'Divya S', 'Gopalakrishnan', 'Saravanan T', 'Jayalakshmi R', 'Mohan Das', 'Vijaya L', 'Suresh Babu', 'Nirmala G', 'Prakash M', 'Padma V', 'Ganesh K', 'Revathi S', 'Balasubramanian', 'Indira P'];

  for (let i = 0; i < 200; i++) {
    const cat = randomFromArray(categories);
    const template = submissionTemplates[cat];
    const village = randomFromArray(villages);
    const urgency = randomFromArray(priorities);
    const status = randomFromArray(statuses);
    const method = randomFromArray(inputMethods);
    const lang = randomFromArray(languages);
    const sentiment = randomFromArray([...sentiments]);
    const text = randomFromArray(template.texts);
    const theme = randomFromArray(template.themes);
    const daysAgo = Math.floor(Math.random() * 180);
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);

    subs.push({
      id: `sub-${String(i + 1).padStart(4, '0')}`,
      ticketId: `JV-2026-${String(10000 + i)}`,
      citizenName: randomFromArray(names),
      phone: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
      village,
      ward: `Ward ${Math.floor(Math.random() * village.wardCount) + 1}`,
      category: cat,
      inputMethod: method,
      language: lang,
      originalText: text,
      translatedText: text,
      summary: text.substring(0, 80) + '...',
      sentiment,
      urgency,
      status,
      theme,
      createdAt: date.toISOString(),
      updatedAt: new Date(date.getTime() + Math.random() * 86400000 * 5).toISOString(),
    });
  }

  return subs.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export const submissions: CitizenSubmission[] = generateSubmissions();

// ─── KPI Metrics ────────────────────────────────────────────
export const kpiMetrics: KPIMetric[] = [
  { id: 'total-requests', label: 'Total Requests', value: 14832, formattedValue: '14,832', trend: 'up', trendValue: 12.5, trendLabel: 'vs last month', icon: 'inbox', color: '#3b82f6' },
  { id: 'active-hotspots', label: 'Active Hotspots', value: 23, formattedValue: '23', trend: 'up', trendValue: 4.3, trendLabel: 'new this week', icon: 'flame', color: '#ef4444' },
  { id: 'top-issue', label: 'Most Requested', value: 0, formattedValue: 'Road Infrastructure', trend: 'stable', trendValue: 0, trendLabel: '28% of requests', icon: 'construction', color: '#f59e0b' },
  { id: 'affected-pop', label: 'Affected Population', value: 284500, formattedValue: '2.84L', trend: 'up', trendValue: 8.2, trendLabel: 'estimated reach', icon: 'users', color: '#8b5cf6' },
  { id: 'priority-projects', label: 'Priority Projects', value: 47, formattedValue: '47', trend: 'up', trendValue: 6, trendLabel: 'identified this quarter', icon: 'target', color: '#06b6d4' },
  { id: 'satisfaction', label: 'Citizen Satisfaction', value: 73, formattedValue: '73%', trend: 'up', trendValue: 5.1, trendLabel: 'vs last quarter', icon: 'smile', color: '#10b981' },
];

// ─── Monthly Trend Data ─────────────────────────────────────
export const monthlyTrends: TimeSeriesPoint[] = [
  { month: 'Jul 2025', value: 890, label: 'Jul' },
  { month: 'Aug 2025', value: 1120, label: 'Aug' },
  { month: 'Sep 2025', value: 1340, label: 'Sep' },
  { month: 'Oct 2025', value: 980, label: 'Oct' },
  { month: 'Nov 2025', value: 1210, label: 'Nov' },
  { month: 'Dec 2025', value: 1450, label: 'Dec' },
  { month: 'Jan 2026', value: 1680, label: 'Jan' },
  { month: 'Feb 2026', value: 1320, label: 'Feb' },
  { month: 'Mar 2026', value: 1540, label: 'Mar' },
  { month: 'Apr 2026', value: 1790, label: 'Apr' },
  { month: 'May 2026', value: 1650, label: 'May' },
  { month: 'Jun 2026', value: 1860, label: 'Jun' },
];

// ─── Category Distribution ──────────────────────────────────
export const categoryDistribution: CategoryDistribution[] = [
  { category: 'road_infrastructure', label: 'Road Infrastructure', count: 4154, percentage: 28, color: '#3b82f6' },
  { category: 'water_supply', label: 'Water Supply', count: 2670, percentage: 18, color: '#06b6d4' },
  { category: 'electricity', label: 'Electricity', count: 1928, percentage: 13, color: '#f59e0b' },
  { category: 'healthcare', label: 'Healthcare', count: 1631, percentage: 11, color: '#ef4444' },
  { category: 'sanitation', label: 'Sanitation', count: 1187, percentage: 8, color: '#10b981' },
  { category: 'education', label: 'Education', count: 890, percentage: 6, color: '#8b5cf6' },
  { category: 'transportation', label: 'Transportation', count: 742, percentage: 5, color: '#6366f1' },
  { category: 'waste_management', label: 'Waste Management', count: 594, percentage: 4, color: '#84cc16' },
  { category: 'agriculture', label: 'Agriculture', count: 445, percentage: 3, color: '#22c55e' },
  { category: 'public_safety', label: 'Public Safety', count: 297, percentage: 2, color: '#f97316' },
  { category: 'housing', label: 'Housing', count: 148, percentage: 1, color: '#ec4899' },
  { category: 'employment', label: 'Employment', count: 148, percentage: 1, color: '#14b8a6' },
];

// ─── Category Growth Trends ─────────────────────────────────
export const categoryGrowthTrends = [
  { month: 'Jan', road: 320, water: 210, electricity: 150, healthcare: 120, sanitation: 90 },
  { month: 'Feb', road: 280, water: 240, electricity: 130, healthcare: 140, sanitation: 85 },
  { month: 'Mar', road: 350, water: 190, electricity: 160, healthcare: 110, sanitation: 100 },
  { month: 'Apr', road: 400, water: 260, electricity: 180, healthcare: 150, sanitation: 95 },
  { month: 'May', road: 380, water: 300, electricity: 170, healthcare: 160, sanitation: 110 },
  { month: 'Jun', road: 420, water: 280, electricity: 200, healthcare: 170, sanitation: 120 },
];

// ─── Village Comparison Data ────────────────────────────────
export const villageComparison = villages.slice(0, 10).map(v => ({
  village: v.name,
  requests: Math.floor(Math.random() * 800) + 200,
  resolved: Math.floor(Math.random() * 500) + 100,
  population: v.population,
  satisfaction: Math.floor(Math.random() * 30) + 55,
}));

// ─── AI Recommendations ────────────────────────────────────
export const recommendations: AIRecommendation[] = [
  {
    id: 'rec-001',
    projectName: 'Road Upgrade — Sulur to Highway NH-47 Connector',
    village: villages[0],
    category: 'road_infrastructure',
    priorityScore: 94,
    priority: 'critical',
    reasoning: [
      'Highest citizen demand category with 847 related submissions in 6 months',
      'Estimated 5,400 direct beneficiaries across 3 wards',
      'Critical school accessibility improvement — 1,200 students use this route daily',
      'Nearest hospital accessibility reduced from 45 min to 18 min',
      'Strong alignment with District Development Plan 2025-2030 road network targets',
      'Cost-effective — ₹2.8 Cr for 4.2 km stretch with 15-year projected utility',
    ],
    beneficiaries: 5400,
    estimatedBudget: 28000000,
    budgetUnit: 'Cr',
    scoreBreakdown: { citizenDemand: 95, populationImpact: 88, infrastructureDeficit: 92, distanceToServices: 90, budgetEfficiency: 85, planAlignment: 96, historicalRequests: 91, urgencyScore: 94 },
    linkedSubmissions: 847,
    projectedImpact: { travelTimeReduction: '60% reduction in commute time', serviceAccessibility: '3 new services within 15 min reach', satisfactionImprovement: '22% projected increase', budgetUtilization: '94% cost efficiency rating' },
    alignmentTags: ['District Dev Plan', 'NH Connectivity', 'School Safety', 'Healthcare Access'],
    createdAt: '2026-06-20T10:00:00Z',
  },
  {
    id: 'rec-002',
    projectName: 'Water Supply Network — Pollachi East Zone',
    village: villages[1],
    category: 'water_supply',
    priorityScore: 89,
    priority: 'critical',
    reasoning: [
      '623 citizen complaints about water supply in the past 4 months',
      'Population density zone serving 8,200 residents',
      'Current supply covers only 40% of households',
      'Water quality test results show contamination in 3 borewells',
      'Alignment with Jal Jeevan Mission functional household tap targets',
    ],
    beneficiaries: 8200,
    estimatedBudget: 45000000,
    budgetUnit: 'Cr',
    scoreBreakdown: { citizenDemand: 92, populationImpact: 95, infrastructureDeficit: 88, distanceToServices: 78, budgetEfficiency: 82, planAlignment: 90, historicalRequests: 87, urgencyScore: 91 },
    linkedSubmissions: 623,
    projectedImpact: { travelTimeReduction: '90% reduction in water fetching time', serviceAccessibility: 'Full coverage for 8,200 residents', satisfactionImprovement: '35% projected increase', budgetUtilization: '88% cost efficiency rating' },
    alignmentTags: ['Jal Jeevan Mission', 'Public Health', 'Women Empowerment', 'SDG Goal 6'],
    createdAt: '2026-06-19T14:30:00Z',
  },
  {
    id: 'rec-003',
    projectName: 'Primary Health Centre Upgrade — Mettupalayam',
    village: villages[2],
    category: 'healthcare',
    priorityScore: 86,
    priority: 'critical',
    reasoning: [
      '412 healthcare-related complaints from Mettupalayam block',
      'Nearest hospital is 25 km away with no ambulance service',
      'PHC has been without a resident doctor for 4 months',
      'Maternal health emergency response time exceeds safe thresholds',
      'Serves tribal population in nearby hill areas with limited mobility',
    ],
    beneficiaries: 12500,
    estimatedBudget: 35000000,
    budgetUnit: 'Cr',
    scoreBreakdown: { citizenDemand: 85, populationImpact: 92, infrastructureDeficit: 90, distanceToServices: 95, budgetEfficiency: 78, planAlignment: 88, historicalRequests: 80, urgencyScore: 89 },
    linkedSubmissions: 412,
    projectedImpact: { travelTimeReduction: '75% reduction in healthcare access time', serviceAccessibility: '5 new specialties available locally', satisfactionImprovement: '28% projected increase', budgetUtilization: '82% cost efficiency rating' },
    alignmentTags: ['National Health Mission', 'Tribal Welfare', 'Maternal Health', 'SDG Goal 3'],
    createdAt: '2026-06-18T09:15:00Z',
  },
  {
    id: 'rec-004',
    projectName: 'Solar Street Lighting — Annur Municipality',
    village: villages[3],
    category: 'electricity',
    priorityScore: 78,
    priority: 'high',
    reasoning: [
      '289 complaints about non-functional street lights and safety concerns',
      'Crime incidents increased 40% in poorly lit areas',
      'Solar installation reduces recurring electricity costs by 70%',
      'Covers 42 streets across 8 wards',
      'Supports Smart City mission renewable energy targets',
    ],
    beneficiaries: 28710,
    estimatedBudget: 12000000,
    budgetUnit: 'Cr',
    scoreBreakdown: { citizenDemand: 78, populationImpact: 80, infrastructureDeficit: 75, distanceToServices: 60, budgetEfficiency: 90, planAlignment: 82, historicalRequests: 72, urgencyScore: 76 },
    linkedSubmissions: 289,
    projectedImpact: { travelTimeReduction: 'N/A — safety improvement project', serviceAccessibility: '100% street coverage target', satisfactionImprovement: '18% projected increase', budgetUtilization: '91% cost efficiency rating' },
    alignmentTags: ['Smart City', 'Public Safety', 'Renewable Energy', 'Crime Reduction'],
    createdAt: '2026-06-17T11:45:00Z',
  },
  {
    id: 'rec-005',
    projectName: 'Government School Digital Lab — Kinathukadavu',
    village: villages[4],
    category: 'education',
    priorityScore: 72,
    priority: 'high',
    reasoning: [
      '198 submissions requesting digital education facilities',
      'Nearest computer training center is 35 km away',
      '1,800 students across 3 schools will benefit',
      'Digital literacy gap compared to urban schools is widening',
      'Alignment with NEP 2020 digital education mandate',
    ],
    beneficiaries: 1800,
    estimatedBudget: 8500000,
    budgetUnit: 'L',
    scoreBreakdown: { citizenDemand: 70, populationImpact: 65, infrastructureDeficit: 80, distanceToServices: 75, budgetEfficiency: 88, planAlignment: 78, historicalRequests: 68, urgencyScore: 62 },
    linkedSubmissions: 198,
    projectedImpact: { travelTimeReduction: '100% — facility available locally', serviceAccessibility: '3 schools connected to digital platform', satisfactionImprovement: '15% projected increase', budgetUtilization: '92% cost efficiency rating' },
    alignmentTags: ['NEP 2020', 'Digital India', 'Rural Education', 'Skill Development'],
    createdAt: '2026-06-16T16:00:00Z',
  },
  {
    id: 'rec-006',
    projectName: 'Underground Drainage — Perur Main Road',
    village: villages[5],
    category: 'sanitation',
    priorityScore: 68,
    priority: 'high',
    reasoning: [
      '176 sanitation-related complaints from Perur ward residents',
      'Open drainage causing dengue outbreak — 34 cases reported',
      'Commercial area affected — 120 shops face customer loss',
      'Project complements the existing road resurfacing plan',
    ],
    beneficiaries: 15000,
    estimatedBudget: 22000000,
    budgetUnit: 'Cr',
    scoreBreakdown: { citizenDemand: 72, populationImpact: 70, infrastructureDeficit: 78, distanceToServices: 55, budgetEfficiency: 75, planAlignment: 68, historicalRequests: 65, urgencyScore: 70 },
    linkedSubmissions: 176,
    projectedImpact: { travelTimeReduction: 'N/A — health improvement project', serviceAccessibility: '100% drainage coverage', satisfactionImprovement: '20% projected increase', budgetUtilization: '79% cost efficiency rating' },
    alignmentTags: ['Swachh Bharat', 'Public Health', 'Smart City', 'Commercial Zone'],
    createdAt: '2026-06-15T08:30:00Z',
  },
  {
    id: 'rec-007',
    projectName: 'Bus Route Extension — Thondamuthur to Coimbatore',
    village: villages[7],
    category: 'transportation',
    priorityScore: 64,
    priority: 'high',
    reasoning: [
      '156 complaints about inadequate public transport',
      'Currently only 3 buses per day serving 22,890 residents',
      'Workers and students affected — nearest city is 28 km',
      'Route extension can serve 4 intermediate villages',
    ],
    beneficiaries: 35000,
    estimatedBudget: 5000000,
    budgetUnit: 'L',
    scoreBreakdown: { citizenDemand: 68, populationImpact: 75, infrastructureDeficit: 70, distanceToServices: 80, budgetEfficiency: 92, planAlignment: 60, historicalRequests: 55, urgencyScore: 58 },
    linkedSubmissions: 156,
    projectedImpact: { travelTimeReduction: '50% reduction in commute time', serviceAccessibility: '4 villages connected', satisfactionImprovement: '25% projected increase', budgetUtilization: '95% cost efficiency rating' },
    alignmentTags: ['Public Transport', 'Rural Connectivity', 'Employment Access', 'Student Welfare'],
    createdAt: '2026-06-14T13:00:00Z',
  },
  {
    id: 'rec-008',
    projectName: 'Irrigation Canal Repair — Karamadai Block',
    village: villages[8],
    category: 'agriculture',
    priorityScore: 58,
    priority: 'medium',
    reasoning: [
      '134 farmer complaints about irrigation water not reaching fields',
      '150 acres of paddy cultivation affected',
      'Canal breach at 3 locations causing water wastage',
      'Monsoon season approaching — immediate repair needed',
    ],
    beneficiaries: 2800,
    estimatedBudget: 15000000,
    budgetUnit: 'Cr',
    scoreBreakdown: { citizenDemand: 60, populationImpact: 55, infrastructureDeficit: 65, distanceToServices: 50, budgetEfficiency: 70, planAlignment: 58, historicalRequests: 52, urgencyScore: 68 },
    linkedSubmissions: 134,
    projectedImpact: { travelTimeReduction: 'N/A — agricultural project', serviceAccessibility: '150 acres irrigated', satisfactionImprovement: '18% projected increase', budgetUtilization: '76% cost efficiency rating' },
    alignmentTags: ['Agricultural Development', 'Water Conservation', 'Farmer Welfare', 'Food Security'],
    createdAt: '2026-06-13T10:00:00Z',
  },
];

// ─── Development Projects ───────────────────────────────────
export const developmentProjects: DevelopmentProject[] = recommendations.map((rec, i) => ({
  id: `proj-${String(i + 1).padStart(3, '0')}`,
  name: rec.projectName,
  description: rec.reasoning.join('. '),
  village: rec.village,
  category: rec.category,
  priority: rec.priority,
  priorityScore: rec.priorityScore,
  status: i === 0 ? 'in_progress' : i < 3 ? 'approved' : i < 5 ? 'proposed' : 'draft',
  budget: rec.estimatedBudget,
  budgetAllocated: i < 3 ? rec.estimatedBudget * 0.8 : i < 5 ? rec.estimatedBudget * 0.3 : 0,
  startDate: i < 3 ? '2026-07-01' : i < 5 ? '2026-09-01' : '2026-12-01',
  endDate: i < 3 ? '2027-03-31' : i < 5 ? '2027-06-30' : '2027-12-31',
  beneficiaries: rec.beneficiaries,
  completionPercentage: i === 0 ? 35 : i === 1 ? 15 : i === 2 ? 8 : 0,
  assignedTo: ['District Engineer', 'Jal Nigam', 'DHO Office', 'TNEB', 'Block Education Officer', 'Municipal Engineer', 'TNSTC', 'Irrigation Dept'][i] || 'Unassigned',
  linkedRecommendation: rec.id,
  activityLog: [
    { id: `log-${i}-1`, action: 'Created', description: 'Project created from AI recommendation', user: 'System', timestamp: rec.createdAt },
    { id: `log-${i}-2`, action: 'Reviewed', description: 'Reviewed by District Planning Officer', user: 'R. Venkatesh, DPO', timestamp: new Date(new Date(rec.createdAt).getTime() + 86400000 * 2).toISOString() },
    ...(i < 3 ? [{ id: `log-${i}-3`, action: 'Approved', description: 'Approved by Collector', user: 'K. Nandakumar, DC', timestamp: new Date(new Date(rec.createdAt).getTime() + 86400000 * 5).toISOString() }] : []),
  ],
  impactForecast: {
    beneficiaries: rec.beneficiaries,
    travelTimeReduction: rec.scoreBreakdown.distanceToServices,
    serviceAccessibility: rec.scoreBreakdown.infrastructureDeficit,
    satisfactionImprovement: Math.round(rec.priorityScore * 0.3),
    budgetUtilization: rec.scoreBreakdown.budgetEfficiency,
  },
}));

// ─── Development Plans ──────────────────────────────────────
export const developmentPlans: DevelopmentPlan[] = [
  {
    id: 'plan-001',
    name: 'Coimbatore District FY 2026-27 Development Plan',
    status: 'active',
    totalBudget: 250000000,
    allocatedBudget: 170500000,
    projects: developmentProjects.slice(0, 5),
    createdAt: '2026-04-01T00:00:00Z',
    updatedAt: '2026-06-20T10:00:00Z',
  },
  {
    id: 'plan-002',
    name: 'Rural Infrastructure Priority Plan Q3 2026',
    status: 'draft',
    totalBudget: 80000000,
    allocatedBudget: 0,
    projects: developmentProjects.slice(5, 8),
    createdAt: '2026-06-15T00:00:00Z',
    updatedAt: '2026-06-18T10:00:00Z',
  },
];

// ─── Reports ────────────────────────────────────────────────
export const reports: Report[] = [
  { id: 'rpt-001', title: 'Coimbatore Constituency Monthly Report — June 2026', type: 'monthly_summary', status: 'generated', createdAt: '2026-06-20T10:00:00Z', dateRange: { start: '2026-06-01', end: '2026-06-30' }, sections: ['Executive Summary', 'KPI Overview', 'Category Analysis', 'Geographic Distribution', 'Priority Recommendations', 'Budget Summary'] },
  { id: 'rpt-002', title: 'FY 2026-27 Development Plan Report', type: 'constituency_development', status: 'generated', createdAt: '2026-05-15T14:00:00Z', dateRange: { start: '2026-04-01', end: '2027-03-31' }, sections: ['Vision Statement', 'Priority Projects', 'Budget Allocation', 'Timeline', 'Impact Projections', 'Risk Assessment'] },
  { id: 'rpt-003', title: 'Q1 2026 Budget Utilization Analysis', type: 'budget_analysis', status: 'published', createdAt: '2026-04-10T09:00:00Z', dateRange: { start: '2026-01-01', end: '2026-03-31' }, sections: ['Budget Overview', 'Category-wise Spending', 'Efficiency Metrics', 'Variance Analysis', 'Recommendations'] },
  { id: 'rpt-004', title: 'Road Infrastructure Impact Assessment — Sulur', type: 'impact_assessment', status: 'generated', createdAt: '2026-06-18T11:30:00Z', dateRange: { start: '2025-06-01', end: '2026-06-01' }, sections: ['Project Overview', 'Before/After Analysis', 'Beneficiary Survey', 'Economic Impact', 'Social Impact', 'Lessons Learned'] },
  { id: 'rpt-005', title: 'Water Supply Impact Assessment — Pollachi', type: 'impact_assessment', status: 'draft', createdAt: '2026-06-22T08:00:00Z', dateRange: { start: '2025-01-01', end: '2026-06-01' }, sections: ['Project Overview', 'Coverage Analysis', 'Health Impact', 'Cost-Benefit Analysis'] },
];

// ─── User Profile ───────────────────────────────────────────
export const currentUser: UserProfile = {
  id: 'user-001',
  name: 'Dr. K. Nandakumar',
  role: 'mp',
  constituency: 'Coimbatore',
  district: 'Coimbatore',
  state: 'Tamil Nadu',
  email: 'mp.coimbatore@gov.in',
};

// ─── Geographic Heatmap Points ──────────────────────────────
export const heatmapPoints: [number, number, number][] = villages.flatMap(v => {
  const points: [number, number, number][] = [];
  const submissionCount = submissions.filter(s => s.village.id === v.id).length;
  const intensity = Math.min(submissionCount / 20, 1);
  points.push([v.location.lat, v.location.lng, intensity]);
  for (let i = 0; i < Math.min(submissionCount, 15); i++) {
    points.push([
      v.location.lat + (Math.random() - 0.5) * 0.05,
      v.location.lng + (Math.random() - 0.5) * 0.05,
      Math.random() * 0.8 + 0.2,
    ]);
  }
  return points;
});

// ─── Recurring Request Trends ──────────────────────────────
export const recurringTrends = [
  { theme: 'Road Repair', jan: 45, feb: 52, mar: 61, apr: 58, may: 67, jun: 72 },
  { theme: 'Water Shortage', jan: 38, feb: 42, mar: 35, apr: 55, may: 68, jun: 71 },
  { theme: 'Power Cuts', jan: 28, feb: 31, mar: 34, apr: 40, may: 38, jun: 42 },
  { theme: 'Doctor Shortage', jan: 22, feb: 25, mar: 28, apr: 30, may: 32, jun: 35 },
  { theme: 'Drainage', jan: 18, feb: 20, mar: 22, apr: 26, may: 30, jun: 34 },
];
