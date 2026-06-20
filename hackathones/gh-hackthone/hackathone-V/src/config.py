"""Application configuration via environment variables."""

from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    """Research Analyst FTE configuration."""

    # LLM API Keys
    anthropic_api_key: str = ""
    gemini_api_key: str = ""
    openai_api_key: str = ""
    tavily_api_key: str = ""

    # Model Routing (LiteLLM format)
    agentic_model: str = "gpt-4o-mini"
    fact_check_model: str = "gemini/gemini-2.0-flash"
    simple_model: str = "gpt-4o-mini"

    # Infrastructure
    redis_host: str = "localhost"
    redis_port: int = 6379
    kafka_broker: str = "localhost:9092"
    dapr_http_port: int = 3500
    dapr_grpc_port: int = 50001

    # Application
    app_host: str = "0.0.0.0"
    app_port: int = 8000
    app_name: str = "Nexus Customer Success FTE"
    app_version: str = "2.2.0"

    # Workflow Defaults
    default_budget_limit_usd: float = 1.0
    approval_timeout_hours: int = 24
    max_retry_attempts: int = 3

    # PostgreSQL CRM
    postgres_host: str = "localhost"
    postgres_db: str = "postgres"
    postgres_user: str = "postgres"
    postgres_password: str = "postgres"
    postgres_port: int = 5432

    # WhatsApp (Twilio)
    twilio_account_sid: str = ""
    twilio_auth_token: str = ""
    twilio_whatsapp_number: str = ""

    # Security
    jwt_secret: str = "your-secret-key-at-least-32-chars-long-change-this"

    model_config = {
        "env_file": ".env", 
        "env_file_encoding": "utf-8",
        "extra": "ignore"
    }


settings = Settings()
