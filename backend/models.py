from sqlalchemy import Column, Integer, String, ForeignKey, Text, DateTime
from sqlalchemy.orm import relationship
from .database import Base
import datetime

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, index=True)
    name = Column(String)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    role = Column(String, default="candidate")
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    details = relationship("CandidateDetails", back_populates="user", uselist=False)

class CandidateDetails(Base):
    __tablename__ = "candidate_details"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"))
    
    # 1. Basic Application Details
    post_applied_for = Column(String)
    department = Column(String)
    application_id = Column(String, unique=True)

    # 2. Personal Information
    full_name = Column(String)
    parent_name = Column(String)
    dob = Column(String)
    gender = Column(String)
    category = Column(String)
    nationality = Column(String)
    id_proof_type = Column(String)
    id_proof_number = Column(String)

    # 3. Contact Details
    mobile = Column(String)
    email_id = Column(String)
    correspondence_address = Column(Text)
    permanent_address = Column(Text)
    linkedin_portfolio = Column(String)

    # 4. Educational Qualifications (Stored as JSON)
    education_json = Column(Text)

    # 5. Research Details
    research_specialization = Column(String)
    phd_thesis_title = Column(Text)
    phd_completion_date = Column(String)
    supervisor_details = Column(Text)

    # 6. Work Experience (Stored as JSON)
    experience_json = Column(Text)

    # 7. Publications & Research
    journal_papers_count = Column(Integer, default=0)
    q1_q2_papers_count = Column(Integer, default=0)
    scopus_id = Column(String)
    conference_papers = Column(Text)
    books_chapters = Column(Text)

    # 8. Academic Contributions
    subjects_taught = Column(Text)
    workshops_fdp = Column(Text)
    projects_consultancy = Column(Text)
    patents = Column(Text)

    # 9. References (Stored as JSON)
    references_json = Column(Text)

    # Legacy fields (keeping for compatibility if needed)
    phone = Column(String)
    address = Column(Text)
    bio = Column(Text)
    degree = Column(String)
    university = Column(String)
    graduation_year = Column(Integer)
    publications = Column(Text)

    user = relationship("User", back_populates="details")
