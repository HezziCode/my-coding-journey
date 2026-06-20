# Instagram Caption Generator — Day 1

A compact caption generator built with the OpenAI Agents SDK and function tools.

## Overview

This project creates a simple agent that generates Instagram captions from a topic, adds emojis and hashtags, and validates caption length.

## Setup

1. Install dependencies:

```bash
pip install -r requirements.txt
```

2. Add your OpenAI API key:

```bash
# Windows
set OPENAI_API_KEY=your_key_here

# macOS/Linux
export OPENAI_API_KEY=your_key_here
```

3. Run the CLI:

```bash
python agent.py
```

## Files

- `agent.py` — main agent and runtime loop
- `tools.py` — function tool definitions
- `.env` — optional local environment variables
- `requirements.txt` — Python dependencies

## Usage

Enter a topic and the agent will generate a caption. Type `exit` to quit.

## Notes

- Uses `@function_tool` for clean tool wiring
- Uses `Runner.run` to execute the agent
- Suppresses SDK tool logs for cleaner terminal output

## Dependencies

- `openai-agents`
- `python-dotenv`
