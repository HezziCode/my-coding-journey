from agents import Agent, AsyncOpenAI, Runner, OpenAIChatCompletionsModel # type: ignore
from agents.run import RunConfig # type: ignore
from dotenv import load_dotenv
import os

#Load env vairables

load_dotenv()

gemini_api_key = os.getenv("GEMINI_API_KEY")

if not gemini_api_key:
    raise ValueError("Gemini API key not found")

external_client = AsyncOpenAI(
    api_key=gemini_api_key,
    base_url="https://generativelanguage.googleapis.com/v1beta/openai/"
)

model = OpenAIChatCompletionsModel(
    model = "gemini-2.0-flash",
    openai_client = external_client
)

config = RunConfig(
    model = model,
    model_provider = external_client,
    tracing_disabled = True
)

agent = Agent(name="Assistant", instructions="I'm feeling unwell and sick. Can you help me?", model = model)

# print("👋 Gemini Agent Ready! Type 'exit' to quit.\n")

# while True:
#     user_input = input("🧑 You: ")
#     if user_input.lower() in ["exit", "quit"]:
#         print("👋 Exiting. Take care!")
#         break

#     result = Runner.run_sync(agent, user_input, run_config=config)
#     print("🤖 Assistant:", result.final_output)



result = Runner.run_sync(agent, "Tell me about Markzukerburg", run_config = config)
print(result.final_output)

