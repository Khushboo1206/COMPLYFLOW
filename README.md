# ComplyFlow

### AI-Powered Pharmaceutical Customer Complaint Management System

ComplyFlow is an AI-powered customer complaint management system designed for pharmaceutical manufacturing environments.

It helps Quality Assurance teams capture, extract, assess, and manage customer complaints using AI, reducing manual data entry and supporting faster initial complaint triage.

---

## 🚀 Features

### 🤖 AI Complaint Extraction

ComplyFlow uses **Llama 3.3 70B through Groq** with **LangGraph** to extract structured information from customer complaints.

The AI can identify:

- Customer name
- Complaint source
- Product name
- Product strength/grade
- Batch/Lot number
- Manufacturing date
- Expiry date
- Quantity affected
- Complaint type
- Complaint date
- Complaint description
- Initial severity
- Priority

---

### 📄 AI Document Intake

Users can provide complaints through:

- PDF documents
- TXT files
- Pasted complaint text
- Customer emails/text

The system extracts the complaint content and sends it to the AI extraction workflow.

---

### ⚡ Automatic Form Population

After AI extraction, the structured information is automatically populated into the complaint form.

This reduces repetitive manual data entry for Quality Assurance teams.

---

### 🧠 Complaint Completeness Checker

ComplyFlow analyzes the extracted complaint and identifies:

- Completeness score
- Missing information
- Important fields that require verification

This helps QA teams identify incomplete complaints before further processing.

---

### ⚠️ AI Risk Classification

The system performs an initial AI-based assessment of the complaint and provides:

- Risk level
- Risk reasoning
- Recommended next action

Risk levels include:

- Low
- Medium
- High
- Critical

> AI-generated assessments are intended to support initial triage and should be verified by qualified personnel.

---

### 🗄️ Complaint Management

ComplyFlow provides REST APIs for managing complaints:

- Create complaint
- View all complaints
- View complaint by ID
- Update complaint
- Delete complaint

Complaint records are stored in PostgreSQL.

---

## 🏗️ System Architecture

```text
                         COMPLYFLOW
                             │
                             ▼
                    ┌─────────────────┐
                    │   React + Redux │
                    │    Frontend     │
                    └────────┬────────┘
                             │
                             │ REST API
                             ▼
                    ┌─────────────────┐
                    │     FastAPI     │
                    │     Backend     │
                    └────────┬────────┘
                             │
               ┌─────────────┴─────────────┐
               │                           │
               ▼                           ▼
       ┌────────────────┐          ┌────────────────┐
       │   LangGraph    │          │   PostgreSQL   │
       │   AI Workflow  │          │    Database    │
       └───────┬────────┘          └────────────────┘
               │
               ▼
       ┌────────────────┐
       │  Groq API       │
       │  Llama 3.3 70B │
       └────────────────┘
