from fastapi import APIRouter

from src.config.settings import get_settings
from src.domain.entities.monitor import MonitorEntity
from src.interface.handlers.response import ApiResponse

router = APIRouter(prefix="/api/v1", tags=["Monitor"])


@router.get("/", response_model=ApiResponse[MonitorEntity])
async def health_check() -> ApiResponse[MonitorEntity]:
    settings = get_settings()
    return ApiResponse(
        data=MonitorEntity(
            name=settings.APP_NAME,
            version=settings.APP_VERSION,
            status="healthy",
        )
    )
