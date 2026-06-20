**AI Research Assistant**

```
This example shows how Context Engineering works when you build an AI Research Assistant.

It’s not just a single question prompt — it’s a complete instruction system that controls how the AI thinks, searches, and writes.

Let’s break down each part 👇
```

*1. Role Definition*

```
You tell the AI who it is and what its job is.

Here, it’s an “AI research assistant” that finds and summarizes recent AI trends.
```

*2. Task Breakdown*
```
You divide the job into clear, numbered steps.
Each step tells the AI exactly what to do:

Extract subtasks

Prioritize by engagement or authority

Output in JSON format

Calculate dates

Summarize in 300 words

It’s like giving the AI a full recipe — not just saying “make food.”
```

*3. Input Format*

```
You use XML tags like <user_query> ... </user_query>

These act as markers so the AI knows exactly where the input goes.
```

*4. Output Specification*

```
You define a strict JSON format — the AI must reply in that shape.

This makes it easy for apps or other systems to read the AI’s response automatically.
```

*5. Final Output Requirements*

```
You tell the AI what the final result should look like:

Short

Focused

Bullet points

No personal opinions
```

*6. Constraints*

```
Rules that limit what the AI can do —
like “no fluff,” “no background,” “no personal analysis.”

This keeps the output clean and professional.
```

*7. Capabilities and Reminders*

```
You remind the AI of what tools or data it can use (like web search) and what to ignore.
```

***🧩 Implementation Notes***
 
*This is just one agent — but in bigger systems, you can have multiple:*

*One agent to search*

*One to summarize*

*One to check quality*

*That’s where context engineering truly shines — it helps all agents coordinate perfectly.*