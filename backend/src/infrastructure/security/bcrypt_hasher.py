import bcrypt

from src.usecases.security import IPasswordHasher


class BcryptPasswordHasher(IPasswordHasher):
    def hash(self, plain_password: str) -> str:
        salt = bcrypt.gensalt(rounds=10)
        return bcrypt.hashpw(plain_password.encode("utf-8"), salt).decode("utf-8")

    def verify(self, plain_password: str, hashed_password: str) -> bool:
        return bcrypt.checkpw(
            plain_password.encode("utf-8"), hashed_password.encode("utf-8")
        )
