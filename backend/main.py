import uvicorn
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import datetime, timedelta

import models, schemas, auth, database
from database import engine

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Subscription Content Platform API")

# Configure CORS for Vite React default port
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/auth/register", response_model=schemas.UserResponse)
def register_user(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    hashed_password = auth.get_password_hash(user.password)
    new_user = models.User(
        email=user.email, 
        hashed_password=hashed_password,
        username=user.username,
        full_name=user.full_name
    )
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    return new_user

@app.post("/api/auth/login", response_model=schemas.Token)
def login_for_access_token(user: schemas.UserCreate, db: Session = Depends(database.get_db)):
    db_user = db.query(models.User).filter(models.User.email == user.email).first()
    if not db_user or not auth.verify_password(user.password, db_user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=auth.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": db_user.email}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/api/users/me", response_model=schemas.UserResponse)
def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user

# Dummy checkout endpoint
@app.post("/api/payments/create-checkout-session")
def create_checkout_session(current_user: models.User = Depends(auth.get_current_user)):
    # Simulates returning a checkout URL where the user would normally pay
    return {"url": f"/dummy-checkout?session_id=mock_session_123"}

# Dummy webhook / success endpoint to upgrade user
@app.post("/api/payments/dummy-success")
def dummy_payment_success(current_user: models.User = Depends(auth.get_current_user), db: Session = Depends(database.get_db)):
    current_user.is_premium = True
    current_user.subscription_end = datetime.utcnow() + timedelta(days=30)
    db.commit()
    return {"status": "success", "message": "User upgraded to premium!"}

@app.get("/api/content/premium")
def get_premium_content(current_user: models.User = Depends(auth.get_current_user)):
    if not current_user.is_premium:
        raise HTTPException(status_code=403, detail="Not subscribed. Premium access required.")
    
    return {
        "title": "Exclusive God-Level UI Secrets",
        "content": "Welcome to the premium sanctuary. Here is where we host the most exquisite, premium glassmorphism and Framer Motion tutorials...",
        "video_url": "https://www.w3schools.com/html/mov_bbb.mp4"
    }

@app.get("/api/content", response_model=list[schemas.ContentResponse])
def get_all_content(db: Session = Depends(database.get_db)):
    return db.query(models.Content).all()

if __name__ == "__main__":
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
