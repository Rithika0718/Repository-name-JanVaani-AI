// ============================================================
// JanVaani AI – AI Copilot Pre-built Responses
// ============================================================

export interface CopilotResponse {
  query: string;
  keywords: string[];
  response: string;
  hasTable?: boolean;
  tableData?: { headers: string[]; rows: string[][] };
}

export const copilotResponses: CopilotResponse[] = [
  {
    query: 'What are the top issues this month?',
    keywords: ['top', 'issues', 'month', 'priority', 'main', 'major'],
    response: `## Top Issues — June 2026

Based on analysis of **1,860 citizen submissions** received this month across Coimbatore constituency:

### Priority Rankings

| Rank | Issue Category | Submissions | Trend | Urgency |
|------|---------------|-------------|-------|---------|
| 1 | Road Infrastructure | 521 | ↑ 18% | Critical |
| 2 | Water Supply | 335 | ↑ 24% | Critical |
| 3 | Electricity | 242 | ↑ 12% | High |
| 4 | Healthcare | 198 | ↑ 8% | High |
| 5 | Sanitation | 149 | ↑ 15% | High |

### Key Observations

- **Road Infrastructure** continues to dominate with 28% of all requests. The Sulur-Highway connector has the highest concentration of complaints (847 total).
- **Water Supply** has seen the sharpest increase (+24%) driven by summer demand and borewell failures in Pollachi East Zone.
- **Healthcare** submissions from Mettupalayam have increased 40% since the PHC doctor vacancy.

### Recommended Actions
1. Fast-track the Sulur road upgrade (Priority Score: 94/100)
2. Deploy emergency water tankers to Pollachi East Ward 12-18
3. Expedite doctor posting at Mettupalayam PHC`,
    hasTable: true,
    tableData: {
      headers: ['Rank', 'Category', 'Submissions', 'Trend', 'Urgency'],
      rows: [
        ['1', 'Road Infrastructure', '521', '↑ 18%', 'Critical'],
        ['2', 'Water Supply', '335', '↑ 24%', 'Critical'],
        ['3', 'Electricity', '242', '↑ 12%', 'High'],
        ['4', 'Healthcare', '198', '↑ 8%', 'High'],
        ['5', 'Sanitation', '149', '↑ 15%', 'High'],
      ],
    },
  },
  {
    query: 'Which villages require immediate intervention?',
    keywords: ['village', 'immediate', 'intervention', 'urgent', 'critical', 'emergency'],
    response: `## Villages Requiring Immediate Intervention

Analysis of urgency scores, citizen density, and infrastructure gaps identifies **4 villages** requiring immediate action:

### 🔴 Critical — Immediate Response Required

**1. Sulur** — Priority Score: 94/100
- 847 active submissions (highest in constituency)
- Road infrastructure collapse affecting school and hospital access
- 5,400 residents directly impacted
- Action: Emergency road repair + permanent upgrade funding

**2. Pollachi** — Priority Score: 89/100
- 623 water supply complaints in 4 months
- 3 contaminated borewells — public health risk
- 8,200 residents without reliable water
- Action: Emergency tanker deployment + pipeline fast-track

### 🟠 High — Response Within 2 Weeks

**3. Mettupalayam** — Priority Score: 86/100
- PHC without doctor for 4 months
- Tribal population health access at risk
- 412 healthcare submissions
- Action: Temporary doctor deputation + ambulance service

**4. Annur** — Priority Score: 78/100
- 289 street lighting complaints
- 40% increase in nighttime safety incidents
- Action: Solar street light installation (42 streets)

### Summary
These 4 villages account for **62% of all critical-priority submissions** in the constituency. Combined intervention budget: ₹12.0 Cr.`,
  },
  {
    query: 'Why is this project ranked first?',
    keywords: ['why', 'ranked', 'first', 'top', 'priority', 'score', 'reason'],
    response: `## Priority Score Breakdown — Sulur Road Upgrade

The **Road Upgrade — Sulur to Highway NH-47 Connector** ranks #1 with a composite priority score of **94/100**.

### Score Components

| Factor | Score | Weight | Contribution |
|--------|-------|--------|-------------|
| Citizen Demand | 95/100 | 20% | 19.0 |
| Population Impact | 88/100 | 15% | 13.2 |
| Infrastructure Deficit | 92/100 | 15% | 13.8 |
| Distance to Services | 90/100 | 12% | 10.8 |
| Budget Efficiency | 85/100 | 12% | 10.2 |
| Plan Alignment | 96/100 | 10% | 9.6 |
| Historical Requests | 91/100 | 8% | 7.3 |
| Urgency Score | 94/100 | 8% | 7.5 |
| **Total** | | **100%** | **91.4 → 94** |

### Why It Outranks Others

1. **Highest citizen demand**: 847 submissions — 3.2x more than any other single project
2. **Critical accessibility**: This road is the only route to both the school (1,200 students) and the nearest hospital
3. **Cost efficiency**: ₹2.8 Cr for 4.2 km delivers 15-year projected utility — one of the best ₹/beneficiary ratios
4. **Policy alignment**: Directly supports 3 District Development Plan targets and NH connectivity goals
5. **Urgency**: Road deterioration is accelerating — monsoon season will make it impassable

### Comparative Context
This project scores 5 points higher than the #2 recommendation (Pollachi Water Supply, score 89) primarily due to its superior citizen demand signal and multi-sector impact (education + healthcare + transportation).`,
    hasTable: true,
    tableData: {
      headers: ['Factor', 'Score', 'Weight', 'Contribution'],
      rows: [
        ['Citizen Demand', '95/100', '20%', '19.0'],
        ['Population Impact', '88/100', '15%', '13.2'],
        ['Infrastructure Deficit', '92/100', '15%', '13.8'],
        ['Distance to Services', '90/100', '12%', '10.8'],
        ['Budget Efficiency', '85/100', '12%', '10.2'],
        ['Plan Alignment', '96/100', '10%', '9.6'],
        ['Historical Requests', '91/100', '8%', '7.3'],
        ['Urgency Score', '94/100', '8%', '7.5'],
      ],
    },
  },
  {
    query: 'What is the projected impact of this road upgrade?',
    keywords: ['projected', 'impact', 'road', 'upgrade', 'benefit', 'forecast'],
    response: `## Projected Impact — Sulur Road Upgrade

### Direct Impact Metrics

| Metric | Current | Projected | Improvement |
|--------|---------|-----------|-------------|
| Commute Time (to highway) | 45 min | 18 min | 60% reduction |
| School Access Time | 35 min | 12 min | 66% reduction |
| Hospital Access Time | 45 min | 18 min | 60% reduction |
| Road Accidents (annual) | 23 | ~8 | 65% reduction |
| Vehicle Operating Cost | ₹12/km | ₹5/km | 58% reduction |

### Population Impact
- **Direct beneficiaries**: 5,400 residents in 3 wards
- **Indirect beneficiaries**: 18,000+ (through improved market access and emergency services)
- **Student impact**: 1,200 students with safer, faster school commute
- **Economic impact**: Estimated ₹4.2 Cr annual savings in vehicle repair and fuel costs

### Timeline
- **Phase 1** (Month 1-3): Foundation and drainage work
- **Phase 2** (Month 4-6): Road laying and surfacing
- **Phase 3** (Month 7-8): Markings, signage, and safety features
- **Phase 4** (Month 9): Quality inspection and handover

### Citizen Satisfaction Projection
Based on similar road projects in the district, citizen satisfaction is projected to increase by **22%** within 6 months of completion. Historical data from the Mettupalayam bypass project (2024) showed a 25% satisfaction increase.

### Budget Analysis
- **Total cost**: ₹2.8 Cr
- **Cost per beneficiary**: ₹5,185
- **Cost per km**: ₹66.7 L/km
- **15-year NPV benefit**: ₹18.4 Cr (6.6x return on investment)`,
  },
  {
    query: 'Generate constituency development report',
    keywords: ['generate', 'report', 'constituency', 'development', 'summary'],
    response: `## Coimbatore Constituency Development Report
### Period: June 2026

---

### Executive Summary

The Coimbatore constituency processed **14,832 citizen submissions** over the past 12 months, with a **12.5% increase** in engagement compared to the previous period. AI-driven analysis has identified **47 priority projects** with a combined estimated budget of ₹25.0 Cr.

### Key Achievements
- ✅ 6,421 issues resolved (43.3% resolution rate)
- ✅ Average response time reduced from 12 days to 4.2 days
- ✅ 23 active hotspots identified and being addressed
- ✅ Citizen satisfaction improved to 73% (+5.1%)

### Category Analysis
1. **Road Infrastructure** (28%): 4,154 requests — Sulur highway connector is the critical priority
2. **Water Supply** (18%): 2,670 requests — Pollachi East Zone requires immediate pipeline extension
3. **Electricity** (13%): 1,928 requests — Street lighting dominates; solar deployment recommended
4. **Healthcare** (11%): 1,631 requests — Mettupalayam PHC vacancy is the top concern
5. **Other Categories** (30%): 4,449 requests across sanitation, education, transport, agriculture

### Top 5 Recommended Projects

| # | Project | Score | Budget | Beneficiaries |
|---|---------|-------|--------|---------------|
| 1 | Sulur Road Upgrade | 94 | ₹2.8 Cr | 5,400 |
| 2 | Pollachi Water Network | 89 | ₹4.5 Cr | 8,200 |
| 3 | Mettupalayam PHC | 86 | ₹3.5 Cr | 12,500 |
| 4 | Annur Solar Lighting | 78 | ₹1.2 Cr | 28,710 |
| 5 | Kinathukadavu Digital Lab | 72 | ₹85 L | 1,800 |

### Budget Utilization
- **Allocated**: ₹17.05 Cr
- **Utilized**: ₹8.2 Cr (48.1%)
- **Remaining**: ₹8.85 Cr
- **Additional Required**: ₹7.95 Cr for all priority projects

### Recommendations
1. Prioritize road and water infrastructure projects for Q3 2026
2. Deploy temporary healthcare staff while permanent recruitment progresses
3. Expand solar street lighting program across 5 additional blocks
4. Establish digital education labs in 3 rural schools under NEP 2020
5. Allocate contingency budget of ₹2 Cr for monsoon-related emergencies

---
*Report generated by JanVaani AI Intelligence Engine*
*Data sources: Citizen submissions, Geographic analysis, Infrastructure audit, Budget records*`,
  },
  {
    query: 'Generate meeting briefing',
    keywords: ['meeting', 'briefing', 'brief', 'prepare', 'agenda'],
    response: `## Meeting Briefing — Constituency Review
### Date: ${new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}

---

### Agenda Items

**1. Urgent Matters (10 min)**
- Sulur road deterioration — monsoon preparedness
- Pollachi water contamination — 3 borewells testing positive
- Mettupalayam PHC — 4 months without doctor

**2. Project Updates (15 min)**

| Project | Status | Completion | Next Milestone |
|---------|--------|------------|----------------|
| Sulur Road Upgrade | In Progress | 35% | Foundation work by Jul 15 |
| Pollachi Water Network | Approved | 15% | Pipeline tender by Jul 1 |
| Mettupalayam PHC | Approved | 8% | Doctor deputation by Jun 30 |

**3. Budget Review (10 min)**
- Current utilization: 48.1% of allocated ₹17.05 Cr
- Pending disbursements: ₹3.2 Cr
- Additional budget request: ₹7.95 Cr for Q3 projects

**4. Citizen Feedback Summary (10 min)**
- 1,860 submissions this month (+12.5% MoM)
- Top concern: Road infrastructure (28%)
- Rising concern: Water supply (+24% increase)
- Satisfaction trend: 73% (↑5.1%)

**5. Action Items for Follow-up**
- [ ] Expedite Sulur road Phase 1 completion
- [ ] Deploy 4 water tankers to Pollachi East
- [ ] Contact DHO for Mettupalayam doctor posting
- [ ] Review solar lighting vendor proposals
- [ ] Schedule site visit to Kinathukadavu school

---
*Briefing prepared by JanVaani AI Copilot*`,
  },
  {
    query: 'Budget allocation suggestions',
    keywords: ['budget', 'allocation', 'suggest', 'fund', 'spending', 'money'],
    response: `## Budget Allocation Recommendations — Q3 FY 2026-27

### Current Budget Position

| Category | Allocated | Spent | Remaining | Utilization |
|----------|-----------|-------|-----------|-------------|
| Road Infrastructure | ₹8.5 Cr | ₹4.2 Cr | ₹4.3 Cr | 49% |
| Water Supply | ₹4.5 Cr | ₹1.8 Cr | ₹2.7 Cr | 40% |
| Healthcare | ₹2.0 Cr | ₹0.8 Cr | ₹1.2 Cr | 40% |
| Electricity | ₹1.2 Cr | ₹0.6 Cr | ₹0.6 Cr | 50% |
| Education | ₹0.85 Cr | ₹0.2 Cr | ₹0.65 Cr | 24% |
| **Total** | **₹17.05 Cr** | **₹7.6 Cr** | **₹9.45 Cr** | **45%** |

### Recommended Reallocation

Based on citizen demand patterns and priority scoring:

1. **Increase Water Supply budget by ₹2.0 Cr** — Demand has surged 24% and current allocation is insufficient for the Pollachi pipeline project
2. **Maintain Road Infrastructure** — Adequate if Sulur project stays on timeline
3. **Increase Healthcare by ₹1.5 Cr** — Mettupalayam PHC upgrade requires additional equipment funding
4. **Redirect ₹0.5 Cr from Education to Sanitation** — Drainage projects are more time-sensitive pre-monsoon

### Efficiency Analysis
- **Best ROI project**: Annur Solar Lighting — ₹1.2 Cr serving 28,710 people (₹418/beneficiary)
- **Highest demand project**: Sulur Road — 847 submissions driving the investment case
- **Quick win**: Bus route extension — ₹50 L for 35,000 beneficiary reach

### Risk Flags
⚠️ Education budget utilization at 24% — risk of lapsing if not deployed by Sep 2026
⚠️ Monsoon contingency not budgeted — recommend ₹2 Cr reserve

---
*Analysis by JanVaani AI Budget Intelligence Module*`,
  },
];

export function findBestResponse(query: string): CopilotResponse | null {
  const normalizedQuery = query.toLowerCase();

  // Try exact match first
  const exact = copilotResponses.find(
    r => r.query.toLowerCase() === normalizedQuery
  );
  if (exact) return exact;

  // Keyword matching
  let bestMatch: CopilotResponse | null = null;
  let bestScore = 0;

  for (const response of copilotResponses) {
    const score = response.keywords.reduce((acc, keyword) => {
      return acc + (normalizedQuery.includes(keyword) ? 1 : 0);
    }, 0);

    if (score > bestScore) {
      bestScore = score;
      bestMatch = response;
    }
  }

  return bestScore >= 2 ? bestMatch : null;
}
