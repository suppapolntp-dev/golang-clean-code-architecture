from abc import ABC, abstractmethod
from typing import Optional, Tuple

from src.domain.entities.user import (
    UserEntity,
    UserPermissionEntity,
    UserTokenEntity,
)


class IUserRepository(ABC):
    """Port (Interface) for User persistence — pure domain contract."""

    @abstractmethod
    async def get_user_by_email(self, email: str) -> Optional[Tuple[UserEntity, str]]:
        """Return (UserEntity, hashed_password) or None."""
        ...

    @abstractmethod
    async def get_user_by_id(self, user_id: int) -> Optional[UserEntity]:
        ...

    @abstractmethod
    async def create_user(
        self, email: str, hashed_password: str, first_name: str, last_name: str
    ) -> UserEntity:
        ...

    @abstractmethod
    async def upsert_token(
        self, user_id: int, access_token: str, refresh_token: str
    ) -> UserTokenEntity:
        ...

    @abstractmethod
    async def find_token_by_user_id(self, user_id: int) -> Optional[UserTokenEntity]:
        ...

    @abstractmethod
    async def find_token_by_user_and_access(
        self, user_id: int, access_token: str
    ) -> Optional[UserTokenEntity]:
        ...

    @abstractmethod
    async def delete_token_by_user_id(self, user_id: int) -> None:
        ...

    @abstractmethod
    async def get_user_permission_by_user_id(
        self, user_id: int
    ) -> Optional[UserPermissionEntity]:
        ...
