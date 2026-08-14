from fastapi import (
    FastAPI,
    Depends,
    HTTPException,
    UploadFile,
    File
)

from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel

from database import engine, Base, get_db
import models
from schemas import ComplaintCreate, ComplaintResponse
from complaint_agent import complaint_agent
from document_parser import extract_text_from_file


Base.metadata.create_all(bind=engine)


app = FastAPI(title="ComplyFlow API")


app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# =========================
# TEXT EXTRACTION REQUEST
# =========================

class ComplaintText(BaseModel):
    text: str


# =========================
# BASIC ROUTES
# =========================

@app.get("/")
def home():
    return {
        "message": "ComplyFlow backend is running"
    }


@app.get("/health")
def health():
    return {
        "status": "healthy"
    }


# =========================
# AI TEXT EXTRACTION
# =========================

@app.post("/complaints/extract")
def extract_complaint(data: ComplaintText):

    result = complaint_agent.invoke({
        "complaint_text": data.text,
        "extracted_data": {},
        "assessment": {}
    })

    return {
        "data": result["extracted_data"],
        "assessment": result["assessment"]
    }


# =========================
# AI DOCUMENT UPLOAD
# =========================

@app.post("/complaints/upload")
async def upload_complaint(
    file: UploadFile = File(...)
):

    try:

        # Check file type
        allowed_types = [
            ".pdf",
            ".txt"
        ]

        filename = file.filename.lower()

        if not any(
            filename.endswith(file_type)
            for file_type in allowed_types
        ):
            raise HTTPException(
                status_code=400,
                detail="Only PDF and TXT files are supported."
            )

        # Extract text
        text = extract_text_from_file(file)

        if not text.strip():
            raise HTTPException(
                status_code=400,
                detail="Could not extract text from the document."
            )

        # Send text to LangGraph
        result = complaint_agent.invoke({
            "complaint_text": text,
            "extracted_data": {},
            "assessment": {}
        })

        return {
    "filename": file.filename,
    "extracted_text": text,
    "data": result["extracted_data"],
    "assessment": result["assessment"]
}

    except HTTPException:
        raise

    except Exception as error:

        raise HTTPException(
            status_code=500,
            detail=str(error)
        )


# =========================
# CREATE COMPLAINT
# =========================

@app.post(
    "/complaints",
    response_model=ComplaintResponse
)
def create_complaint(
    complaint: ComplaintCreate,
    db: Session = Depends(get_db)
):

    new_complaint = models.Complaint(
        **complaint.model_dump()
    )

    db.add(new_complaint)
    db.commit()
    db.refresh(new_complaint)

    return new_complaint


# =========================
# GET ALL COMPLAINTS
# =========================

@app.get(
    "/complaints",
    response_model=list[ComplaintResponse]
)
def get_complaints(
    db: Session = Depends(get_db)
):

    return db.query(
        models.Complaint
    ).all()


# =========================
# GET COMPLAINT BY ID
# =========================

@app.get(
    "/complaints/{complaint_id}",
    response_model=ComplaintResponse
)
def get_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):

    complaint = db.query(
        models.Complaint
    ).filter(
        models.Complaint.id == complaint_id
    ).first()

    if not complaint:

        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    return complaint


# =========================
# UPDATE COMPLAINT
# =========================

@app.put(
    "/complaints/{complaint_id}",
    response_model=ComplaintResponse
)
def update_complaint(
    complaint_id: int,
    complaint_data: ComplaintCreate,
    db: Session = Depends(get_db)
):

    complaint = db.query(
        models.Complaint
    ).filter(
        models.Complaint.id == complaint_id
    ).first()

    if not complaint:

        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    data = complaint_data.model_dump(
        exclude_unset=True
    )

    for field, value in data.items():

        setattr(
            complaint,
            field,
            value
        )

    db.commit()
    db.refresh(complaint)

    return complaint


# =========================
# DELETE COMPLAINT
# =========================

@app.delete(
    "/complaints/{complaint_id}"
)
def delete_complaint(
    complaint_id: int,
    db: Session = Depends(get_db)
):

    complaint = db.query(
        models.Complaint
    ).filter(
        models.Complaint.id == complaint_id
    ).first()

    if not complaint:

        raise HTTPException(
            status_code=404,
            detail="Complaint not found"
        )

    db.delete(complaint)
    db.commit()

    return {
        "message": "Complaint deleted successfully"
    }