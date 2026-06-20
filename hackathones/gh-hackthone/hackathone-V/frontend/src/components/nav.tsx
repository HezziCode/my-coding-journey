"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  LayoutDashboard,
  Search,
  Bot,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/dashboard", label: "Admin Panel", icon: ShieldCheck },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden md:flex flex-col h-screen sticky top-0 bg-white border-r border-slate-200 z-40 transition-all duration-300 shadow-sm animate-in fade-in duration-500",
        collapsed ? "w-[72px]" : "w-[260px]"
      )}
    >
      {/* Logo */}
      <Link 
        href="/" 
        className="flex items-center gap-3 px-4 h-16 border-b border-slate-200 bg-slate-50/50 group hover:bg-orange-50/50 transition-colors"
      >
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-orange-500 shrink-0 shadow-sm group-hover:scale-110 transition-transform duration-300">
          <Bot className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-slate-900 tracking-tight group-hover:text-orange-600 transition-colors">
            HezziNexus
          </span>
        )}
      </Link>

      {/* Nav Items */}
      <nav className="flex-1 py-6 px-3 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href ||
            (item.href !== "/" && pathname.startsWith(item.href));

          return (
            <Link key={item.href} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-semibold transition-all duration-200 group relative",
                  isActive
                    ? "bg-orange-100 text-orange-600 border-l-4 border-orange-500 shadow-sm pl-2"
                    : "text-slate-500 hover:text-orange-600 hover:bg-orange-50 hover:translate-x-1"
                )}
              >
                <item.icon 
                  className={cn(
                    "w-5 h-5 shrink-0 transition-transform duration-300 group-hover:rotate-6",
                    isActive ? "text-orange-500" : "text-slate-400 group-hover:text-orange-500"
                  )} 
                />
                {!collapsed && <span>{item.label}</span>}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div className="p-4 border-t border-slate-200 bg-slate-50/50">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-slate-500 hover:text-orange-600 hover:bg-orange-50 transition-all duration-200 hover:scale-105"
        >
          {collapsed ? (
            <ChevronRight className="w-5 h-5" />
          ) : (
            <>
              <ChevronLeft className="w-5 h-5" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 shadow-sm">
        <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform group">
          <div className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-slate-900 tracking-tight">
            HezziNexus
          </span>
        </Link>
        <button 
          onClick={() => setOpen(!open)} 
          className="p-2 text-slate-500 hover:text-orange-600 transition-colors bg-slate-50 rounded-lg border border-slate-200"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden fixed inset-x-0 top-16 z-40 bg-white border-b border-slate-200 p-4 space-y-2 shadow-lg animate-in slide-in-from-top-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(item.href));
              
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
              >
                <div
                  className={cn(
                    "flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-semibold transition-all duration-200",
                    isActive
                      ? "bg-orange-100 text-orange-600 border-l-4 border-orange-500 shadow-sm pl-3"
                      : "text-slate-500 hover:bg-orange-50 hover:text-orange-600 active:scale-95"
                  )}
                >
                  <item.icon className={cn("w-5 h-5", isActive ? "text-orange-500" : "text-slate-400")} />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {/* Bottom spacer for mobile */}
      <div className="md:hidden h-16" />
    </>
  );
}
