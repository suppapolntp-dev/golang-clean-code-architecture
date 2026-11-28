from typing import Optional, Tuple
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from src.domain.entities.user import (
    UserEntity,
    UserPermissionEntity,
    UserTokenEntity,
)
from src.domain.repositories.user_repository import IUserRepository
from src.infrastructure.database.models import (
    UserModel,
    UserPermissionModel,
    UserTokenModel,
)


class PostgresUserRepository(IUserRepository):
    """SQLAlchemy Async implementation of IUserRepository."""

    def __init__(self, session: AsyncSession):
        self._session = session

    @staticmethod
    def _to_user_entity(model: UserModel) -> UserEntity:
        return UserEntity(
            id=model.id,
            email=model.email,
            first_name=model.first_name,
            last_name=model.last_name,
            created_at=model.created_at,
            updated_at=model.updated_at,
        )

    @staticmethod
    def _to_token_entity(model: UserTokenModel) -> UserTokenEntity:
        return UserTokenEntity(
            id=model.id,
            user_id=model.user_id,
            access_token=model.access,
            refresh_token=model.refresh,
            updated_at=model.updated_at,
        )

    async def get_user_by_email(self, email: str) -> Optional[Tuple[UserEntity, str]]:
        stmt = select(UserModel).where(UserModel.email == email)
        result = await self._session.execute(stmt)
        model = result.scalar_one_or_none()
        if model is None:
            return None
        return self._to_user_entity(model), model.password

    async def get_user_by_id(self, user_id: int) -> Optional[UserEntity]:
        stmt = select(UserModel).where(UserModel.id == user_id)
        result = await self._session.execute(stmt)
        model = result.scalar_one_or_none()
        return self._to_user_entity(model) if model else None

    async def create_user(
        self, email: str, hashed_password: str, first_name: str, last_name: str
    ) -> UserEntity:
        model = UserModel(
            email=email,
            password=hashed_password,
            first_name=first_name,
            last_name=last_name,
        )
        self._session.add(model)
        await self._session.commit()
        await self._session.refresh(model)

        perm = UserPermissionModel(user_id=model.id, permission="user")
        self._session.add(perm)
        await self._session.commit()

        return self._to_user_entity(model)

    async def upsert_token(
        self, user_id: int, access_token: str, refresh_token: str
    ) -> UserTokenEntity:
        stmt = select(UserTokenModel).where(UserTokenModel.user_id == user_id)
        result = await self._session.execute(stmt)
        model = result.scalar_one_or_none()

        if model is None:
            model = UserTokenModel(
                user_id=user_id, access=access_token, refresh=refresh_token
            )
            self._session.add(model)
        else:
            model.access = access_token
            model.refresh = refresh_token

        await self._session.commit()
        await self._session.refresh(model)
        return self._to_token_entity(model)

    async def find_token_by_user_id(self, user_id: int) -> Optional[UserTokenEntity]:
        stmt = select(UserTokenModel).where(UserTokenModel.user_id == user_id)
        result = await self._session.execute(stmt)
        model = result.scalar_one_or_none()
        return self._to_token_entity(model) if model else None

    async def find_token_by_user_and_access(
        self, user_id: int, access_token: str
    ) -> Optional[UserTokenEntity]:
        stmt = select(UserTokenModel).where(
            UserTokenModel.user_id == user_id,
            UserTokenModel.access == access_token,
        )
        result = await self._session.execute(stmt)
        model = result.scalar_one_or_none()
        return self._to_token_entity(model) if model else None

    async def delete_token_by_user_id(self, user_id: int) -> None:
        stmt = delete(UserTokenModel).where(UserTokenModel.user_id == user_id)
        await self._session.execute(stmt)
        await self._session.commit()

    async def get_user_permission_by_user_id(
        self, user_id: int
    ) -> Optional[UserPermissionEntity]:
        stmt = select(UserPermissionModel).where(UserPermissionModel.user_id == user_id)
        result = await self._session.execute(stmt)
        model = result.scalar_one_or_none()
        if model is None:
            return None
        return UserPermissionEntity(
            id=model.id,
            user_id=model.user_id,
            permission=model.permission,
            updated_at=model.updated_at,
        )
