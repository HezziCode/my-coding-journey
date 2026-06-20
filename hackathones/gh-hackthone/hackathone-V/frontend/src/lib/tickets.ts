import type { TicketDetail, TicketSummary } from "./types";
export type { TicketDetail, TicketSummary };

const API_BASE = (process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000") + "/api";



export async function getTicketById(ticketId: string): Promise<TicketDetail> {
  // Use the ID as-is (real UUID from backend)
  const res = await fetch(`${API_BASE}/tickets/${ticketId}`, {
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch ticket: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getTicketsByCustomer(email: string): Promise<{ tickets: TicketSummary[] }> {
  const res = await fetch(`${API_BASE}/tickets/by-customer/${encodeURIComponent(email)}`, {
    headers: { "Content-Type": "application/json" },
  });

  if (!res.ok) {
    throw new Error(`Failed to fetch tickets: ${res.status} ${res.statusText}`);
  }

  return res.json();
}
