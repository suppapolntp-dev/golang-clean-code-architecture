from pydantic import BaseModel


class MonitorEntity(BaseModel):
    name: str
    version: str
    status: str = "healthy"
    database: str = "connected"
    db_latency_ms: float | None = None
