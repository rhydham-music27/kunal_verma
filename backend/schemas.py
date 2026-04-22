from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class UserBase(BaseModel):
    email: EmailStr

class UserCreate(UserBase):
    password: str
    username: Optional[str] = None
    full_name: Optional[str] = None

class UserResponse(UserBase):
    id: int
    username: Optional[str] = None
    full_name: Optional[str] = None
    is_active: bool
    is_premium: bool
    subscription_end: Optional[datetime] = None

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    email: Optional[str] = None

class CheckoutSession(BaseModel):
    url: str

class ContentResponse(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    thumbnail_url: str
    video_url: Optional[str] = None
    category: str
    is_premium: bool
    views: str
    created_at: datetime

    class Config:
        from_attributes = True
