from __future__ import annotations

from contextlib import asynccontextmanager

from fastapi import FastAPI  # type: ignore

from .auth import router as auth_router  # type: ignore
from .challenges import router as challenges_router  # type: ignore
from .database import init_db  # type: ignore
from .submissions import router as submissions_router  # type: ignore
from .ai import router as ai_router  # type: ignore
from .schemas import HealthResponse  # type: ignore


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create DB tables on app startup.
    await init_db()
    yield


from fastapi.middleware.cors import CORSMiddleware  # type: ignore

app = FastAPI(title="TraceLearn Backend", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(challenges_router)
app.include_router(submissions_router)
app.include_router(ai_router)


@app.get("/health", response_model=HealthResponse)
def health() -> HealthResponse:
    return HealthResponse()

