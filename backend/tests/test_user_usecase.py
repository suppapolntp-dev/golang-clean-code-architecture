import pytest
from typing import Dict, Optional, Tuple

from src.domain.entities.user import (
    UserEntity,
    UserLoginRequest,
    UserPermissionEntity,
    UserRefreshTokenRequest,
    UserRegisterRequest,
    UserTokenEntity,
)
from src.domain.repositories.user_repository import IUserRepository
from src.usecases.security import IPasswordHasher, ITokenProvider
from src.usecases.user_usecase import DomainError, UserUsecase


class InMemoryUserRepository(IUserRepository):
    def __init__(self):
        self._users: Dict[int, Tuple[UserEntity, str]] = {}
        self._tokens: Dict[int, UserTokenEntity] = {}
        self._next_id = 1

    async def get_user_by_email(self, email: str) -> Optional[Tuple[UserEntity, str]]:
        for user, pwd in self._users.values():
            if user.email == email:
                return user, pwd
        return None

    async def get_user_by_id(self, user_id: int) -> Optional[UserEntity]:
        item = self._users.get(user_id)
        return item[0] if item else None

    async def create_user(
        self, email: str, hashed_password: str, first_name: str, last_name: str
    ) -> UserEntity:
        user = UserEntity(
            id=self._next_id, email=email, first_name=first_name, last_name=last_name
        )
        self._users[self._next_id] = (user, hashed_password)
        self._next_id += 1
        return user

    async def upsert_token(
        self, user_id: int, access_token: str, refresh_token: str
    ) -> UserTokenEntity:
        token = UserTokenEntity(
            id=user_id,
            user_id=user_id,
            access_token=access_token,
            refresh_token=refresh_token,
        )
        self._tokens[user_id] = token
        return token

    async def find_token_by_user_id(self, user_id: int) -> Optional[UserTokenEntity]:
        return self._tokens.get(user_id)

    async def find_token_by_user_and_access(
        self, user_id: int, access_token: str
    ) -> Optional[UserTokenEntity]:
        token = self._tokens.get(user_id)
        if token and token.access_token == access_token:
            return token
        return None

    async def delete_token_by_user_id(self, user_id: int) -> None:
        self._tokens.pop(user_id, None)

    async def get_user_permission_by_user_id(
        self, user_id: int
    ) -> Optional[UserPermissionEntity]:
        return UserPermissionEntity(id=1, user_id=user_id, permission="user")


class FakeHasher(IPasswordHasher):
    def hash(self, plain_password: str) -> str:
        return f"hashed:{plain_password}"

    def verify(self, plain_password: str, hashed_password: str) -> bool:
        return hashed_password == f"hashed:{plain_password}"


class FakeTokenProvider(ITokenProvider):
    def create_access_token(self, user_id: int, email: str) -> str:
        return f"access:{user_id}:{email}"

    def create_refresh_token(self, user_id: int, email: str) -> str:
        return f"refresh:{user_id}:{email}"

    def decode_token(self, token: str):
        parts = token.split(":")
        return {"type": parts[0], "sub": parts[1], "email": parts[2]}


@pytest.mark.asyncio
async def test_register_login_refresh_logout_flow():
    usecase = UserUsecase(InMemoryUserRepository(), FakeHasher(), FakeTokenProvider())

    user = await usecase.register_user(
        UserRegisterRequest(
            email="guy@khaojai.ai",
            password="secret123",
            first_name="Suppapol",
            last_name="N.",
        )
    )
    assert user.id == 1
    assert user.email == "guy@khaojai.ai"

    with pytest.raises(DomainError) as exc:
        await usecase.register_user(
            UserRegisterRequest(
                email="guy@khaojai.ai",
                password="secret123",
                first_name="Suppapol",
                last_name="N.",
            )
        )
    assert exc.value.status_code == 409

    login_res = await usecase.login_user(
        UserLoginRequest(email="guy@khaojai.ai", password="secret123")
    )
    assert login_res.token.access_token == "access:1:guy@khaojai.ai"

    refreshed = await usecase.refresh_token(
        UserRefreshTokenRequest(refresh_token=login_res.token.refresh_token)
    )
    assert refreshed.token.access_token == "access:1:guy@khaojai.ai"

    profile = await usecase.get_user_profile(1)
    assert profile.first_name == "Suppapol"

    await usecase.logout_user(1)
    with pytest.raises(DomainError) as exc_refresh:
        await usecase.refresh_token(
            UserRefreshTokenRequest(refresh_token=refreshed.token.refresh_token)
        )
    assert exc_refresh.value.status_code == 401
