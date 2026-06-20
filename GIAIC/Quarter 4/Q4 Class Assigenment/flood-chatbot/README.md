🌊 Flood Radar Chatbot (FastAPI + Next.js + Agent SDK)
🧠 Overview


**Everything is correct and ready to run.**
**Only step left:**

**Connect the /chat API in your Next.js component (or page) and show the chatbot messages in UI.**

**Once you do that, you’ll have a fully working Flood Radar chatbot using Groq LLaMA 3.1 🚀**
 


```
This is a chatbot powered by Groq LLaMA 3.1 model using OpenAI Agent SDK.
The backend runs on FastAPI, and the frontend connects via Next.js.

⚙️ Backend Setup (FastAPI)
1. Clone repo and install dependencies
pip install fastapi python-dotenv openai-agents

3. Run the API
uvicorn fastapi_app:app --reload


🖥️ Frontend Setup (Next.js)

In your Next.js frontend:

async function sendMessage(message) {
  const res = await fetch("http://127.0.0.1:8000/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message }),
  });
  const data = await res.json();
  return data.reply;
}

✅ Notes

Change backend URL to your deployed FastAPI endpoint.

In fastapi_app.py, update CORS:

allow_origins=["http://localhost:3000"]

🚀 All Set!

Run both:

Backend: uvicorn fastapi_app:app --reload

Frontend: npm run dev

Now your chatbot is live — the user can ask questions, and the Flood Radar Agent will reply intelligently!