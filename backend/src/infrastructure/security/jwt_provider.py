from datetime import datetime, timedelta, timezone
from typing import Any, Dict
import jwt

from src.config.settings import Settings
from src.usecases.security import ITokenProvider


class JWTTokenProvider(ITokenProvider):
    def __init__(self, settings: Settings):
        self._secret = settings.JWT_SECRET_KEY
        self._algorithm = settings.JWT_ALGORITHM
        self._access_minutes = settings.JWT_ACCESS_EXPIRE_MINUTES
        self._refresh_days = settings.JWT_REFRESH_EXPIRE_DAYS

    def create_access_token(self, user_id: int, email: str) -> str:
        now = datetime.now(timezone.utc)
        payload = {
            "sub": str(user_id),
            "email": email,
            "type": "access",
            "iat": now,
            "exp": now + timedelta(minutes=self._access_minutes),
        }
        return jwt.encode(payload, self._secret, algorithm=self._algorithm)

    def create_refresh_token(self, user_id: int, email: str) -> str:
        now = datetime.now(timezone.utc)
        payload = {
            "sub": str(user_id),
            "email": email,
            "type": "refresh",
            "iat": now,
            "exp": now + timedelta(days=self._refresh_days),
        }
        return jwt.encode(payload, self._secret, algorithm=self._algorithm)

    def decode_token(self, token: str) -> Dict[str, Any]:
        return jwt.decode(token, self._secret, algorithms=[self._algorithm])
