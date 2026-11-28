from pydantic import BaseModel


class MonitorEntity(BaseModel):
    name: str
    version: str
    status: str = "healthy"
