from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    # App
    app_name: str = "TraceLearn Backend"

    # Database (Async SQLAlchemy)
    # Example for local dev (SQLite): sqlite+aiosqlite:///./tracelearn.db
    db_url: str = "sqlite+aiosqlite:///./tracelearn.db"

    # JWT auth
    jwt_secret: str = "dev-secret-change-me"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24

    # Judge0 (code execution)
    # Default Judge0 open-source runs at http://localhost:2358
    judge0_base_url: str = "http://localhost:2358"
    judge0_poll_interval_seconds: float = 2.0
    judge0_poll_max_attempts: int = 30
    judge0_timeout_seconds: float = 30.0

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


settings = Settings()

