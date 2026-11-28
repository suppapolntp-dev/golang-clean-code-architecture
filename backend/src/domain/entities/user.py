from datetime import datetime
from typing import Optional
from pydantic import BaseModel, EmailStr, Field


class UserEntity(BaseModel):
    id: Optional[int] = None
    email: EmailStr
    first_name: str
    last_name: str
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None


class UserTokenEntity(BaseModel):
    id: Optional[int] = None
    user_id: int
    access_token: str
    refresh_token: str
    updated_at: Optional[datetime] = None


class UserPermissionEntity(BaseModel):
    id: Optional[int] = None
    user_id: int
    permission: str = "user"
    updated_at: Optional[datetime] = None


class UserRegisterRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=6, max_length=128)
    first_name: str = Field(min_length=1, max_length=100)
    last_name: str = Field(min_length=1, max_length=100)


class UserLoginRequest(BaseModel):
    email: EmailStr
    password: str


class UserRefreshTokenRequest(BaseModel):
    refresh_token: str


class UserLoginResponse(BaseModel):
    user: UserEntity
    token: UserTokenEntity
