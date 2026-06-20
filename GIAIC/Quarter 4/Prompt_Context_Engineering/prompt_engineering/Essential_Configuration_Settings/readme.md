**🧠 Essential Configuration Settings**
```
Before you start creating powerful prompts, you should understand the key settings that shape how the AI behaves.
```

**⚙️ 1. Temperature (0–1)**

```
This controls how creative or focused the AI’s responses are.
Think of it like a “creativity dial.”

Low (0–0.3) → Focused and accurate (best for logic/math).

Medium (0.4–0.7) → Mix of logic + creativity (good for general writing).

High (0.8–1.0) → Very creative but may go off-topic (great for poetry/stories).

📍 Example Uses:

0.0 → Math, coding, factual Q&A

0.7 → Brainstorming ideas

0.9 → Song lyrics, storytelling
```

**🧾 2. Output Length / Token Limits**
```
This defines how long the AI’s answer can be.

Longer limits = longer, more detailed responses.

But more length = more cost and time.

Always match token limit with your task (short = summary, long = essay).

💡 Tip: Set token limits smartly to avoid cutting off answers.
```

**🎲 3. Top-K and Top-P (Nucleus Sampling)**
```
These control how random the word choices are.
They work together with temperature.

Top-K → Chooses from top K most likely words.

Top-P → Chooses from words that make up P% of total probability.

Both help balance creativity vs control.

📊 Recommended combos:

Conservative: Temp 0.1 | Top-P 0.9 | Top-K 20

Balanced: Temp 0.2 | Top-P 0.95 | Top-K 30

Creative: Temp 0.9 | Top-P 0.99 | Top-K 40
```

```
🧩 In short:
Temperature = creativity
Top-K & Top-P = randomness control
Token Limit = response size**
```