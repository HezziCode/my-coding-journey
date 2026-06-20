import type { AgentCard } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

async function fetchAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getAgentCard(): Promise<AgentCard> {
  return fetchAPI<AgentCard>("/.well-known/agent.json");
}

export async function getHealth(): Promise<{ status: string; agent: string }> {
  return fetchAPI<{ status: string; agent: string }>("/health");
}
