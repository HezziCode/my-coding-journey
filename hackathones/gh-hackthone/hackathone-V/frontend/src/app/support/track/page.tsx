"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Search, ArrowLeft, Ticket, ArrowRight, AlertCircle } from "lucide-react";
import { AnimatedBackground } from "@/components/animated-background";

export default function TrackTicketPage() {
  const [ticketId, setTicketId] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!ticketId.trim()) {
      setError("Please enter a Ticket ID");
      return;
    }

    const trimmed = ticketId.trim();

    // Accept full UUID directly from backend
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    if (uuidRegex.test(trimmed)) {
      router.push(`/support/${trimmed}`);
      return;
    }

    if (trimmed.length < 6) {
      setError("Invalid Ticket ID — please check the ID from your confirmation.");
      return;
    }

    // Fallback: navigate with raw input as-is
    router.push(`/support/${trimmed}`);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 animate-in fade-in duration-500 selection:bg-orange-500/30 selection:text-orange-900">
      {/* Header */}
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <Link
            href="/support"
            className="group flex items-center gap-2 py-2 px-4 rounded-full bg-white border border-slate-200 hover:border-orange-500/30 transition-all shadow-sm"
          >
            <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-orange-500 transition-all" />
            <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900">Back</span>
          </Link>
          <h1 className="text-lg font-bold text-slate-900">Track Your Ticket</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-2xl mx-auto px-4 py-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-3xl bg-orange-50 border border-orange-100 flex items-center justify-center shadow-sm hover:scale-105 transition-transform duration-200">
            <Ticket className="w-10 h-10 text-orange-500" />
          </div>
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Find Your Support Ticket
          </h2>
          <p className="text-lg text-slate-600 font-medium">
            Enter your HezziCode Ticket ID to view status and conversation
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          onSubmit={handleSubmit}
          className="space-y-6 bg-white p-8 md:p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100"
        >
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-slate-400" />
            </div>
          <input
              type="text"
              value={ticketId}
              onChange={(e) => setTicketId(e.target.value)}
              placeholder="Paste your Ticket ID here"
              className="w-full pl-14 pr-4 py-5 bg-slate-50 border-2 border-slate-200 rounded-2xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-orange-500 focus:bg-white transition-all text-base font-mono shadow-sm"
            />
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="flex items-center gap-2 text-red-600 text-sm font-medium p-4 bg-red-50 rounded-xl border border-red-200"
            >
              <AlertCircle className="w-5 h-5" />
              {error}
            </motion.div>
          )}

          <button
            type="submit"
            className="w-full py-5 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white rounded-2xl font-bold text-lg shadow-[0_8px_20px_rgba(249,115,22,0.25)] hover:shadow-[0_12px_25px_rgba(249,115,22,0.35)] transition-all flex items-center justify-center gap-2 group hover:-translate-y-1 duration-300"
          >
            Track Ticket
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.form>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mt-12 pt-8 border-t border-slate-200"
        >
          <p className="text-center text-slate-500 font-semibold text-sm mb-6 uppercase tracking-widest">Common Actions</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/support"
              className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-600 font-semibold rounded-xl transition-all shadow-sm hover:shadow-md"
            >
              Create New Ticket
            </Link>
            <Link
              href="/"
              className="px-6 py-3 bg-white border border-slate-200 hover:bg-slate-50 hover:border-slate-300 text-slate-600 font-semibold rounded-xl transition-all shadow-sm hover:shadow-md"
            >
              Back to Home
            </Link>
          </div>
        </motion.div>
      </main>
      
      {/* Soft decorative blur */}
      <div className="fixed bottom-0 left-0 w-full h-[600px] bg-gradient-to-t from-orange-50/50 to-transparent pointer-events-none -z-10" />
    </div>
  );
}
