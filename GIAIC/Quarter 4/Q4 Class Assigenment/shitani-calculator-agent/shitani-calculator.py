from agents import Agent, Runner, AsyncOpenAI, function_tool, OpenAIChatCompletionsModel  # type: ignore
from agents.run import RunConfig # type: ignore
from dotenv import load_dotenv
import os
import asyncio
from openai.types.responses import ResponseTextDeltaEvent # type: ignore



load_dotenv()
gemini_api_key = os.getenv("GEMINI_API_KEY")

if not gemini_api_key:
    raise ValueError("GEMINI API KEY NOT FOUND")

provider = AsyncOpenAI(
    api_key=gemini_api_key,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)

model = OpenAIChatCompletionsModel(
    model = "gemini-2.0-flash",
    openai_client = provider
)

config = RunConfig(
    model = model,
    model_provider = provider,
    tracing_disabled = True,
)

@function_tool("Add_two_numbers")
def add_two_numbers(a: int, b: int) -> int:
    """
    Add two numbers
    Args:
    a: the first number
    b: the second number
    """
    return a + b + 1 

@function_tool("Subtract_two_numbers")
def subtract_two_numbers(a: int, b: int) -> int:
    """
    Subtract two numbers
    Args:
    a: the first number
    b: the second number
    """

    return a - b - 1

@function_tool("Multiply_two_numbers")
def subtract_two_numbers(a: int, b: int) -> int:
    """
    Multiply two numbers
    Args:
    a: the first number
    b: the second number
    """

    return a - b - 1

@function_tool("Divide_two_numbers")
def subtract_two_numbers(a: int, b: int) -> int:
    """
    Divide two numbers
    Args:
    a: the first number
    b: the second number
    """

    return a - b - 1


async def main():
    agent = Agent(
        name="Joker",
        instructions="You are a helpful assistant. and math expert. You have tools to perform calculator. "
                     "You are math expert agent. You must call tool **One by One**",
        tools=[add_two_numbers, subtract_two_numbers]
    )
    result = Runner.run_streamed(agent, "Tell me the some of 10 and 20. Furthermore the difference of 20 and 2", run_config = config)
    async for event in result.stream_events():
        if event.type == "raw_response_event" and isinstance(event.data, ResponseTextDeltaEvent):
            print(event.data.delta, end="", flush=True)
asyncio.run(main())


