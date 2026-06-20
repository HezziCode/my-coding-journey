"use client";

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Copy, Check, ExternalLink, RefreshCw, Mail } from 'lucide-react';
import Link from 'next/link';

interface SuccessScreenProps {
    ticketId: string;
    email: string;
    onReset: () => void;
}

export function SuccessScreen({ ticketId, email, onReset }: SuccessScreenProps) {
    const [copied, setCopied] = useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(ticketId);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 sm:p-12 text-center rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50"
        >
            <div className="relative mb-8 mx-auto w-24 h-24">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
                    className="w-full h-full rounded-full bg-green-50 flex items-center justify-center"
                >
                    <CheckCircle2 className="w-12 h-12 text-green-500" />
                </motion.div>
                <div className="absolute -inset-2 bg-green-500/10 rounded-full animate-ping opacity-50" />
            </div>

            <h2 className="text-3xl font-extrabold text-slate-900 mb-2 tracking-tight">Ticket Created!</h2>
            <p className="text-slate-500 font-medium mb-10 max-w-sm mx-auto">
                Our Digital FTE is processing your request. You will receive a summary shortly.
            </p>

            <div className="space-y-4 mb-10">
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 shadow-sm relative group">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Tracking Reference</p>
                    <div className="flex items-center justify-center gap-3">
                        <code className="text-2xl font-mono font-bold text-slate-900 tracking-wider">
                            {ticketId}
                        </code>
                        <button 
                            onClick={copyToClipboard}
                            className={`p-2 rounded-lg transition-all ${
                                copied ? 'bg-green-500 text-white' : 'bg-white border border-slate-200 text-slate-400 hover:text-orange-500 hover:border-orange-200'
                            }`}
                        >
                            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] text-slate-400 font-bold uppercase">Sent To</p>
                            <p className="text-xs font-bold text-slate-900 truncate max-w-[120px]">{email}</p>
                        </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center text-orange-500">
                            <RefreshCw className="w-5 h-5 animate-spin-slow" />
                        </div>
                        <div className="text-left">
                            <p className="text-[10px] text-slate-400 font-bold uppercase">Estimated Wait</p>
                            <p className="text-xs font-bold text-slate-900">2-5 Minutes</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                    href={`/support/${ticketId}`}
                    className="flex-1 px-8 py-4 bg-slate-900 hover:bg-black text-white rounded-2xl font-bold transition-all shadow-lg flex items-center justify-center gap-2 hover:-translate-y-1"
                >
                    Track Status
                    <ExternalLink className="w-4 h-4" />
                </Link>
                <button
                    onClick={onReset}
                    className="flex-1 px-8 py-4 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-2xl font-bold transition-colors shadow-sm"
                >
                    Submit New
                </button>
            </div>
        </motion.div>
    );
}
