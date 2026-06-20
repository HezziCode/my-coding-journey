"use client";

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Clock, ShieldCheck, HelpCircle } from 'lucide-react';
import { SupportForm } from '@/components/support-form';

export default function SupportPage() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-orange-500/30 selection:text-orange-900">
            {/* Top Navigation */}
            <div className="max-w-6xl mx-auto px-4 py-8 flex items-center justify-between">
                <Link
                    href="/"
                    className="group flex items-center gap-2 py-2 px-4 rounded-full bg-white border border-slate-200 hover:border-orange-500/30 transition-all shadow-sm"
                >
                    <ArrowLeft className="w-4 h-4 text-slate-500 group-hover:text-orange-500 transition-all" />
                    <span className="text-sm font-semibold text-slate-600 group-hover:text-slate-900">Return Home</span>
                </Link>

                <div className="flex items-center gap-4">
                    <Link
                        href="/support/track"
                        className="px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-700 rounded-2xl transition-all shadow-sm font-semibold border border-slate-200"
                    >
                        Track Ticket
                    </Link>
                    <div className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-orange-50 border border-orange-100">
                        <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                        <span className="text-xs font-bold text-orange-600 uppercase tracking-wide">FTE Online</span>
                    </div>
                </div>
            </div>

            {/* Hero Text */}
            <div className="max-w-4xl mx-auto pt-12 pb-16 px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center justify-center mb-6 px-4 py-1.5 rounded-full bg-orange-100/50 border border-orange-200 text-xs font-bold text-orange-600 uppercase tracking-widest"
                >
                    HezziNexus Support
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter leading-[0.9]"
                >
                    Direct Support <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-orange-600 to-orange-400">
                        Powered by AI.
                    </span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-lg text-slate-600 max-w-2xl mx-auto font-medium leading-relaxed"
                >
                    Our Digital FTEs are online 24/7. Experience zero-latency problem solving with instant, accurate resolutions.
                </motion.p>
            </div>

            {/* Feature Cards Before Form */}
            <div className="max-w-5xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0">
                        <Clock className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 mb-1">Instant Triage</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">Incoming requests analyzed and categorized instantly.</p>
                    </div>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 mb-1">Encrypted & Secure</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">End-to-end encryption for all support data.</p>
                    </div>
                </div>
                <div className="p-6 rounded-3xl bg-white border border-slate-200 shadow-sm flex items-start gap-4 hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                    <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center shrink-0">
                        <HelpCircle className="w-6 h-6 text-orange-500" />
                    </div>
                    <div>
                        <h3 className="font-bold text-slate-900 mb-1">Knowledge Aware</h3>
                        <p className="text-slate-600 text-sm leading-relaxed">Direct connection to the live product documentation.</p>
                    </div>
                </div>
            </div>

            {/* Main Form Section */}
            <div className="pb-40 px-4">
                <SupportForm />
            </div>

            {/* Soft decorative blur */}
            <div className="fixed bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-orange-50/80 to-transparent pointer-events-none -z-10" />
        </div>
    );
}
