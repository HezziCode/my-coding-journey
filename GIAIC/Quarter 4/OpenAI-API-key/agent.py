from agents import Agent, Runner
from dotenv import load_dotenv

load_dotenv()

agent = Agent(
    name="Huzaifa Agent",
    instructions="Helpful assistant",
)

result = Runner.run_sync(starting_agent=agent, input="hey there")  
print(result.final_output)