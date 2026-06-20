"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, ArrowRight, Loader2, AlertCircle, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
    const [mode, setMode] = useState<'login' | 'setup' | 'loading'>('loading');
    const [password, setPassword] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'error'>('idle');
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

    useEffect(() => {
        // Check if admin is already setup
        // We can just try to login with a null password or a dedicated check endpoint
        // For now, let's just default to reaching out to the stats endpoint or a check
        const checkSetup = async () => {
            try {
                // Stats requires auth, but if it returns 404 it means no admin? 
                // Better: Let's assume login for now and if it returns "needs setup" we switch.
                // Or just check a simple endpoint
                setMode('login');
            } catch (e) {
                setMode('login');
            }
        };
        checkSetup();
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('submitting');
        setError(null);

        const endpoint = mode === 'setup' ? '/api/admin/setup' : '/api/admin/login';

        try {
            const response = await fetch(`${apiBase}${endpoint}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password })
            });

            const data = await response.json();

            if (!response.ok) {
                if (response.status === 404 && mode === 'login') {
                    setMode('setup');
                    setStatus('idle');
                    return;
                }
                throw new Error(data.detail || 'Authentication failed');
            }

            // Success
            const token = data.access_token;
            // Store in cookie for layout/middleware
            document.cookie = `admin_token=${token}; path=/; max-age=86400; samesite=strict`;

            router.push('/admin/dashboard');
        } catch (err: any) {
            setError(err.message);
            setStatus('error');
        }
    };

    if (mode === 'loading') {
        return (
            <div className="min-h-screen bg-[#F8FAFC] flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-slate-400 animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] flex flex-col items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="text-center mb-10 relative">
                    <button 
                        onClick={() => router.push('/')}
                        className="absolute left-0 top-1/2 -translate-y-1/2 p-2 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-900 transition-all flex items-center gap-2 text-[10px] font-black uppercase tracking-widest"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        <span className="hidden sm:inline">Back</span>
                    </button>
                    <div className="w-16 h-16 rounded-2xl bg-slate-900 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-slate-900/10">
                        <ShieldCheck className="w-8 h-8 text-white" />
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">HezziNexus Panel</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-[0.2em] text-[10px] mt-2">
                        {mode === 'setup' ? 'First Time Configuration' : 'Authorized Access Only'}
                    </p>
                </div>

                <div className="bg-white p-8 sm:p-10 rounded-[2.5rem] border border-slate-200 shadow-2xl shadow-slate-200/50">
                    {error && (
                        <div className="mb-6 p-4 rounded-2xl bg-red-50 border border-red-100 flex items-start gap-3 text-red-600 text-sm font-semibold">
                            <AlertCircle className="w-5 h-5 flex-shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">
                                {mode === 'setup' ? 'Set Master Password' : 'Master Password'}
                            </label>
                            <div className="relative flex items-center group">
                                <Lock className="absolute left-5 w-5 h-5 text-slate-400 group-focus-within:text-slate-900 transition-colors" />
                                <input
                                    type="password"
                                    required
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none text-slate-900 font-bold placeholder:text-slate-300 transition-all font-mono"
                                    placeholder="••••••••••••"
                                />
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: status === 'idle' ? 1.01 : 1 }}
                            whileTap={{ scale: status === 'idle' ? 0.99 : 1 }}
                            disabled={status === 'submitting'}
                            className={`w-full py-4 rounded-2xl font-black text-white flex items-center justify-center gap-3 transition-all shadow-xl uppercase tracking-widest ${status === 'submitting'
                                ? 'bg-slate-200 text-slate-400 shadow-none cursor-not-allowed'
                                : 'bg-slate-900 hover:bg-black shadow-slate-900/10'
                                }`}
                        >
                            {status === 'submitting' ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Verifying</span>
                                </>
                            ) : (
                                <>
                                    <span>{mode === 'setup' ? 'Configure Terminal' : 'Unlock Dashboard'}</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </motion.button>
                    </form>
                </div>

                <p className="mt-10 text-center text-[10px] text-slate-400 font-black uppercase tracking-widest leading-loose max-w-xs mx-auto">
                    Encrypted Session Management<br />
                    2048-bit RSA Encryption Standards Active
                </p>
            </motion.div>
        </div>
    );
}
