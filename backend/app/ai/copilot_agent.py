import json
import logging
from typing import Dict, Any, List
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession
import google.generativeai as genai
from backend.app.config import settings

logger = logging.getLogger(__name__)

# Prebuilt static answers fallback dictionary (similar to copilot-responses.ts)
PREBUILT_RESPONSES = {
    "issues": """## Top Issues — June 2026

Based on analysis of citizen submissions received this month across Coimbatore constituency:

### Priority Rankings

| Rank | Issue Category | Submissions | Trend | Urgency |
|------|---------------|-------------|-------|---------|
| 1 | Road Infrastructure | 521 | ↑ 18% | Critical |
| 2 | Water Supply | 335 | ↑ 24% | Critical |
| 3 | Electricity | 242 | ↑ 12% | High |
| 4 | Healthcare | 198 | ↑ 8% | High |
| 5 | Sanitation | 149 | ↑ 15% | High |

### Key Observations
- **Road Infrastructure** continues to dominate with 28% of all requests.
- **Water Supply** has seen the sharpest increase (+24%) driven by summer demand.
- **Healthcare** submissions from Mettupalayam have increased 40% since the PHC doctor vacancy.""",

    "villages": """## Villages Requiring Immediate Intervention

Analysis of urgency scores, citizen density, and infrastructure gaps identifies **4 villages** requiring action:

### 🔴 Critical — Immediate Response Required
**1. Sulur** — Priority Score: 94/100
- 847 active submissions (highest in constituency)
- Action: Emergency road repair + permanent upgrade funding

**2. Pollachi** — Priority Score: 89/100
- 623 water supply complaints in 4 months
- Action: Emergency tanker deployment + pipeline fast-track""",

    "budget": """## Budget Allocation Recommendations — Q3 FY 2026-27

### Current Budget Position

| Category | Allocated | Spent | Remaining | Utilization |
|----------|-----------|-------|-----------|-------------|
| Road Infrastructure | ₹8.5 Cr | ₹4.2 Cr | ₹4.3 Cr | 49% |
| Water Supply | ₹4.5 Cr | ₹1.8 Cr | ₹2.7 Cr | 40% |
| Healthcare | ₹2.0 Cr | ₹0.8 Cr | ₹1.2 Cr | 40% |
| Electricity | ₹1.2 Cr | ₹0.6 Cr | ₹0.6 Cr | 50% |
| Education | ₹0.85 Cr | ₹0.2 Cr | ₹0.65 Cr | 24% |
| **Total** | **₹17.05 Cr** | **₹7.6 Cr** | **₹9.45 Cr** | **45%** |""",

    "default": """## JanVaani AI Governance Summary
Based on the current constituency data:
- **14,832** total citizen submissions processed
- **47** priority projects identified
- **23** active hotspots requiring attention

How can I help you today? You can ask about top issues, critical villages, or budget recommendations."""
}

SCHEMA_PROMPT = """
You are a Staff Data Engineer for the Government of India. 
Translate the user's natural language request into a standard SELECT SQL query.
The database is PostgreSQL/SQLite. Do not use complex postgres-specific functions if simple SELECT statements work.
The schema is:

TABLE users (
    id INTEGER PRIMARY KEY,
    email VARCHAR,
    name VARCHAR,
    role VARCHAR,
    constituency VARCHAR,
    district VARCHAR,
    state VARCHAR
);

TABLE villages (
    id VARCHAR PRIMARY KEY,
    name VARCHAR,
    block VARCHAR,
    district VARCHAR,
    state VARCHAR,
    population INTEGER,
    lat FLOAT,
    lng FLOAT,
    ward_count INTEGER
);

TABLE complaints (
    id VARCHAR PRIMARY KEY,
    ticket_id VARCHAR,
    citizen_name VARCHAR,
    phone VARCHAR,
    village_id VARCHAR REFERENCES villages(id),
    ward VARCHAR,
    category VARCHAR,
    input_method VARCHAR,
    language VARCHAR,
    original_text TEXT,
    translated_text TEXT,
    summary TEXT,
    sentiment VARCHAR,
    urgency VARCHAR,
    status VARCHAR,
    image_url VARCHAR,
    audio_url VARCHAR,
    duplicate_of VARCHAR,
    theme VARCHAR,
    created_at TIMESTAMP
);

TABLE projects (
    id VARCHAR PRIMARY KEY,
    name VARCHAR,
    description TEXT,
    village_id VARCHAR REFERENCES villages(id),
    category VARCHAR,
    priority VARCHAR,
    priority_score INTEGER,
    status VARCHAR,
    budget FLOAT,
    budget_allocated FLOAT,
    start_date VARCHAR,
    end_date VARCHAR,
    beneficiaries INTEGER,
    completion_percentage INTEGER,
    assigned_to VARCHAR,
    linked_recommendation VARCHAR
);

Write ONLY the SQL query. Do not wrap it in markdown code blocks. Do not add comments. Ensure it is a read-only SELECT statement.
"""

