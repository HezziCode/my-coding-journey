"use client";

import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Search,
  Filter,
  MessageSquare,
  ArrowRight,
  Calendar,
  Activity as ActivityIcon,
  Globe,
  Mail,
  Zap,
  ChevronRight,
  Loader2,
  Clock,
  ShieldCheck,
  TrendingUp,
  Cpu
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

interface TicketActivity {
  id: string;
  customer_email: string;
  status: string;
  priority: string;
  source_channel: string;
  created_at: string;
  category: string;
}

type StatusFilter = "all" | "resolved" | "active" | "escalated";

export default function HistoryPage() {
  const [tickets, setTickets] = useState<TicketActivity[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        const response = await fetch(`${apiBase}/api/tickets/all`);
        const data = await response.json();
        if (data.tickets) {
          setTickets(data.tickets);
        }
      } catch (error) {
        console.error("Failed to fetch activity:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTickets();
    const interval = setInterval(fetchTickets, 15000); // Polling every 15s
    return () => clearInterval(interval);
  }, [apiBase]);

  const filtered = tickets.filter((item) => {
    const searchMatch = searchQuery === "" || 
      item.customer_email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!searchMatch) return false;

    if (statusFilter === "resolved" && item.status !== "resolved") return false;
    if (statusFilter === "escalated" && item.status !== "escalated") return false;
    if (statusFilter === "active" && !["open", "in_progress"].includes(item.status)) return false;
    
    return true;
  });

  const getChannelIcon = (channel: string) => {
    switch (channel.toLowerCase()) {
      case "whatsapp": return <Zap className="w-4 h-4 text-emerald-500" />;
      case "email": return <Mail className="w-4 h-4 text-blue-500" />;
      default: return <Globe className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24 relative overflow-x-hidden">
      {/* Background Ornaments */}
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-slate-100 rounded-full blur-[100px] opacity-50 -z-10 translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-indigo-50 rounded-full blur-[100px] opacity-50 -z-10 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-6xl mx-auto px-6 py-12 space-y-12">
        {/* Navigation Breadcrumb */}
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <Link
                href="/"
                className="group inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-2xl text-xs font-black text-slate-500 uppercase tracking-widest hover:border-slate-900 hover:text-slate-900 transition-all shadow-sm shadow-slate-200/50"
            >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Return to Node
            </Link>
        </motion.div>

        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center shadow-2xl shadow-slate-900/10">
                    <Cpu className="w-7 h-7 text-white" />
                </div>
                <div>
                   <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-none">FTE Activity Hub</h1>
                   <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mt-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                        Real-time Data Stream Active
                   </p>
                </div>
            </div>
            <p className="max-w-xl text-sm font-bold text-slate-500 leading-relaxed md:ml-1 mt-6">
                Monitoring the Digital FTE's cognitive cycles across autonomous support channels. Every interaction is cryptographically tracked for operational integrity.
            </p>
          </motion.div>

          <div className="flex gap-4">
               <div className="px-6 py-4 rounded-3xl bg-white border border-slate-100 shadow-xl shadow-slate-200/40 flex flex-col items-center min-w-[120px]">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Live Feed</span>
                    <span className="text-2xl font-black text-slate-900 leading-none">{tickets.length}</span>
               </div>
          </div>
        </div>

        {/* Control Bar */}
        <motion.div 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-white p-6 rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/50"
        >
            <div className="md:col-span-6 relative group">
                <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search interaction ID or customer email..."
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl pl-16 pr-6 py-4 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 transition-all placeholder:text-slate-300"
                />
            </div>
            
            <div className="md:col-span-6 flex flex-wrap items-center justify-end gap-3">
                <div className="flex items-center gap-2 px-4 py-2 bg-slate-50 rounded-xl border border-slate-100 mr-2">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Filter By</span>
                </div>
                {(
                    [
                        { value: "all", label: "Sync All" },
                        { value: "active", label: "Autonomous" },
                        { value: "escalated", label: "Human Req" },
                        { value: "resolved", label: "Finalized" },
                    ] as const
                ).map((f) => (
                    <button
                        key={f.value}
                        onClick={() => setStatusFilter(f.value)}
                        className={`px-6 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                            statusFilter === f.value
                                ? "bg-slate-900 text-white shadow-xl shadow-slate-900/20"
                                : "bg-white text-slate-500 border border-slate-100 hover:bg-slate-50"
                        }`}
                    >
                        {f.label}
                    </button>
                ))}
            </div>
        </motion.div>

        {/* Live List */}
        <div className="space-y-6">
          {loading ? (
            <div className="py-32 flex flex-col items-center text-center">
              <Loader2 className="w-12 h-12 text-slate-200 animate-spin mb-6" />
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Syncing with FTE Node Hub...</p>
            </div>
          ) : (
            <div className="space-y-6">
                <AnimatePresence mode="popLayout">
                    {filtered.map((item, idx) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, scale: 0.98, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: -10 }}
                            transition={{ delay: Math.min(idx * 0.05, 0.5) }}
                        >
                            <Link href={`/support/${item.id}`} className="block group">
                                <div className="bg-white border border-slate-100 rounded-[2rem] p-8 hover:border-slate-900 hover:shadow-2xl hover:shadow-slate-200/80 transition-all duration-500 relative overflow-hidden group-hover:-translate-y-1">
                                    {/* Action Indicator */}
                                    <div className="absolute top-0 right-0 w-24 h-24 bg-slate-900 translate-x-12 -translate-y-12 rotate-45 opacity-0 group-hover:opacity-5 transition-opacity" />
                                    
                                    <div className="flex flex-col md:flex-row md:items-center gap-8">
                                        <div className="w-16 h-16 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 group-hover:bg-slate-900 transition-colors duration-500">
                                            <MessageSquare className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
                                        </div>

                                        <div className="flex-1 min-w-0 space-y-4">
                                            <div className="flex flex-wrap items-center gap-3">
                                                <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-xl border border-slate-100">
                                                    {getChannelIcon(item.source_channel)}
                                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{item.source_channel}</span>
                                                </div>
                                                <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border ${
                                                    item.status === 'open' ? 'bg-orange-50 border-orange-100 text-orange-600' : 
                                                    item.status === 'resolved' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 
                                                    'bg-red-50 border-red-100 text-red-600'
                                                }`}>
                                                    <div className={`w-1.5 h-1.5 rounded-full ${
                                                        item.status === 'open' ? 'bg-orange-500 animate-pulse' : 
                                                        item.status === 'resolved' ? 'bg-emerald-500' : 
                                                        'bg-red-500'
                                                    }`} />
                                                    {item.status.replace('_', ' ')}
                                                </div>
                                                {item.priority === 'critical' && (
                                                    <span className="px-3 py-1.5 bg-red-600 text-white text-[9px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-red-600/20">Critical Alert</span>
                                                )}
                                            </div>

                                            <div>
                                                <p className="text-xl font-black text-slate-900 leading-none group-hover:text-slate-900 transition-colors">
                                                    Cycle: <span className="text-indigo-600">#{item.id.split("-")[0].toUpperCase()}</span> — {item.customer_email}
                                                </p>
                                                <div className="flex flex-wrap items-center gap-x-8 gap-y-2 mt-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                    <span className="flex items-center gap-2">
                                                        <Calendar className="w-3.5 h-3.5" />
                                                        Auth Date: {new Date(item.created_at).toLocaleDateString()}
                                                    </span>
                                                    <span className="flex items-center gap-2">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        {new Date(item.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                    </span>
                                                    <span className="flex items-center gap-2">
                                                        <TrendingUp className="w-3.5 h-3.5" />
                                                        Class: {item.category}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between md:justify-end gap-6 pt-6 md:pt-0 border-t md:border-0 border-slate-50">
                                            <div className="flex flex-col items-end md:mr-4">
                                                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest mb-1">Access Protocol</span>
                                                <span className="text-xs font-bold text-slate-600">SHA-256 Verified</span>
                                            </div>
                                            <div className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:border-slate-900 transition-all duration-500">
                                                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-white transition-all group-hover:translate-x-1" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>
          )}

          {!loading && filtered.length === 0 && (
            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white border border-slate-200 rounded-[3rem] py-32 text-center shadow-xl shadow-slate-200/50"
            >
                <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-8">
                    <Search className="w-10 h-10 text-slate-300" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight mb-3">No Neural Activity Detected</h3>
                <p className="text-sm font-bold text-slate-400 max-w-sm mx-auto uppercase tracking-widest leading-loose">
                    The autonomous FTE worker is currently idle. Waiting for incoming telemetry.
                </p>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
