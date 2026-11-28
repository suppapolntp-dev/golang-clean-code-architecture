from abc import ABC, abstractmethod
from typing import Any, Dict


class IPasswordHasher(ABC):
    @abstractmethod
    def hash(self, plain_password: str) -> str:
        ...

    @abstractmethod
    def verify(self, plain_password: str, hashed_password: str) -> bool:
        ...


class ITokenProvider(ABC):
    @abstractmethod
    def create_access_token(self, user_id: int, email: str) -> str:
        ...

    @abstractmethod
    def create_refresh_token(self, user_id: int, email: str) -> str:
        ...

    @abstractmethod
    def decode_token(self, token: str) -> Dict[str, Any]:
        ...
