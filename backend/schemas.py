from pydantic import BaseModel, EmailStr
from typing import Optional, List

class UserBase(BaseModel):
    email: EmailStr
    name: str

class UserCreate(UserBase):
    password: str

class UserResponse(UserBase):
    id: str
    role: str
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class CandidateDetailsBase(BaseModel):
    # 1. Basic Application Details
    post_applied_for: Optional[str] = None
    department: Optional[str] = None
    application_id: Optional[str] = None

    # 2. Personal Information
    full_name: Optional[str] = None
    parent_name: Optional[str] = None
    dob: Optional[str] = None
    gender: Optional[str] = None
    category: Optional[str] = None
    nationality: Optional[str] = None
    id_proof_type: Optional[str] = None
    id_proof_number: Optional[str] = None

    # 3. Contact Details
    mobile: Optional[str] = None
    email_id: Optional[str] = None
    correspondence_address: Optional[str] = None
    permanent_address: Optional[str] = None
    linkedin_portfolio: Optional[str] = None

    # 4. Educational Qualifications (JSON)
    education_json: Optional[str] = None

    # 5. Research Details
    research_specialization: Optional[str] = None
    phd_thesis_title: Optional[str] = None
    phd_completion_date: Optional[str] = None
    supervisor_details: Optional[str] = None

    # 6. Work Experience (JSON)
    experience_json: Optional[str] = None

    # 7. Publications & Research
    journal_papers_count: Optional[int] = 0
    q1_q2_papers_count: Optional[int] = 0
    scopus_id: Optional[str] = None
    conference_papers: Optional[str] = None
    books_chapters: Optional[str] = None

    # 8. Academic Contributions
    subjects_taught: Optional[str] = None
    workshops_fdp: Optional[str] = None
    projects_consultancy: Optional[str] = None
    patents: Optional[str] = None

    # 9. References (JSON)
    references_json: Optional[str] = None

    # Legacy fields
    phone: Optional[str] = None
    address: Optional[str] = None
    bio: Optional[str] = None
    degree: Optional[str] = None
    university: Optional[str] = None
    graduation_year: Optional[int] = None
    publications: Optional[str] = None

class CandidateDetailsCreate(CandidateDetailsBase):
    pass

class CandidateDetailsResponse(CandidateDetailsBase):
    id: int
    user_id: str
    class Config:
        from_attributes = True
