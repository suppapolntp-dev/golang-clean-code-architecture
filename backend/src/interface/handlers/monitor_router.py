import time
from fastapi import APIRouter, Depends
from sqlalchemy import text
from sqlalchemy.ext.asyncio import AsyncSession

from src.config.settings import get_settings
from src.domain.entities.monitor import MonitorEntity
from src.interface.handlers.dependencies import get_db_session
from src.interface.handlers.response import ApiResponse

router = APIRouter(prefix="/api/v1", tags=["Monitor"])


@router.get("/", response_model=ApiResponse[MonitorEntity])
async def health_check(
    session: AsyncSession = Depends(get_db_session),
) -> ApiResponse[MonitorEntity]:
    settings = get_settings()
    start = time.perf_counter()
    try:
        await session.execute(text("SELECT 1"))
        latency_ms = round((time.perf_counter() - start) * 1000, 2)
        db_status, app_status = "connected", "healthy"
    except Exception:
        latency_ms = None
        db_status, app_status = "disconnected", "degraded"

    return ApiResponse(
        data=MonitorEntity(
            name=settings.APP_NAME,
            version=settings.APP_VERSION,
            status=app_status,
            database=db_status,
            db_latency_ms=latency_ms,
        )
    )
