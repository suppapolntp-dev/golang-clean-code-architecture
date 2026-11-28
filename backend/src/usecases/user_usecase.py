from src.domain.entities.user import (
    UserEntity,
    UserLoginRequest,
    UserLoginResponse,
    UserRefreshTokenRequest,
    UserRegisterRequest,
)
from src.domain.repositories.user_repository import IUserRepository
from src.usecases.security import IPasswordHasher, ITokenProvider


class DomainError(Exception):
    def __init__(self, code: str, message: str, status_code: int = 400):
        self.code = code
        self.message = message
        self.status_code = status_code
        super().__init__(message)


class UserUsecase:
    """Application Business Rules for User authentication and profile."""

    def __init__(
        self,
        user_repo: IUserRepository,
        password_hasher: IPasswordHasher,
        token_provider: ITokenProvider,
    ):
        self._user_repo = user_repo
        self._password_hasher = password_hasher
        self._token_provider = token_provider

    async def register_user(self, req: UserRegisterRequest) -> UserEntity:
        existing = await self._user_repo.get_user_by_email(req.email)
        if existing is not None:
            raise DomainError("users-001", "Email has already been registered", 409)

        hashed = self._password_hasher.hash(req.password)
        return await self._user_repo.create_user(
            email=req.email,
            hashed_password=hashed,
            first_name=req.first_name,
            last_name=req.last_name,
        )

    async def login_user(self, req: UserLoginRequest) -> UserLoginResponse:
        result = await self._user_repo.get_user_by_email(req.email)
        if result is None:
            raise DomainError("users-002", "Invalid email or password", 401)

        user, hashed_password = result
        if not self._password_hasher.verify(req.password, hashed_password):
            raise DomainError("users-002", "Invalid email or password", 401)

        assert user.id is not None
        access_token = self._token_provider.create_access_token(user.id, user.email)
        refresh_token = self._token_provider.create_refresh_token(user.id, user.email)

        token_entity = await self._user_repo.upsert_token(
            user_id=user.id,
            access_token=access_token,
            refresh_token=refresh_token,
        )
        return UserLoginResponse(user=user, token=token_entity)

    async def refresh_token(self, req: UserRefreshTokenRequest) -> UserLoginResponse:
        try:
            payload = self._token_provider.decode_token(req.refresh_token)
        except Exception:
            raise DomainError("users-003", "Invalid or expired refresh token", 401)

        if payload.get("type") != "refresh":
            raise DomainError("users-003", "Invalid token type", 401)

        user_id = int(payload["sub"])
        stored_token = await self._user_repo.find_token_by_user_id(user_id)
        if stored_token is None or stored_token.refresh_token != req.refresh_token:
            raise DomainError("users-003", "Refresh token revoked or not found", 401)

        user = await self._user_repo.get_user_by_id(user_id)
        if user is None:
            raise DomainError("users-003", "User not found", 404)

        new_access = self._token_provider.create_access_token(user_id, user.email)
        new_refresh = self._token_provider.create_refresh_token(user_id, user.email)
        token_entity = await self._user_repo.upsert_token(
            user_id=user_id,
            access_token=new_access,
            refresh_token=new_refresh,
        )
        return UserLoginResponse(user=user, token=token_entity)

    async def logout_user(self, user_id: int) -> None:
        await self._user_repo.delete_token_by_user_id(user_id)

    async def get_user_profile(self, user_id: int) -> UserEntity:
        user = await self._user_repo.get_user_by_id(user_id)
        if user is None:
            raise DomainError("users-005", "User not found", 404)
        return user
