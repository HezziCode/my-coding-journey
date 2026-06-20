"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  User, 
  Mail, 
  HelpCircle, 
  AlertCircle, 
  ShieldCheck,
  Zap,
  Globe,
  FileText
} from 'lucide-react';

import { CategoryCard } from './support-form/CategoryCard';
import { PrioritySelector } from './support-form/PrioritySelector';
import { ProgressBar } from './support-form/ProgressBar';
import { SuccessScreen } from './support-form/SuccessScreen';

const CATEGORIES = [
  { id: 'general', label: 'General Question', icon: HelpCircle, description: 'Basic platform inquiries' },
  { id: 'technical', label: 'Technical Support', icon: Zap, description: 'API or registry issues' },
  { id: 'billing', label: 'Billing & Invoice', icon: ShieldCheck, description: 'Payments and subscriptions' },
  { id: 'bug_report', label: 'Report a Bug', icon: AlertCircle, description: 'Unexpected system behavior' },
  { id: 'feedback', label: 'Platform Feedback', icon: FileText, description: 'Feature suggestions' }
];

export function SupportForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    category: 'general',
    priority: 'medium',
    message: ''
  });
  
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [ticketId, setTicketId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setError(null);

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';

    try {
      // Minimal UI delay to show the progress bar transition
      await new Promise(resolve => setTimeout(resolve, 100));

      const response = await fetch(`${apiBase}/api/webhooks/support-form`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to transmit data to HezziNexus backend.');
      }

      const data = await response.json();
      const id = data.ticket_id;
      
      if (!id) throw new Error('No ticket ID returned from server.');
      
      setTicketId(id);
      setStatus('success');
    } catch (err: any) {
      console.error('Submission error:', err);
      setError(err.message || 'An unexpected error occurred.');
      setStatus('error');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const wordCount = formData.message.trim() ? formData.message.trim().split(/\s+/).length : 0;

  return (
    <div className="relative max-w-4xl mx-auto">
      <AnimatePresence mode="wait">
        {status === 'success' && ticketId ? (
          <SuccessScreen 
            ticketId={ticketId} 
            email={formData.email} 
            onReset={() => {
              setStatus('idle');
              setFormData({ name: '', email: '', subject: '', category: 'general', priority: 'medium', message: '' });
            }} 
          />
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="p-8 sm:p-12 rounded-[2.5rem] bg-white border border-slate-200 shadow-2xl shadow-slate-200/60"
          >
              {error && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mb-8 p-4 rounded-2xl bg-red-50 border border-red-200 text-red-600 text-sm flex items-start gap-3"
                >
                  <AlertCircle className="w-5 h-5 flex-shrink-0" />
                  <p className="font-semibold">{error}</p>
                </motion.div>
              )}

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
                <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-[1.25rem] bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                    <Globe className="w-8 h-8 text-white" />
                    </div>
                    <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Support Portal</h1>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Digital FTE Infrastructure</p>
                    </div>
                </div>
                <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-slate-50 border border-slate-100">
                    <div className="flex -space-x-2">
                        {[1,2,3].map(i => (
                            <div key={i} className="w-7 h-7 rounded-full border-2 border-white bg-orange-100 flex items-center justify-center text-[8px] font-black text-orange-600 shadow-sm">AI</div>
                        ))}
                    </div>
                    <span className="text-xs font-bold text-slate-600 uppercase tracking-widest">3 Agents Active</span>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-10">
                {/* 1. Identity */}
                <div className="space-y-4">
                  <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">1. Your Identity</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <div className="relative flex items-center group">
                            <User className="absolute left-5 w-5 h-5 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                disabled={status === 'submitting'}
                                className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none text-slate-900 font-bold placeholder:text-slate-300 transition-all"
                                placeholder="Full Name"
                            />
                        </div>
                    </div>
                    
                    <div className="space-y-2">
                        <div className="relative flex items-center group">
                            <Mail className="absolute left-5 w-5 h-5 text-slate-400 group-focus-within:text-orange-500 transition-colors" />
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                disabled={status === 'submitting'}
                                className="w-full pl-14 pr-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none text-slate-900 font-bold placeholder:text-slate-300 transition-all"
                                placeholder="Email Address"
                            />
                        </div>
                    </div>
                  </div>
                </div>

                {/* 2. Category */}
                <div className="space-y-5">
                    <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">2. Select Category</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CATEGORIES.map(cat => (
                            <CategoryCard 
                                key={cat.id}
                                id={cat.id}
                                label={cat.label}
                                description={cat.description}
                                icon={cat.icon}
                                selected={formData.category === cat.id}
                                onClick={() => setFormData(p => ({ ...p, category: cat.id }))}
                            />
                        ))}
                    </div>
                </div>

                {/* 3. Details */}
                <div className="space-y-5">
                    <h2 className="text-xs font-black text-slate-400 uppercase tracking-[0.2em] ml-1">3. Request Details</h2>
                    <input
                        type="text"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        disabled={status === 'submitting'}
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none text-slate-900 font-bold placeholder:text-slate-300 transition-all"
                        placeholder="Subject Line"
                    />
                    
                    <div className="pt-2">
                        <PrioritySelector 
                            value={formData.priority}
                            onChange={(val) => setFormData(p => ({ ...p, priority: val }))}
                        />
                    </div>

                    <div className="space-y-2 relative">
                        <textarea
                            name="message"
                            required
                            value={formData.message}
                            onChange={handleChange}
                            disabled={status === 'submitting'}
                            rows={6}
                            className="w-full px-6 py-5 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:ring-4 focus:ring-orange-500/10 focus:border-orange-500 outline-none text-slate-900 font-medium placeholder:text-slate-300 transition-all resize-none"
                            placeholder="Describe your issue in detail. The more info, the faster our FTE can solve it!"
                        />
                        <div className="flex justify-between items-center px-2">
                            <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-orange-500">
                                <Zap className="w-3 h-3" />
                                <span>AI Optimized</span>
                            </div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                {wordCount} words | {formData.message.length} chars
                            </div>
                        </div>
                    </div>
                </div>

                {status === 'submitting' ? (
                    <ProgressBar isSubmitting={true} />
                ) : (
                    <motion.button
                        whileHover={{ scale: 1.01, y: -2 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full py-5 rounded-[1.25rem] bg-slate-900 hover:bg-black text-white font-black text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-slate-900/10 uppercase tracking-widest"
                    >
                        <span>Initialize AI Support</span>
                        <Send className="w-5 h-5" />
                    </motion.button>
                )}
              </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
