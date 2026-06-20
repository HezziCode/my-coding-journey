**Best Practices for Effective Prompts**

```
Short description: Simple rules to write clear, reliable, and reusable prompts so the AI gives better answers every time.
```

1) *Be Specific and Clear

```
Short: Tell the AI exactly what you want.
3 points

Give exact goals (word count, tone, audience).

Use precise words instead of vague requests.

State the output type (summary, list, JSON).
Example: Write a 300-word friendly article on the health benefits of owning a dog.
```

2) *Use Action Verbs*

```
Short: Start with strong verbs so the model knows the task.
3 points

Use commands like Analyze, Summarize, Extract, Compare.

Put the verb first for clarity (e.g., “Summarize the reviews…”).

Combine verbs with format instructions (e.g., “List 5 points as bullets”).

Example: Extract the top 3 issues from these reviews and list them as bullet points.
```

3) *Provide Examples When Possible*

```
Short: Showing examples teaches the pattern you want.
3 points

Use 1–5 good examples to show format and style.

Keep examples varied but consistent with the goal.

Move many examples into retrieval/context if they are large.
Example:

Input: "Great service, cold food"  
Output: 

{"service":"positive","food":"negative"}
```

4) *Use Instructions Over Constraints*

```
Short: Tell the model what to do, not a long list of don’ts.
3 points

Prefer positive instructions (e.g., “Write a formal email”).

Avoid long negative lists that confuse the model.

If you must restrict, keep constraints short and clear.

Example: Write a formal 100-word email summarizing the meeting.
```

5) *Use Variables for Reusability*

```
Short: Build templates with placeholders so prompts are easy to reuse.
3 points

Use {role}, {audience}, {topic} placeholders.

Keep a prompt library with versions and notes.

Fill variables dynamically in code or scripts.

Example: Role: You are a {expertise} expert. Task: Explain {topic} to {audience}.
```