"use client";

import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Mail, 
  Trash2, 
  AlertTriangle,
  Loader2,
  Phone,
  Calendar,
  Ticket
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { ConfirmationDialog } from '@/components/ui/confirmation-modal';

interface UserSummary {
    id: string;
    name: string;
    email: string;
    phone: string;
    total_tickets: number;
    created_at: string;
}

export default function UserManager() {
    const [users, setUsers] = useState<UserSummary[]>([]);
    const [loading, setLoading] = useState(true);
    const apiBase = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

    // Modal State
    const [deleteModal, setDeleteModal] = useState({ isOpen: false, userId: '', userName: '' });
    const [isDeleting, setIsDeleting] = useState(false);

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const cookies = document.cookie.split('; ');
            const token = cookies.find(row => row.startsWith('admin_token='))?.split('=')[1];
            
            const response = await fetch(`${apiBase}/api/admin/users/`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) throw new Error('Failed to fetch users');

            const data = await response.json();
            setUsers(data);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDeleteUser = async () => {
        if (!deleteModal.userId) return;
        
        setIsDeleting(true);
        try {
            const cookies = document.cookie.split('; ');
            const token = cookies.find(row => row.startsWith('admin_token='))?.split('=')[1];
            
            await fetch(`${apiBase}/api/admin/users/${deleteModal.userId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            setDeleteModal({ isOpen: false, userId: '', userName: '' });
            fetchUsers();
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
                    <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">Customer Directory</h1>
                    <p className="text-slate-500 font-bold uppercase tracking-widest text-[10px] mt-2">
                        Managing {users.length} unique identities across global channels
                    </p>
                </div>
            </div>

            {/* Warning Banner */}
            <div className="p-4 md:p-6 rounded-2xl md:rounded-3xl bg-red-50 border border-red-100 flex items-start gap-3 md:gap-4 flex-col sm:flex-row">
                <AlertTriangle className="w-5 h-5 md:w-6 md:h-6 text-red-500 flex-shrink-0 mt-0.5 hidden sm:block" />
                <div>
                    <div className="flex items-center gap-2 mb-1 sm:mb-0">
                        <AlertTriangle className="w-4 h-4 text-red-500 sm:hidden" />
                        <h3 className="text-xs md:text-sm font-black text-red-900 uppercase tracking-tight">Safety Protocol Active</h3>
                    </div>
                    <p className="text-[10px] md:text-xs text-red-700/80 font-bold mt-1 leading-relaxed">
                        Deletion operations in this terminal are permanent and irreversible. Ensure all GDPR/SOC2 compliance protocols are followed before purging customer records.
                    </p>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {loading ? (
                    <div className="col-span-full py-20 text-center">
                        <Loader2 className="w-8 h-8 text-slate-200 animate-spin mx-auto" />
                    </div>
                ) : users.map((user) => (
                    <motion.div 
                        key={user.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="p-6 md:p-8 rounded-[2rem] md:rounded-[2.5rem] bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col group hover:border-slate-300 transition-all"
                    >
                        <div className="flex items-center gap-3 md:gap-4 mb-6 md:mb-8">
                            <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl md:rounded-[1.25rem] bg-slate-900 flex items-center justify-center text-white text-lg md:text-xl font-black shadow-lg shadow-slate-900/10 transition-transform group-hover:scale-105 flex-shrink-0">
                                {user.name?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <div className="min-w-0">
                                <h3 className="text-lg md:text-xl font-black text-slate-900 tracking-tight truncate">{user.name || 'Anonymous User'}</h3>
                                <p className="text-[10px] md:text-xs font-bold text-slate-400 uppercase tracking-tight mt-0.5 md:mt-1 truncate">{user.email || 'No Email'}</p>
                            </div>
                        </div>

                        <div className="space-y-3 md:space-y-4 mb-6 md:mb-8 flex-1">
                            <div className="flex items-center gap-3 text-slate-500">
                                <Phone className="w-4 h-4 flex-shrink-0" />
                                <span className="text-[10px] md:text-xs font-bold tracking-tight truncate">{user.phone || 'No Phone Registered'}</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-500">
                                <Ticket className="w-4 h-4 flex-shrink-0" />
                                <span className="text-[10px] md:text-xs font-bold tracking-tight">{user.total_tickets} Support Tickets Created</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-500">
                                <Calendar className="w-4 h-4 flex-shrink-0" />
                                <span className="text-[10px] md:text-xs font-bold tracking-tight">Joined {new Date(user.created_at).toLocaleDateString()}</span>
                            </div>
                        </div>

                        <div className="pt-4 md:pt-6 border-t border-slate-50">
                            <button 
                                onClick={() => setDeleteModal({ isOpen: true, userId: user.id, userName: user.name })}
                                className="w-full py-3 rounded-xl md:rounded-2xl bg-white border border-slate-100 hover:bg-red-50 hover:border-red-100 hover:text-red-600 text-slate-400 transition-all font-black text-[10px] uppercase tracking-widest flex items-center justify-center gap-2 md:gap-3 group-hover:shadow-sm"
                            >
                                <Trash2 className="w-4 h-4" />
                                Permanent Data Purge
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>

            <ConfirmationDialog 
                isOpen={deleteModal.isOpen}
                onClose={() => setDeleteModal({ isOpen: false, userId: '', userName: '' })}
                onConfirm={handleDeleteUser}
                title="Permanent Data Purge?"
                description={`You are about to permanently delete "${deleteModal.userName}". This will erase all associated conversations, messages, and support tickets. This action is irreversible.`}
                confirmText="Confirm Purge"
                isLoading={isDeleting}
            />
        </div>
    );
}