async def answer_copilot_query(query: str, db: AsyncSession) -> Dict[str, Any]:
    """Processes user chat queries using Gemini Text-to-SQL, running DB execution and returning formatting."""
    
    # Fallback if Gemini key is missing
    if not settings.GEMINI_API_KEY:
        logger.info("Gemini key is missing. Using prebuilt copilot response mapping.")
        lower_query = query.lower()
        if "issue" in lower_query or "top" in lower_query:
            return {"role": "assistant", "content": PREBUILT_RESPONSES["issues"]}
        elif "village" in lower_query or "critical" in lower_query:
            return {"role": "assistant", "content": PREBUILT_RESPONSES["villages"]}
        elif "budget" in lower_query or "fund" in lower_query:
            return {"role": "assistant", "content": PREBUILT_RESPONSES["budget"]}
        else:
            return {"role": "assistant", "content": PREBUILT_RESPONSES["default"]}

    try:
        model = genai.GenerativeModel("gemini-1.5-flash")
        
        # Step 1: Generate SQL query
        sql_prompt = f"{SCHEMA_PROMPT}\n\nUser Question: \"{query}\"\n\nSQL Output:"
        sql_response = model.generate_content(sql_prompt)
        sql_query = sql_response.text.strip()
        
        # Clean SQL syntax code block markers if Gemini included them anyway
        if sql_query.startswith("```sql"):
            sql_query = sql_query.split("```sql")[1].split("```")[0].strip()
        elif sql_query.startswith("```"):
            sql_query = sql_query.split("```")[1].split("```")[0].strip()

        logger.info(f"Gemini Generated SQL: {sql_query}")
        
        # Step 2: Execute query against DB
        result_rows = []
        try:
            # Enforce read-only check
            if not sql_query.lower().strip().startswith("select"):
                raise ValueError("Only read-only SELECT queries are permitted.")
                
            db_res = await db.execute(text(sql_query))
            rows = db_res.fetchall()
            keys = db_res.keys()
            for r in rows:
                result_rows.append(dict(zip(keys, r)))
        except Exception as db_err:
            logger.error(f"SQL execution failed: {db_err}")
            # Fallback direct explanation if query was not executable
            result_rows = [{"error": str(db_err)}]

        # Step 3: Parse results back to Gemini for formatting
        formatting_prompt = (
            f"You are the JanVaani AI Constituency Copilot. "
            f"The user asked: \"{query}\"\n\n"
            f"We ran the SQL database query: \"{sql_query}\"\n"
            f"The query returned the following results (JSON format):\n"
            f"{json.dumps(result_rows, default=str)}\n\n"
            f"Draft a comprehensive, clear and government-grade response in Markdown format. "
            f"Represent tabular data using clean Markdown tables. Point out key highlights or action recommendations."
        )
        
        final_response = model.generate_content(formatting_prompt)
        return {
            "role": "assistant",
            "content": final_response.text.strip()
        }
    except Exception as e:
        logger.error(f"Error in answer_copilot_query: {e}")
        return {"role": "assistant", "content": PREBUILT_RESPONSES["default"]}
