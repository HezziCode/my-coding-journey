import requests
import json
import time

url = "http://localhost:8000/api/webhooks/support-form"
payload = {
    "email": "debug_user@example.com",
    "message": "Hello, I am testing the web form reply. I need to know how to reset my password.",
    "priority": "medium",
    "category": "technical"
}

print(f"Sending request to {url}...")
try:
    response = requests.post(url, json=payload)
    print(f"Status: {response.status_code}")
    data = response.json()
    print(f"Response: {json.dumps(data, indent=2)}")
    
    if data.get("ok"):
        ticket_id = data.get("ticket_id")
        print(f"\nWaiting for AI to process (30 seconds)...")
        time.sleep(15)
        
        # Check history
        history_url = f"http://localhost:8000/tickets/{ticket_id}"
        print(f"Checking history at {history_url}...")
        hist_response = requests.get(history_url)
        print(f"History Result: {json.dumps(hist_response.json(), indent=2)}")
except Exception as e:
    print(f"Error: {e}")
