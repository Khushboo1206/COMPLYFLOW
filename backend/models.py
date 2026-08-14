from sqlalchemy import Column, Integer, String, Text, Date, Float
from database import Base


class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(Integer, primary_key=True, index=True)

    complaint_source = Column(String(100))
    customer_name = Column(String(150))

    product_name = Column(String(150))
    product_strength = Column(String(100))
    batch_number = Column(String(100))

    manufacturing_date = Column(Date)
    expiry_date = Column(Date)

    quantity_affected = Column(Float)

    complaint_type = Column(String(100))
    complaint_date = Column(Date)

    description = Column(Text)

    severity = Column(String(50))
    priority = Column(String(50))