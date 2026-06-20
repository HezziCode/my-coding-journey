from agents import Agent, AsyncOpenAI, Runner, OpenAIChatCompletionsModel, RunConfig
from dotenv import load_dotenv
import os

load_dotenv()

openrouter_key = os.getenv("OPENROUTER_API_KEY")

if not openrouter_key:
    raise ValueError("OPENROUTER_API_KEY is not set in the environment variables.")

client = AsyncOpenAI(
    api_key=openrouter_key,
    base_url="https://api.openrouter.ai",
)

model = OpenAIChatCompletionsModel(
    model="google/gemma-3n-e4b-it:free",
    openai_client=client,
)

config = RunConfig(
    model=model,
    model_provider=client,
    tracing_disabled=True
)

agent = Agent(
    name="Huzaifa's Agent",
    instructions="Take care of people quires",
)

response = Runner.run_sync(
    agent,
    input="Hello, how are you?",
    run_config=config,
)

print(response.final_output)
