from datetime import datetime, timezone
import uuid
from typing import Optional

from sqlmodel import Field, SQLModel


class TodoBase(SQLModel):
    title: str = Field(index=True)
    description: Optional[str] = Field(default=None)
    is_completed: bool = Field(default=False)
    charge_point_id: Optional[str] = Field(default=None, index=True)


class Todo(TodoBase, table=True):
    __tablename__ = "todos"

    id: uuid.UUID = Field(
        default_factory=uuid.uuid4, primary_key=True, index=True, nullable=False
    )
    created_at: datetime = Field(
        default_factory=lambda: datetime.utcnow(), nullable=False
    )
    updated_at: datetime = Field(
        default_factory=lambda: datetime.utcnow(), nullable=False
    )
