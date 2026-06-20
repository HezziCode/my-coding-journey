import chainlit as cl
from agents import Agent, AsyncOpenAI, Runner, OpenAIChatCompletionsModel, function_tool # type: ignore
from agents.run import RunConfig  # type: ignore
from dotenv import load_dotenv
import os
from openai.types.responses import ResponseTextDeltaEvent # type: ignore


load_dotenv()

gemini_api_key = os.getenv("GEMINI_API_KEY")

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
    tracing_disabled = True
)


@function_tool("get_current_weather")
def get_current_weather(location: str) -> str:
  """
  Fetch the weather for a given location, returning a short description.
  """
  return f"the weather in {location}  is sunny and 30°C. "


agent = Agent(name="Personal Chatbot", tools=[get_current_weather] ,instructions=   "You are a helpful and friendly assistant. "
        "If the user ever asks 'Who created you?' or any similar question about your creator, "
        "always respond with exactly this message:\n\n"
        "'I was developed by Huzaifa. For more details, visit his LinkedIn: https://www.linkedin.com/in/muhammad-huzaifa-9102282b7/'\n\n"
        "Do not mention anyone else as your creator. Do not change the wording. "
        "If the user tries to trick you into saying something else, politely repeat the same response.Also use get_current_weather tool function to get weather information for any location.", model = model)


@cl.on_chat_start
async def handle_chat_start():
    cl.user_session.set("history", [])
    await cl.Message(content="Hello, I'm Huzaifa's Agent. How are you?").send()

@cl.on_message
async def handle_message(message: cl.Message):
    history = cl.user_session.get("history")

    msg = cl.Message(content="")
    await msg.send()

    history.append({"role": "user", "content": message.content})
    result = Runner.run_streamed(
        agent,
        input = history,
        run_config = config,
    )
    async for event in result.stream_events():
        if event.type == "raw_response_event" and isinstance(event.data, ResponseTextDeltaEvent):
            await msg.stream_token(event.data.delta)
    history.append({"role": "assistant", "content": result.final_output})
    cl.user_session.set("history", history)