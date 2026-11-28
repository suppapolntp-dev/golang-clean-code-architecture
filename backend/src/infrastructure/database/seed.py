from sqlalchemy import select

from src.infrastructure.database.connection import AsyncSessionLocal
from src.infrastructure.database.models import UserModel, UserPermissionModel
from src.infrastructure.security.bcrypt_hasher import BcryptPasswordHasher


async def seed_default_data() -> None:
    """Insert a default demo user if the database has no demo account yet."""
    demo_email = "demo@khaojai.ai"
    demo_password = "password123"

    async with AsyncSessionLocal() as session:
        stmt = select(UserModel).where(UserModel.email == demo_email)
        result = await session.execute(stmt)
        if result.scalar_one_or_none() is not None:
            return

        hasher = BcryptPasswordHasher()
        user = UserModel(
            email=demo_email,
            password=hasher.hash(demo_password),
            first_name="Demo",
            last_name="Khaojai",
        )
        session.add(user)
        await session.commit()
        await session.refresh(user)

        perm = UserPermissionModel(user_id=user.id, permission="admin")
        session.add(perm)
        await session.commit()
