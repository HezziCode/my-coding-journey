**Advanced Prompting Strategies**
 
1) *Chain of Thought (CoT)*

```
Short description:
Ask the model to think step-by-step so it shows its reasoning before the final answer.

3 key points

Use when: math, logic, multi-step problems.

How to prompt: say “Solve step-by-step” or “Let’s think step by step.”

Best practice: set temperature low (e.g., 0) and ask for a separate final line with the answer.
```
  
2) *Self-Consistency*

```
Short description:

Generate multiple reasoning paths and select the most common answer.

3 key points

Ask the same question multiple times with different phrasings

Compare the answers

Choose the most frequently occurring result
```

3) *Step-Back Prompting*

```
Short description:

Ask a more general question first, then use that context for the specific question.

3 key points

Two-step flow: (1) ask general principles, (2) apply them to the concrete problem.

Use when: redesign, optimization, or tricky applied tasks.

Best practice: keep the first step short and use its output verbatim as input for step two.
```

4) *ReAct (Reasoning + Acting)*
 
 ```
Short description:

Alternate between short reasoning steps (“Thought”) and actions (tool calls, web search, code), then use observations to continue.

3 key points

Structure: Thought → Action → Observation → Thought (loop).

Use when: tasks need external data or tools (search, APIs, files).

Best practice: feed tool results back into the prompt and limit actions to safe, verifiable calls.
```
 
5) *Tree of Thoughts (ToT)*

```
Short description:

Explore many possible solution branches in parallel, evaluate each branch, then synthesize the best path.

3 key points

Approach: generate multiple candidate ideas (branches) instead of one linear chain.

Use when: creative problems, strategy, or complex planning with many options.

Best practice: limit branches (3–5), score pros/cons for each, then pick or combine the best ones.
```