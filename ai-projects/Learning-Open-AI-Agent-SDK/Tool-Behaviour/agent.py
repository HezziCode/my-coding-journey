from agents import Agent, Runner, ModelSettings
from config import run_config
from agents.agent import StopAtTools
from tool import add, sub, mul, div 
import asyncio

agent = Agent(
    name="Huzaifa Agent!",
    instructions="You are Helpful math teacher and reply general questions as well generate paragraph as well like whatever user say you have to do it!",
    tools=[add, sub, mul, div],
    # This means that the agent will stop after the first tool use and give you the final output.
    # tool_use_behavior="run_llm_again",
    # If a tool name means sub is passed, only that tool and any preceding tools execute; the rest are skipped and the program stops.
    # tool_use_behavior=StopAtTools(stop_at_tool_names=["sub"]),
    model_settings=ModelSettings(
        # presence_penalty is 0.0 by default and ranges up to 2.0. Its purpose is to reduce repetition: if it’s near 0, words can repeat naturally; if it’s near 1 or 2, repeated words are discouraged and the model uses more varied phrasing.
        # presence_penalty=1.99
        # This means that the agent will not use any tools if tool_choice is set to "none"
        # tool_choice="none",  Or if you pass a specific tool name (e.g., tool_choice="sub"), the agent will only use that tool and will not automatically run any other tools.
        # reset_tool_choice=True, # As far as i understand this will reset tool choice to auto after first tool use
        ) # parallel_tool_calls=True : This will give you power to call tool parallel but you have to get an OpenAI API key Other it will not work
    )

async def main():
    # max_turns is the number of times the agent will run by default it is 2
    res = await Runner.run(starting_agent=agent, max_turns=2, input="Write a 200-word paragraph repeating 'dragon' many times.", run_config=run_config)
    print(res.final_output)

asyncio.run(main())