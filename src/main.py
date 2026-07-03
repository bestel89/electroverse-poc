from contextlib import asynccontextmanager
from pathlib import Path
from fastapi import FastAPI
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from src.core.config import settings
from src.routers.todo import router as todo_router

APP_DIR = Path(__file__).resolve().parent
REPO_ROOT = APP_DIR.parent
FRONTEND_DIST_DIR = REPO_ROOT / "frontend" / "dist"
LEGACY_STATIC_DIR = APP_DIR / "static"

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup lifecycle
    yield
    # Shutdown lifecycle (cleanup pools, socket closures)

app = FastAPI(
    title=settings.PROJECT_NAME,
    lifespan=lifespan,
)

app.include_router(todo_router)

if (FRONTEND_DIST_DIR / "assets").exists():
    app.mount("/assets", StaticFiles(directory=FRONTEND_DIST_DIR / "assets"), name="frontend-assets")

@app.get("/", include_in_schema=False)
async def root():
    if (FRONTEND_DIST_DIR / "index.html").exists():
        return FileResponse(FRONTEND_DIST_DIR / "index.html")
    return FileResponse(LEGACY_STATIC_DIR / "index.html")

@app.get("/health", status_code=200)
async def health_check():
    return {"status": "healthy", "service": settings.PROJECT_NAME}