# Run hooks = monitor the whole workflow (all agents, tools, and handoffs)

## What Are Run Hooks? 🤔

Imagine you have some robot friends (we call them "agents") who help you with different tasks. Run Hooks are like special cameras that watch these robots while they work! These cameras let us see:

- When a robot starts working
- When a robot finishes a job
- When one robot passes a job to another robot
- When a robot uses a special tool
- When a robot is done using a tool

## Why Are Run Hooks Cool? 🌟

Run Hooks help us in many ways:

1. **See Everything**: We can watch all our robot helpers at once!
2. **Fix Problems**: If a robot makes a mistake, we can see exactly where it happened.
3. **Learn and Improve**: We can see how our robots work together and make them even better.

## How It Works (The Simple Version) 🔍

In our project, we have:

- **Agents**: These are our smart robot helpers. We have a "Math Agent" who's good at math and an "Assistant Agent" who tells other agents what to do.
- **Tools**: These are special abilities our robots can use. We have a "plus" tool that adds numbers together.
- **Run Hooks**: These watch everything and tell us what's happening by printing messages.


## Example: Run Hook in Action 🖥️

Here’s a small example of a Run Hook method:

```python
from agents import RunHooks, Agent, RunContextWrapper, TContext

class MyRunHooks(RunHooks):
    async def on_agent_start(self, ctx: RunContextWrapper[TContext], agent: Agent):
        print("Run Hook: Agent started")
        print(f"Agent name ----> {agent.name}")
```

## What Happens When You Run This Program 🏃‍♀️

1. You type in a question or task
2. The Assistant Agent reads your question
3. If it's a math question, the Assistant Agent passes it to the Math Agent
4. The Math Agent might use the "plus" tool to add numbers
5. You get your answer!

And the whole time, Run Hooks are watching and telling us what's happening at each step!

## Try It Yourself! 🎮

When you run this program:
1. Type in a question that needs math (like "What is 5 + 3?")
2. Watch all the messages that appear - those are from our Run Hooks!
3. See how the agents work together to give you an answer

Run Hooks are like having x-ray vision to see inside our robot helpers' brains while they work. Cool, right?