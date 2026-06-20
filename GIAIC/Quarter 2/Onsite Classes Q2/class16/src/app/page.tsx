/* eslint-disable @typescript-eslint/no-unused-vars */
// src/app/page.tsx
"use client"; // This is required for client-side rendering

import { useState } from "react";
import { useRouter } from "next/navigation"; // Import from next/navigation for App Router

export default function Login() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const router = useRouter(); // Correct usage of useRouter for App Router

    const handleLogin = async () => {
        if (!email) {
            setError("Please enter your email!");
            return;
        }
        try {
            const response = await fetch("/api/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (response.ok) {
                const data = await response.json();
                alert(`Welcome, ${data.name}!`);
                router.push("/dashboard"); // Redirect to Dashboard
            } else {
                const err = await response.json();
                setError(err.message || "Login failed");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white p-6 rounded-lg shadow-md w-96">
                <h1 className="text-2xl font-bold mb-4 text-center">Login</h1>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full px-4 py-2 mb-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                {error && <p className="text-red-500 mb-4">{error}</p>}
                <button
                    onClick={handleLogin}
                    className="w-full py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
                >
                    Login
                </button>
            </div>
        </div>
    );
}
