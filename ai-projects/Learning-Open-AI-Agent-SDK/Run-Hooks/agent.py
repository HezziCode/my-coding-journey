import asyncio
from agents import Agent, Runner
from config import config
from tool import plus
from run_hooks import MyRunHooks


# Math Agent
math_agent = Agent (
    name="Math Agent",
    instructions="You are a helpful math assistant.",
    tools=[plus],
    handoff_description="This is math teacher."
)


info = {"id": 3}

assistant_agent = Agent (
    name="Assistant Agent",
    instructions="You are a helpful assistant agent. Your task is that to delegate others!",
    handoffs=[math_agent]
)


prompt = input("User: ")

async def main():
    result = await Runner.run(
        assistant_agent, 
        input=prompt, 
        run_config=config, 
        context=info, 
        hooks=MyRunHooks()
)

    print(result.final_output)

asyncio.run(main())