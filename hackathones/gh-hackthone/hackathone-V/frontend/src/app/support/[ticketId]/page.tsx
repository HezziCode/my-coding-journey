"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  MessageSquare,
  Clock,
  User,
  AlertCircle,
  CheckCircle,
  Loader2,
  RefreshCw,
  Bot
} from "lucide-react";
import { getTicketById, TicketDetail } from "@/lib/tickets";

const STATUS_CONFIG = {
  open: { color: "text-orange-500", bg: "bg-orange-50", border: "border-orange-100", icon: MessageSquare, label: "Open" },
  resolved: { color: "text-green-600", bg: "bg-green-50", border: "border-green-100", icon: CheckCircle, label: "Resolved" },
  escalated: { color: "text-red-500", bg: "bg-red-50", border: "border-red-100", icon: AlertCircle, label: "Escalated" },
  pending: { color: "text-orange-400", bg: "bg-orange-50", border: "border-orange-100", icon: Clock, label: "In Progress" },
};

const PRIORITY_CONFIG = {
  low: { color: "text-slate-500", label: "Standard" },
  medium: { color: "text-orange-500", label: "Priority" },
  high: { color: "text-red-500", label: "Urgent" },
  critical: { color: "text-red-600", label: "Critical" },
};

export default function TicketPage() {
  const { ticketId } = useParams();
  const [ticket, setTicket] = useState<TicketDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);

  const fetchTicket = async (isInitial = false) => {
    if (!ticketId) return;
    if (isInitial) setLoading(true);
    setError(null);

    try {
      const data = await getTicketById(ticketId as string);
      setTicket(data);
    } catch (err) {
      if (isInitial) setError("Ticket not found or unable to load");
    } finally {
      if (isInitial) setLoading(false);
    }
  };

  useEffect(() => {
    fetchTicket(true);
    const startTime = Date.now();
    
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      setElapsedTime(elapsed);

      if (elapsed >= 90) { 
        clearInterval(interval);
        return;
      }

      fetchTicket(false);

    }, 5000);

    return () => clearInterval(interval);
  }, [ticketId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex items-center gap-3 text-slate-500">
          <Loader2 className="w-6 h-6 animate-spin text-orange-500" />
          <span className="font-medium">Loading ticket data...</span>
        </div>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="text-center bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 max-w-md w-full">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-6" />
          <h1 className="text-2xl font-bold text-slate-900 mb-2">Ticket Not Found</h1>
          <p className="text-slate-500 mb-8">{error || "Unable to load ticket details"}</p>
          <Link
            href="/support"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-full transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Support
          </Link>
        </div>
      </div>
    );
  }

  const status = STATUS_CONFIG[ticket.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.open;
  const priority = PRIORITY_CONFIG[ticket.priority as keyof typeof PRIORITY_CONFIG] || PRIORITY_CONFIG.medium;
  const StatusIcon = status.icon;

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link
              href="/support"
              className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500 hover:text-slate-900"
            >
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Support Ticket</h1>
              <p className="text-sm text-slate-500 font-mono font-medium">{ticket.ticket_id}</p>
            </div>
          </div>
          <button
            onClick={() => fetchTicket()}
            className="p-2.5 bg-white border border-slate-200 hover:bg-slate-50 rounded-full transition-colors text-slate-600 shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Status Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className={`p-5 rounded-3xl border ${status.border} ${status.bg} shadow-sm`}>
            <div className="flex items-center gap-3">
              <div className={`p-2 bg-white rounded-xl shadow-sm ${status.color}`}>
                <StatusIcon className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Status</p>
                <p className={`font-bold ${status.color}`}>{status.label}</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3">
              <div className={`p-2 bg-slate-50 rounded-xl ${priority.color}`}>
                <AlertCircle className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Priority</p>
                <p className={`font-bold ${priority.color}`}>{priority.label}</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-slate-50 rounded-xl text-slate-500">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Created</p>
                <p className="font-bold text-slate-900">
                  {new Date(ticket.created_at).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Customer Info */}
        {ticket.customer_email && (
          <div className="mb-8 p-5 rounded-3xl border border-slate-200 bg-white shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
                <User className="w-6 h-6 text-slate-400" />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Customer Details</p>
                <p className="font-semibold text-slate-900">{ticket.customer_email}</p>
              </div>
            </div>
            <div className="hidden sm:block px-3 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-bold uppercase tracking-widest border border-green-100">
                Verified User
            </div>
          </div>
        )}

        {/* Conversation Thread */}
        <div className="mb-10">
          <h2 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-orange-500" />
            Communication Log
          </h2>

          <div className="space-y-6">
            {ticket.conversation.map((message, index) => (
              <div
                key={index}
                className={`flex gap-4 ${
                  (message.role === "assistant" || message.role === "agent") ? "flex-row-reverse" : ""
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-2xl flex items-center justify-center flex-shrink-0 mt-1 shadow-sm ${
                    (message.role === "assistant" || message.role === "agent")
                      ? "bg-orange-500"
                      : "bg-slate-200 border border-slate-300"
                  }`}
                >
                  {(message.role === "assistant" || message.role === "agent") ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-slate-500" />
                  )}
                </div>

                <div
                  className={`max-w-[85%] sm:max-w-[75%] p-5 rounded-3xl shadow-sm ${
                    (message.role === "assistant" || message.role === "agent")
                      ? "bg-white border border-slate-200 rounded-tr-sm"
                      : "bg-slate-900 text-white rounded-tl-sm"
                  }`}
                >
                  <p className={`whitespace-pre-wrap leading-relaxed ${(message.role === "assistant" || message.role === "agent") ? "text-slate-800" : "text-slate-100"}`}>{message.content}</p>
                  <p className={`text-xs mt-3 text-right font-medium ${(message.role === "assistant" || message.role === "agent") ? "text-slate-400" : "text-slate-400"}`}>
                    {(message.role === "assistant" || message.role === "agent") && <span className="float-left text-orange-500 font-bold text-[10px] uppercase tracking-widest">Digital FTE</span>}
                    {new Date(message.timestamp).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}

            {ticket.status === "open" && 
              ticket.conversation[ticket.conversation.length - 1]?.role !== "assistant" && 
              ticket.conversation[ticket.conversation.length - 1]?.role !== "agent" && (
              <div className="flex gap-4 flex-row-reverse">
                <div className="w-10 h-10 rounded-2xl bg-orange-100 flex items-center justify-center flex-shrink-0 mt-1 shadow-inner border border-orange-200">
                  <Loader2 className="w-5 h-5 text-orange-500 animate-spin" />
                </div>
                <div className="p-5 rounded-3xl rounded-tr-sm bg-white border border-slate-200 border-dashed shadow-sm max-w-[75%]">
                  <p className="text-slate-500 font-medium animate-pulse">
                    Digital FTE is analyzing your inquiry. Processing response...
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex gap-4 justify-center">
          <Link
            href="/support"
            className="px-8 py-3.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold rounded-full transition-colors shadow-sm"
          >
            Return to Dashboard
          </Link>
        </div>
      </main>
    </div>
  );
}
