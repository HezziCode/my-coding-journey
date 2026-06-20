"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Search, 
  Filter, 
  MoreHorizontal, 
  Eye, 
  Trash2, 
  CheckCircle2, 
  ShieldAlert,
  Loader2,
  Calendar,
  User,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConfirmationDialog } from '@/components/ui/confirmation-modal';

interface Ticket {
    id: string;
    status: string;
    priority: string;
    category: string;
    created_at: string;
    customer_email: string;
    customer_name: string;
}

interface Pagination {
    page: number;
    limit: number;
    total: number;
    pages: number;
}

export default function TicketManager() {
    const [tickets, setTickets] = useState<Ticket[]>([]);
    const [pagination, setPagination] = useState<Pagination | null>(null);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [statusFilter, setStatusFilter] = useState('');
    
    // Modal State
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, ticketId: '' });
    const [isDeleting, setIsDeleting] = useState(false);

    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

    const fetchTickets = async () => {
        setLoading(true);
        try {
            const cookies = document.cookie.split('; ');
            const token = cookies.find(row => row.startsWith('admin_token='))?.split('=')[1];
            
            const response = await fetch(`${apiBase}/api/tickets/admin/list?page=${page}&limit=10`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) throw new Error('Failed to fetch tickets');

            const data = await response.json();
            setTickets(data.data);
            setPagination(data.pagination);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTickets();
    }, [page]);

    const handleUpdateStatus = async (id: string, newStatus: string) => {
        try {
            const cookies = document.cookie.split('; ');
            const token = cookies.find(row => row.startsWith('admin_token='))?.split('=')[1];
            
            await fetch(`${apiBase}/api/tickets/${id}`, {
                method: 'PATCH',
                headers: { 
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ status: newStatus })
            });

            // Refresh
            fetchTickets();
        } catch (e) {
            console.error(e);
        }
    };

    const handleDelete = async () => {
        if (!deleteModal.ticketId) return;
        setIsDeleting(true);
        try {
            const cookies = document.cookie.split('; ');
            const token = cookies.find(row => row.startsWith('admin_token='))?.split('=')[1];
            
            await fetch(`${apiBase}/api/tickets/${deleteModal.ticketId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            // Refresh
            fetchTickets();
            setDeleteModal({ isOpen: false, ticketId: '' });
        } catch (e) {
            console.error(e);
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Ticket Repository</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">
                        Managing {pagination?.total || 0} customer interaction records
                    </p>
                </div>
                
                <div className="flex items-center gap-3 w-full md:w-auto">
                    <div className="relative group flex-1 md:flex-none">
                        <Search className="absolute left-4 w-4 h-4 text-slate-400 group-focus-within:text-slate-900 transition-colors top-1/2 -translate-y-1/2" />
                        <input 
                            type="text"
                            placeholder="Search tickets..."
                            className="pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-4 focus:ring-slate-900/5 focus:border-slate-900 outline-none text-sm transition-all w-full md:w-64 shadow-sm"
                        />
                    </div>
                    <button className="p-3 bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 transition-colors text-slate-500 shadow-sm flex items-center gap-2">
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Table Container */}
            <div className="bg-white rounded-[2.5rem] border border-slate-200 shadow-xl shadow-slate-200/50 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-slate-50">
                                <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Identity</th>
                                <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Category</th>
                                <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                                <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Priority</th>
                                <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 whitespace-nowrap">Created</th>
                                <th className="px-4 md:px-8 py-4 md:py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {loading ? (
                                <tr>
                                    <td colSpan={6} className="py-20 text-center">
                                        <Loader2 className="w-8 h-8 text-slate-200 animate-spin mx-auto" />
                                    </td>
                                </tr>
                            ) : tickets.map((t) => (
                                <tr key={t.id} className="hover:bg-slate-50/50 transition-colors group">
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <div className="flex items-center gap-3 min-w-[150px]">
                                            <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 font-bold text-xs flex-shrink-0">
                                                {t.customer_name?.[0]?.toUpperCase() || 'U'}
                                            </div>
                                            <div className="min-w-0">
                                                <p className="text-sm font-black text-slate-900 leading-none truncate">{t.customer_name || 'Unknown'}</p>
                                                <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-tight truncate">{t.customer_email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <span className="px-3 py-1.5 rounded-xl bg-slate-100 text-[10px] font-black text-slate-600 uppercase tracking-widest border border-slate-200 whitespace-nowrap">
                                            {t.category.replace('_', ' ')}
                                        </span>
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <div className={`flex items-center gap-2 text-[10px] font-black uppercase tracking-widest whitespace-nowrap ${
                                            t.status === 'open' ? 'text-orange-500' : t.status === 'resolved' ? 'text-emerald-500' : 'text-red-500'
                                        }`}>
                                            <div className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                                                t.status === 'open' ? 'bg-orange-500 animate-pulse' : t.status === 'resolved' ? 'bg-emerald-500' : 'bg-red-500'
                                            }`} />
                                            {t.status}
                                        </div>
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <div className={`text-[10px] font-black uppercase tracking-widest ${
                                            t.priority === 'high' ? 'text-red-400' : t.priority === 'medium' ? 'text-orange-400' : 'text-slate-400'
                                        }`}>
                                            {t.priority}
                                        </div>
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6 text-xs text-slate-500 font-bold uppercase whitespace-nowrap">
                                        {new Date(t.created_at).toLocaleDateString()}
                                    </td>
                                    <td className="px-4 md:px-8 py-4 md:py-6">
                                        <div className="flex items-center justify-end gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity">
                                            <Link 
                                                href={`/support/${t.id}`}
                                                title="View Conversation"
                                                className="p-2 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-colors"
                                            >
                                                <Eye className="w-4 h-4" />
                                            </Link>
                                            <button 
                                                onClick={() => handleUpdateStatus(t.id, 'resolved')}
                                                title="Resolve Ticket"
                                                className="p-2 rounded-xl bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-colors"
                                            >
                                                <CheckCircle2 className="w-4 h-4" />
                                            </button>
                                            <button 
                                                onClick={() => handleUpdateStatus(t.id, 'escalated')}
                                                title="Escalate Ticket"
                                                className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
                                            >
                                                <ShieldAlert className="w-4 h-4" />
                                            </button>
                                            <button 
                                                onClick={() => setDeleteModal({ isOpen: true, ticketId: t.id })}
                                                className="p-2 rounded-xl bg-slate-50 text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                {pagination && (
                    <div className="px-4 md:px-8 py-4 md:py-6 border-t border-slate-50 flex items-center justify-between">
                        <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-widest">
                            Page {pagination.page} / {Math.max(1, pagination.pages)}
                        </p>
                        <div className="flex gap-2">
                            <button 
                                onClick={() => setPage(p => Math.max(1, p - 1))}
                                disabled={page <= 1}
                                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-30 transition-all font-bold"
                            >
                                <ChevronLeft className="w-4 h-4" />
                            </button>
                            <button 
                                onClick={() => setPage(p => Math.min(Math.max(1, pagination.pages), p + 1))}
                                disabled={page >= pagination.pages || pagination.pages === 0}
                                className="p-2 rounded-xl border border-slate-200 hover:bg-slate-50 disabled:opacity-30 transition-all font-bold"
                            >
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                )}
            </div>

            <ConfirmationDialog 
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ isOpen: false, ticketId: '' })}
                onConfirm={handleDelete}
                title="Delete Ticket?"
                description="This action will permanently remove this customer support ticket from the repository. This cannot be undone."
                confirmText="Purge Record"
                isLoading={isDeleting}
            />
        </div>
    );
}
