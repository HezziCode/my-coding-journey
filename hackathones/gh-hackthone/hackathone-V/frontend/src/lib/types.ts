export type TicketStatus =
  | "open"
  | "in_progress"
  | "resolved"
  | "escalated"
  | "failed";

export const STATUS_CONFIG: Record<
  TicketStatus,
  { label: string; color: string; bgClass: string; icon: string }
> = {
  open: {
    label: "Open",
    color: "#64748b",
    bgClass: "bg-slate-50 text-slate-500 border-slate-200",
    icon: "Clock",
  },
  in_progress: {
    label: "Processing",
    color: "#f97316",
    bgClass: "bg-orange-50 text-orange-600 border-orange-200",
    icon: "Activity",
  },
  resolved: {
    label: "Resolved",
    color: "#16a34a",
    bgClass: "bg-green-50 text-green-600 border-green-200",
    icon: "CheckCircle",
  },
  escalated: {
    label: "Escalated",
    color: "#ef4444",
    bgClass: "bg-red-50 text-red-600 border-red-200",
    icon: "AlertCircle",
  },
  failed: {
    label: "Failed",
    color: "#ef4444",
    bgClass: "bg-red-50 text-red-600 border-red-200",
    icon: "XCircle",
  },
};

export type Priority = "low" | "medium" | "high" | "critical";
export interface AgentCard {
  name: string;
  description: string;
  url: string;
  version: string;
  capabilities: {
    streaming: boolean;
    pushNotifications: boolean;
  };
  skills: Array<{
    id: string;
    name: string;
    description: string;
  }>;
}

// Support Ticket Types
export interface TicketSummary {
  ticket_id: string;
  status: string;
  priority: string;
  category: string;
  created_at: string;
  customer_email: string | null;
}

export interface TicketMessage {
  role: "user" | "assistant" | "agent";
  content: string;
  timestamp: string;
}

export interface TicketDetail {
  ticket_id: string;
  customer_id: string;
  customer_email: string | null;
  status: string;
  priority: string;
  category: string;
  source_channel: string;
  created_at: string;
  updated_at: string | null;
  conversation: TicketMessage[];
}
