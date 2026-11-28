from fastapi import APIRouter, Depends, status

from src.domain.entities.user import (
    UserEntity,
    UserLoginRequest,
    UserLoginResponse,
    UserRefreshTokenRequest,
    UserRegisterRequest,
)
from src.interface.handlers.dependencies import get_current_user_id, get_user_usecase
from src.interface.handlers.response import ApiResponse
from src.usecases.user_usecase import UserUsecase

router = APIRouter(prefix="/api/v1", tags=["User"])


@router.post(
    "/register",
    status_code=status.HTTP_201_CREATED,
    response_model=ApiResponse[UserEntity],
)
async def register_user(
    req: UserRegisterRequest,
    usecase: UserUsecase = Depends(get_user_usecase),
) -> ApiResponse[UserEntity]:
    user = await usecase.register_user(req)
    return ApiResponse(data=user)


@router.post("/login", response_model=ApiResponse[UserLoginResponse])
async def login_user(
    req: UserLoginRequest,
    usecase: UserUsecase = Depends(get_user_usecase),
) -> ApiResponse[UserLoginResponse]:
    result = await usecase.login_user(req)
    return ApiResponse(data=result)


@router.post("/refresh-token", response_model=ApiResponse[UserLoginResponse])
async def refresh_token(
    req: UserRefreshTokenRequest,
    usecase: UserUsecase = Depends(get_user_usecase),
) -> ApiResponse[UserLoginResponse]:
    result = await usecase.refresh_token(req)
    return ApiResponse(data=result)


@router.post("/logout", response_model=ApiResponse[dict])
async def logout_user(
    user_id: int = Depends(get_current_user_id),
    usecase: UserUsecase = Depends(get_user_usecase),
) -> ApiResponse[dict]:
    await usecase.logout_user(user_id)
    return ApiResponse(data={"message": "Logged out successfully"})


@router.get("/profile", response_model=ApiResponse[UserEntity])
async def get_profile(
    user_id: int = Depends(get_current_user_id),
    usecase: UserUsecase = Depends(get_user_usecase),
) -> ApiResponse[UserEntity]:
    user = await usecase.get_user_profile(user_id)
    return ApiResponse(data=user)
