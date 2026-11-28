from typing import AsyncGenerator
from fastapi import Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy.ext.asyncio import AsyncSession

from src.config.settings import get_settings
from src.infrastructure.database.connection import AsyncSessionLocal
from src.infrastructure.security.bcrypt_hasher import BcryptPasswordHasher
from src.infrastructure.security.jwt_provider import JWTTokenProvider
from src.interface.repositories.postgres_user_repository import PostgresUserRepository
from src.usecases.user_usecase import UserUsecase

bearer_scheme = HTTPBearer(auto_error=False)


async def get_db_session() -> AsyncGenerator[AsyncSession, None]:
    async with AsyncSessionLocal() as session:
        yield session


def get_token_provider() -> JWTTokenProvider:
    return JWTTokenProvider(get_settings())


def get_user_usecase(
    session: AsyncSession = Depends(get_db_session),
) -> UserUsecase:
    repo = PostgresUserRepository(session)
    hasher = BcryptPasswordHasher()
    token_provider = get_token_provider()
    return UserUsecase(repo, hasher, token_provider)


async def get_current_user_id(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    session: AsyncSession = Depends(get_db_session),
    token_provider: JWTTokenProvider = Depends(get_token_provider),
) -> int:
    if credentials is None or not credentials.credentials:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"code": "auth-001", "message": "Missing authorization token"},
        )

    token = credentials.credentials
    try:
        payload = token_provider.decode_token(token)
    except Exception:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"code": "auth-002", "message": "Invalid or expired token"},
        )

    if payload.get("type") != "access":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"code": "auth-003", "message": "Invalid token type"},
        )

    user_id = int(payload["sub"])
    repo = PostgresUserRepository(session)
    stored = await repo.find_token_by_user_and_access(user_id, token)
    if stored is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail={"code": "auth-004", "message": "Token has been revoked"},
        )

    return user_id
