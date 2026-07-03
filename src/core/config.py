from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    PROJECT_NAME: str = "Electroverse POC"
    # Fallback to local postgres if no .env file exists yet
    DATABASE_URL: str = "postgresql+asyncpg://postgres:postgres@localhost:5432/electroverse"

    model_config = SettingsConfigDict(env_file=".env", case_sensitive=True)

settings = Settings()