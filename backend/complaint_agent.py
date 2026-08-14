import os
import json

from dotenv import load_dotenv
from groq import Groq
from langgraph.graph import StateGraph, END
from typing import TypedDict


load_dotenv()

client = Groq(
    api_key=os.getenv("GROQ_API_KEY")
)


class ComplaintState(TypedDict):
    complaint_text: str
    extracted_data: dict
    assessment: dict


# ==========================================
# NODE 1 — COMPLAINT EXTRACTION
# ==========================================

def extract_complaint(state: ComplaintState):

    prompt = f"""
You are an AI assistant for a pharmaceutical
Customer Complaint Management System.

Extract information from the complaint.

Return ONLY valid JSON.

The JSON MUST contain EXACTLY these fields:

complaint_source
customer_name
product_name
product_strength
batch_number
manufacturing_date
expiry_date
quantity_affected
complaint_type
complaint_date
description
severity
priority

Rules:

- Use null if information is not available.
- Do not invent information.
- Dates must use YYYY-MM-DD.
- quantity_affected must be a number or null.
- severity must be Low, Medium, High, or Critical.
- priority must be Low, Medium, High, or Urgent.
- customer_name must contain the customer/company/person
  who submitted the complaint.
- Return ONLY JSON.

Complaint:

{state["complaint_text"]}
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0,
        response_format={
            "type": "json_object"
        }
    )

    data = json.loads(
        response.choices[0].message.content
    )

    required_fields = [
        "complaint_source",
        "customer_name",
        "product_name",
        "product_strength",
        "batch_number",
        "manufacturing_date",
        "expiry_date",
        "quantity_affected",
        "complaint_type",
        "complaint_date",
        "description",
        "severity",
        "priority"
    ]

    for field in required_fields:
        if field not in data:
            data[field] = None

    return {
        "extracted_data": data
    }


# ==========================================
# NODE 2 — COMPLETENESS + RISK ASSESSMENT
# ==========================================

def assess_complaint(state: ComplaintState):

    complaint = state["extracted_data"]

    prompt = f"""
You are a pharmaceutical Quality Management
System AI assessment assistant.

Analyze the extracted customer complaint.

Check whether the complaint contains the important
information required for initial complaint assessment.

Extracted complaint:

{json.dumps(complaint, indent=2)}

Return ONLY valid JSON with EXACTLY these fields:

completeness_score
missing_information
risk_level
risk_reason
recommended_action

Rules:

completeness_score:
- Give a number from 0 to 100.
- Higher means more required information is available.

missing_information:
- Return an array of missing important fields.
- Return [] if nothing important is missing.

risk_level:
- Must be one of:
  Low
  Medium
  High
  Critical

risk_reason:
- Briefly explain why the complaint has this risk level.

recommended_action:
- Give a short recommended next step for the
  Quality team.

Do not invent facts.
Return ONLY JSON.
"""

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ],
        temperature=0,
        response_format={
            "type": "json_object"
        }
    )

    assessment = json.loads(
        response.choices[0].message.content
    )

    return {
        "assessment": assessment
    }


# ==========================================
# LANGGRAPH WORKFLOW
# ==========================================

graph = StateGraph(ComplaintState)

graph.add_node(
    "extract_complaint",
    extract_complaint
)

graph.add_node(
    "assess_complaint",
    assess_complaint
)

graph.set_entry_point(
    "extract_complaint"
)

graph.add_edge(
    "extract_complaint",
    "assess_complaint"
)

graph.add_edge(
    "assess_complaint",
    END
)

complaint_agent = graph.compile()