import uuid
from fastapi import APIRouter, Depends, HTTPException, status
from sqlmodel import select
from sqlmodel.ext.asyncio.session import AsyncSession

from src.core.database import get_session
from src.models.todo import Todo
from src.schemas.todo import TodoCreate, TodoResponse, TodoUpdate

router = APIRouter(prefix="/todos", tags=["Todos"])


@router.post("", response_model=TodoResponse, status_code=status.HTTP_201_CREATED)
async def create_todo(
    payload: TodoCreate, session: AsyncSession = Depends(get_session)
) -> Todo:
    # Convert Pydantic validation schema into an ORM Table Instance
    db_todo = Todo.model_validate(payload)

    session.add(db_todo)
    await session.commit()
    await session.refresh(db_todo)  # Fetches the auto-generated id and timestamps
    return db_todo


@router.get("", response_model=list[TodoResponse])
async def list_todos(session: AsyncSession = Depends(get_session)):
    # Async execution of SQLModel select statement
    result = await session.exec(select(Todo))
    return result.all()


@router.get("/{todo_id}", response_model=TodoResponse)
async def get_todo(todo_id: uuid.UUID, session: AsyncSession = Depends(get_session)):
    db_todo = await session.get(Todo, todo_id)
    if not db_todo:
        raise HTTPException(status_code=404, detail="Todo asset task not found")
    return db_todo
