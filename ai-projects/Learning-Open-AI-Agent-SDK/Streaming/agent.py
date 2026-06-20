import asyncio
from agents import Agent, ItemHelpers, Runner
from openai.types.responses import ResponseTextDeltaEvent
from config import config
from tool import plus


# # Math Agent
math_agent = Agent (
    name="Math Agent",
    instructions="You are a helpful math assistant.",
    tools=[plus],
    handoff_description="This is math teacher."
)

assistant_agent = Agent (
    name="Assistant Agent",
    instructions="You are a helpful assistant. You can help with any questions.",
    handoffs=[math_agent]
)




async def main():
    prompt = input("User: ")
    result = Runner.run_streamed(
        assistant_agent, 
        input=prompt, 
        run_config=config, 
)

    async for event in result.stream_events():
    #   if event.type == "agent_updated_stream_event": # When agent is updated this event is triggered
           # print(event.new_agent.name)

    #   if event.type == "raw_response_event" and isinstance(event.data, ResponseTextDeltaEvent):  # When agent run its show output in streaming
           # print(event.data.delta, end=" ", flush=True) 
        
        if event.type == "run_item_stream_event":
          # if event.item.type == "handoff_call_item": # We can see the handoff item like handoff agent name
                  # print(event.item.agent)

          # if event.item.type == "handoff_output_item": # We can see the handoff output items
                  # print(event.item.source_agent) # like source agent | agent full details.
                  # print(event.item.target_agent) # There we can see the target agent!

           # if event.item.type == "tool_call_item": # # Tool call event; shows tool, args, and calling agent
                  # print(event.item)

           # if event.item.type == "tool_call_output_item": # Tool output event; shows tool output and calling agent
                  # print(event.item.output)

             if event.item.type == "message_output_item": # Message output event; shows message output and calling agent
                  print(f"-- Message output:\n {ItemHelpers.text_message_output(event.item)}") 
                   
asyncio.run(main())