import streamlit as st
import time
import random
import requests

st.title("💰 Money Making Machine 💰")

def generate_number():
    return random.randint(1, 1000)

st.subheader("💸 Instant Cash Generator 💸")
if st.button("💵 Generate Cash"):
    st.write("Generating Cash... 💰💲")
    time.sleep(2)
    amount = generate_number()
    st.success(f"🎉 You have cashed in **${amount}**! 🤑")

# Update the base URL to your FastAPI deployment
BASE_URL = "https://fastapi-by-hezzi.up.railway.app"

def fetch_side_hustle():
    try:
        response = requests.get(f"{BASE_URL}/side_hustle")
        if response.status_code == 200:
            hustles = response.json()
            return hustles.get("side hustle", "Freelancing")
        else:
            return "🚀 Hustle not found! Try again later."
    except Exception as e:
        return f"⚠️ Error: {e}"

st.subheader("🚀 Side Hustle Ideas")
if st.button("💡 Generate Hustle"):
    idea = fetch_side_hustle()
    st.success(f"**{idea}**")

def fetch_money_quotes():
    try:
        response = requests.get(f"{BASE_URL}/money_quotes")
        if response.status_code == 200:
            quotes = response.json()
            return quotes.get("money quote", "💵 Money is not everything, but everything needs money!")
        else:
            return "💰 Keep hustling, wealth follows effort!"
    except Exception as e:
        return f"⚠️ Error: {e}"

st.subheader("💬 Money Quotes")
if st.button("💡 Get Inspired"):
    quote = fetch_money_quotes()
    st.success(f"📢 **{quote}**")
