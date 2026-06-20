from typing import Any
from agents import Agent, RunHooks, RunContextWrapper, TContext, Tool


# Run hooks = monitor the whole workflow (all agents, tools, and handoffs)

class MyRunHooks(RunHooks):

    # Called when a run (execution step) starts
    async def on_agent_start(self, ctx:RunContextWrapper[TContext], agent:Agent):
        print("Run Hook: Agent started")
        print(f"starting context: {ctx.context}")
        print(f"Start Agent name ----> {agent.name}")


    # Called when a run (execution step) ends, with its output
    async def on_agent_end(self, ctx:RunContextWrapper[TContext], agent:Agent, output:Any):
        print("Run Hook: Agent ended")
        print(f"End Agent name ----> {agent.name}")

                               # We must write 'context' here because the SDK passes it as a keyword argument
    async def on_handoff(self, context:RunContextWrapper[TContext], from_agent:Agent, to_agent:Agent):
        print("Run Hook: Handoff")
        print(f"Handoff context: {context.context}") #Key word argument
        print(f"From Agent name ----> {from_agent.name}")
        print(F"To Agent name ----> {to_agent.name}")


    async def on_tool_start(self,ctx:RunContextWrapper[TContext],agent: Agent,tool: Tool,):
        print("Run Hook: Tool started")
        print(F"Start tool name ----> {tool.name}")
    
    async def on_tool_end(self,ctx:RunContextWrapper[TContext],agent: Agent,tool: Tool,result: str,):
        print("Run Hook: Tool ended")
        print(f"End tool name ----> {tool.name}")
