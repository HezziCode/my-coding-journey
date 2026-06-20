import asyncio
import re
import os
import requests
from dotenv import load_dotenv
from youtube_transcript_api import YouTubeTranscriptApi

from agents import (
    Agent,
    Runner,
    AsyncOpenAI,
    OpenAIChatCompletionsModel,
    RunConfig,
    function_tool,
)

# ---------------- ENV ----------------
load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
if not api_key:
    raise ValueError("OPENAI_API_KEY not set")

# ---------------- OPENAI ----------------
client = AsyncOpenAI(api_key=api_key)
model = OpenAIChatCompletionsModel(
    model="gpt-4o-mini",
    openai_client=client
)
config = RunConfig(model=model, tracing_disabled=True)

# ---------------- URL HANDLER ----------------
def extract_video_id(url: str):
    patterns = [
        r"v=([a-zA-Z0-9_-]{11})",
        r"youtu\.be/([a-zA-Z0-9_-]{11})",
    ]
    for pattern in patterns:
        match = re.search(pattern, url)
        if match:
            return match.group(1)
    return None

# ---------------- TOOL: GET TRANSCRIPT ----------------
@function_tool
def get_transcript(video_id: str) -> str | None:
    try:
        transcript = YouTubeTranscriptApi.get_transcript(video_id)
        return " ".join([t["text"] for t in transcript])
    except:
        return None

# ---------------- TOOL: GET TITLE ----------------
@function_tool
def get_video_title(video_id: str) -> str:
    try:
        url = f"https://www.youtube.com/watch?v={video_id}"
        res = requests.get(url)
        title = re.search(r"<title>(.*?)</title>", res.text)
        if title:
            return title.group(1).replace(" - YouTube", "").strip()
    except:
        pass
    return "YouTube video"

# ---------------- AGENT ----------------
agent = Agent(
    name="Smart YouTube Summarizer",
    instructions="""
You are a YouTube video summarizer.

Steps:
1. Use transcript tool if available
2. Otherwise use title tool carefully

Output format MUST be:

Title:
- Write the video title clearly

Summary:
- Write 1 short paragraph (4–5 lines) explaining the video

Key Points:
- 3 to 5 bullet points summarizing main ideas

Style rules:
- Use simple and easy English
- Keep it factual (no guessing)
- Make it structured and readable
- Do not mention errors or tools

Always follow this format strictly.
""",
    tools=[get_transcript, get_video_title],
)

# ---------------- MAIN ----------------
async def main():
    url = input("Enter YouTube URL: ")

    result = await Runner.run(
        agent,
        input=url,
        run_config=config,
    )

    print("\nSummary:\n")
    print(result.final_output)

# ---------------- RUN ----------------
if __name__ == "__main__":
    asyncio.run(main())