"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface PriorityOption {
    value: string;
    label: string;
    description: string;
    color: string;
}

const PRIORITIES: PriorityOption[] = [
    { value: 'low', label: 'Low', description: 'Non-urgent query', color: 'bg-emerald-500' },
    { value: 'medium', label: 'Medium', description: 'Standard response', color: 'bg-orange-500' },
    { value: 'high', label: 'High', description: 'Urgent assistance', color: 'bg-red-500' }
];

interface PrioritySelectorProps {
    value: string;
    onChange: (value: string) => void;
}

export function PrioritySelector({ value, onChange }: PrioritySelectorProps) {
    return (
        <div className="grid grid-cols-3 gap-3">
            {PRIORITIES.map((pri) => (
                <motion.button
                    key={pri.value}
                    type="button"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onChange(pri.value)}
                    className={`flex flex-col items-center p-3 rounded-2xl border-2 transition-all ${
                        value === pri.value 
                        ? `border-slate-800 bg-white shadow-md` 
                        : 'border-slate-100 bg-slate-50/50 hover:border-slate-200 hover:bg-white'
                    }`}
                >
                    <div className={`w-3 h-3 rounded-full mb-3 ${pri.color} ${value === pri.value ? 'animate-pulse' : ''}`} />
                    <span className={`text-xs font-bold mb-1 ${value === pri.value ? 'text-slate-900' : 'text-slate-500'}`}>
                        {pri.label}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium hidden sm:block">
                        {pri.description}
                    </span>
                </motion.button>
            ))}
        </div>
    );
}
