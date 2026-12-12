from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import uuid

from . import models, schemas, auth, database

# Create tables
models.Base.metadata.create_all(bind=database.engine)

app = FastAPI(title="Candidate Hiring API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/auth/signup", response_model=schemas.UserResponse)
def signup(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(
        id=str(uuid.uuid4()),
        name=user.name,
        email=user.email,
        hashed_password=hashed_password
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/auth/login", response_model=schemas.Token)
def login(user_credentials: schemas.UserCreate, db: Session = Depends(database.get_db)):
    user = db.query(models.User).filter(models.User.email == user_credentials.email).first()
    if not user or not auth.verify_password(user_credentials.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token = auth.create_access_token(data={"sub": user.email})
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/me", response_model=schemas.UserResponse)
def get_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

@app.post("/api/candidate/details", response_model=schemas.CandidateDetailsResponse)
def update_details(
    details: schemas.CandidateDetailsCreate, 
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    db_details = db.query(models.CandidateDetails).filter(models.CandidateDetails.user_id == current_user.id).first()
    
    data = details.dict()
    if not db_details:
        # Generate a unique application ID for new applications
        data['application_id'] = f"APP-{uuid.uuid4().hex[:8].upper()}"
        db_details = models.CandidateDetails(**data, user_id=current_user.id)
        db.add(db_details)
    else:
        for key, value in data.items():
            if value is not None:
                setattr(db_details, key, value)
    
    db.commit()
    db.refresh(db_details)
    return db_details

@app.get("/api/candidate/details", response_model=schemas.CandidateDetailsResponse)
def get_details(
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    db_details = db.query(models.CandidateDetails).filter(models.CandidateDetails.user_id == current_user.id).first()
    if not db_details:
        raise HTTPException(status_code=404, detail="Details not found")
    return db_details

@app.get("/api/admin/users", response_model=List[schemas.UserResponse])
def get_all_users(current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    return db.query(models.User).all()

@app.get("/api/admin/candidate-details/{user_id}", response_model=schemas.CandidateDetailsResponse)
def get_candidate_details_admin(
    user_id: str,
    current_user: models.User = Depends(auth.get_current_user),
    db: Session = Depends(database.get_db)
):
    if current_user.role != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")
    
    db_details = db.query(models.CandidateDetails).filter(models.CandidateDetails.user_id == user_id).first()
    if not db_details:
        raise HTTPException(status_code=404, detail="Details not found")
    return db_details
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
