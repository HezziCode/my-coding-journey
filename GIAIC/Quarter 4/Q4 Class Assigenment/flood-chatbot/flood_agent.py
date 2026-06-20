import asyncio
from agents import Agent, OpenAIChatCompletionsModel, AsyncOpenAI, Runner
from agents.run import RunConfig
from dotenv import load_dotenv
import os

load_dotenv()

groq_api_key = os.getenv("GROQ_API_KEY")
if not groq_api_key:
    raise ValueError("GROQ_API_KEY not found in environment")

# Create Async client for Groq
client = AsyncOpenAI(
    api_key=groq_api_key,
    base_url="https://api.groq.com/openai/v1",
)

# Define model
model = OpenAIChatCompletionsModel(
    model="llama-3.1-8b-instant",
    openai_client=client
)

# Run config
config = RunConfig(
    model=model,
    tracing_disabled=True,
)

# Agent setup
agent = Agent(
    name="Flood Radar Agent",
    instructions="You are a flood radar agent!",
    model=model,
)

# Async runner
async def run_agent(message: str) -> str:
    result = await Runner.run(starting_agent=agent, input=message, run_config=config)
    return result.final_output
