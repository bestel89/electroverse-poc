from datetime import datetime
import uuid
from typing import Optional

from src.models.todo import TodoBase

# Schema for incoming POST data (Data entering the API)
class TodoCreate(TodoBase):
    pass  # Inherits title, description, is_completed, and charge_point_id

# Schema for incoming PATCH data
class TodoUpdate(TodoBase):
    title: Optional[str] = None
    is_completed: Optional[bool] = None

# Schema for outgoing data serialization (Data leaving the API)
class TodoResponse(TodoBase):
    id: uuid.UUID
    created_at: datetime
    updated_at: datetime

    # Pydantic v2 configuration to ensure compatibility with ORM objects
    model_config = {"from_attributes": True}