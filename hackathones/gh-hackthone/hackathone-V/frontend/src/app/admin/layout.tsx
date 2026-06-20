"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Ticket, 
  Users, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  ChevronRight,
  ShieldCheck,
  Globe
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_ITEMS = [
  { label: 'Overview', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Tickets', href: '/admin/tickets', icon: Ticket },
  { label: 'Customers', href: '/admin/users', icon: Users },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  // Simple auth check bypass for login page
  if (pathname === '/admin/login') return <>{children}</>;

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex text-slate-900 overflow-x-hidden">
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-slate-900/50 z-40 md:hidden backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        initial={false}
        animate={{ 
          width: isSidebarOpen ? 280 : 80, 
          x: isSidebarOpen ? 0 : (typeof window !== 'undefined' && window.innerWidth < 768 ? -80 : 0) 
        }}
        className={`fixed inset-y-0 left-0 bg-white border-r border-slate-200 z-50 flex flex-col transition-all duration-300 ease-in-out ${!isSidebarOpen ? 'max-md:-translate-x-full' : ''}`}
      >
        {/* Logo Section */}
        <div className="h-20 flex items-center px-6 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            {isSidebarOpen && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col"
              >
                <span className="text-sm font-black tracking-tight leading-none">HezziNexus</span>
                <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest mt-1">Admin Panel</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div className={`flex items-center gap-3 px-4 py-3.5 rounded-2xl transition-all group ${
                  isActive 
                  ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/10' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}>
                  <item.icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-orange-400' : 'group-hover:text-slate-900'}`} />
                  {isSidebarOpen && (
                    <motion.span 
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="text-sm font-bold truncate"
                    >
                        {item.label}
                    </motion.span>
                  )}
                  {isActive && isSidebarOpen && (
                    <motion.div layoutId="active" className="ml-auto">
                        <ChevronRight className="w-4 h-4 opacity-50" />
                    </motion.div>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-4 mt-auto border-t border-slate-50">
            <button 
                onClick={() => {
                  // Logout logic here
                  document.cookie = "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:01 GMT;";
                  router.push('/');
                }}
                className={`flex items-center gap-3 px-4 py-3.5 w-full rounded-2xl text-red-500 hover:bg-red-50 transition-all font-bold group`}
            >
                <LogOut className="w-5 h-5 flex-shrink-0 group-hover:scale-110 transition-transform" />
                {isSidebarOpen && <span className="text-sm">Log Out</span>}
            </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className={`flex-1 min-w-0 transition-all duration-300 ${isSidebarOpen ? 'md:ml-[280px]' : 'md:ml-[80px]'} ml-0`}>
        {/* Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 px-6 md:px-8 flex items-center justify-between">
          <button 
            onClick={() => setSidebarOpen(!isSidebarOpen)}
            className="p-2 rounded-xl hover:bg-slate-100 text-slate-500 transition-colors"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="flex items-center gap-6">
            <div className="flex flex-col items-end mr-2">
                <span className="text-xs font-bold text-slate-900">Master Admin</span>
                <span className="text-[10px] text-green-500 font-bold uppercase tracking-wider">Session Active</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center text-white font-black text-xs">
              AD
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
