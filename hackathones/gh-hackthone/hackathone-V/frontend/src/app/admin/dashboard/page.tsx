"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Ticket, 
  CheckCircle2, 
  AlertCircle, 
  Users, 
  Zap,
  TrendingUp,
  Activity,
  ArrowUpRight,
  ShieldAlert
} from 'lucide-react';
import { useRouter } from 'next/navigation';

interface DashboardStats {
    tickets: {
        total: number;
        open: number;
        resolved: number;
        escalated: number;
    };
    users: {
        total: number;
    };
    system: {
        health: string;
        uptime: string;
    };
}

export default function DashboardPage() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

    useEffect(() => {
        const fetchStats = async () => {
            try {
                // Get token from cookie
                const cookies = document.cookie.split('; ');
                const token = cookies.find(row => row.startsWith('admin_token='))?.split('=')[1];
                
                if (!token) {
                    router.push('/admin/login');
                    return;
                }

                const response = await fetch(`${apiBase}/api/admin/stats`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });

                if (!response.ok) {
                    if (response.status === 401) router.push('/admin/login');
                    throw new Error('Failed to fetch stats');
                }

                const data = await response.json();
                setStats(data);
            } catch (e) {
                console.error(e);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [router, apiBase]);

    if (loading) return (
        <div className="h-[60vh] flex items-center justify-center">
            <Activity className="w-8 h-8 text-slate-200 animate-spin" />
        </div>
    );

    if (!stats) return null;

    const cards = [
        { label: 'Total Tickets', value: stats.tickets.total, icon: Ticket, sub: '+12% from last week', color: 'text-slate-900', bg: 'bg-slate-100' },
        { label: 'Active Support', value: stats.tickets.open, icon: AlertCircle, sub: 'Needs triage', color: 'text-orange-500', bg: 'bg-orange-50' },
        { label: 'Resolved', value: stats.tickets.resolved, icon: CheckCircle2, sub: 'Success rate: 94%', color: 'text-emerald-500', bg: 'bg-emerald-50' },
        { label: 'Escalations', value: stats.tickets.escalated, icon: ShieldAlert, sub: 'Human attention needed', color: 'text-red-500', bg: 'bg-red-50' },
    ];

    return (
        <div className="space-y-10">
            {/* Hero Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">System Overview</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-2">
                        HezziNexus Digital FTE Infrastructure Control
                    </p>
                </div>
                <div className="flex gap-3">
                    <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center gap-4">
                        <Activity className="w-5 h-5 text-green-500" />
                        <div>
                            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">Status</p>
                            <p className="text-sm font-black text-slate-900">{stats.system.health.toUpperCase()}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {cards.map((card, idx) => (
                    <motion.div
                        key={card.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="p-8 rounded-[2rem] bg-white border border-slate-200 shadow-xl shadow-slate-200/50 group cursor-default"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div className={`w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center transition-transform group-hover:scale-110 duration-500`}>
                                <card.icon className={`w-7 h-7 ${card.color}`} />
                            </div>
                            <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-slate-900 transition-colors" />
                        </div>
                        <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1">{card.label}</h3>
                        <p className={`text-4xl font-black ${card.color} tracking-tight`}>{card.value}</p>
                        <p className="text-[10px] font-bold text-slate-400 mt-4 leading-none">{card.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* AI Workforce Status */}
            <div className="p-10 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl shadow-slate-900/10 flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div className="max-w-md">
                    <div className="flex items-center gap-3 mb-6">
                        <Zap className="w-8 h-8 text-orange-400" />
                        <h2 className="text-2xl font-black tracking-tight uppercase">AI Workforce Active</h2>
                    </div>
                    <p className="text-slate-400 font-bold text-sm leading-relaxed">
                        Currently running 3 Customer Success FTEs with 99.8% triage accuracy. Support latency is optimized at 240ms per interaction.
                    </p>
                </div>
                
                <div className="flex flex-wrap gap-10">
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Users</p>
                        <p className="text-5xl font-black">{stats.users.total}</p>
                    </div>
                    <div className="space-y-1">
                        <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Global Uptime</p>
                        <p className="text-5xl font-black">{stats.system.uptime}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
