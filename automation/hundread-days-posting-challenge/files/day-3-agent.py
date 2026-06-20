import asyncio
import logging
import os
from dotenv import load_dotenv
from agents import Agent, Runner

# Configure logging to hide tool execution messages
logging.basicConfig(level=logging.WARNING)
logging.getLogger("agents").disabled = True
logging.getLogger("openai.agents").disabled = True

from tools import (
    generate_caption_from_topic,
    improve_caption_quality,
    add_emojis_and_hashtags,
    validate_caption_length,
    generate_caption_hook,
    suggest_call_to_action,
    emoji_palette,
)

# Load environment variables from .env file
load_dotenv()

# Setup API key
os.getenv("OPENAI_API_KEY")
if not os.getenv("OPENAI_API_KEY"):
    raise ValueError("OPENAI_API_KEY is not set in environment variables.")


# Create agent
agent = Agent(
    name="Instagram Caption Generator\n",
    instructions=(
        "You are an expert Instagram caption writer. Your job is to:\n"
        "1. Generate engaging captions for Instagram posts\n"
        "2. Improve captions to boost engagement\n"
        "3. Add relevant emojis and hashtags\n"
        "4. Validate caption length and provide recommendations\n"
        "5. Suggest hooks and call-to-actions\n"
        "Use the available tools to create the best possible caption.\n"
        "Generate a ONE LINE Instagram caption."
        "Rules:"
        "- Must be engaging"
        "- Maximum 15–20 words"
        "- Include EXACTLY 3 relevant hashtags"
        "- No explanation"
        "- No extra text"
    ),
    tools=[
        generate_caption_from_topic,
        improve_caption_quality,
        add_emojis_and_hashtags,
        validate_caption_length,
        generate_caption_hook,
        suggest_call_to_action,
        emoji_palette,
    ],
)


async def main():
    while True:
        prompt = input("\nUser: ")
        
        if prompt.lower() == "exit":
            print("Goodbye!")
            break
        
        result = await Runner.run(agent, input=prompt)

        print(result.final_output)

asyncio.run(main())
