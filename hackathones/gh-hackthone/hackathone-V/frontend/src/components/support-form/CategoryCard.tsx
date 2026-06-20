"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface CategoryCardProps {
    id: string;
    label: string;
    description: string;
    icon: LucideIcon;
    selected: boolean;
    onClick: () => void;
}

export function CategoryCard({ id, label, description, icon: Icon, selected, onClick }: CategoryCardProps) {
    return (
        <motion.button
            type="button"
            whileHover={{ y: -4, scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClick}
            className={`relative flex flex-col items-start p-5 rounded-2xl border-2 transition-all text-left group ${
                selected 
                ? 'border-orange-500 bg-orange-50/50 shadow-md shadow-orange-500/10' 
                : 'border-slate-100 bg-white hover:border-slate-200 hover:bg-slate-50/50'
            }`}
        >
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                selected ? 'bg-orange-500 text-white' : 'bg-slate-50 text-slate-500 group-hover:bg-slate-100'
            }`}>
                <Icon className="w-6 h-6" />
            </div>
            
            <h3 className={`font-bold text-sm mb-1 transition-colors ${
                selected ? 'text-orange-900' : 'text-slate-900'
            }`}>
                {label}
            </h3>
            
            <p className={`text-xs leading-relaxed transition-colors ${
                selected ? 'text-orange-700/80' : 'text-slate-500'
            }`}>
                {description}
            </p>

            {selected && (
                <motion.div 
                    layoutId="category-check"
                    className="absolute top-4 right-4 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center"
                >
                    <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-white -rotate-45 mb-0.5" />
                </motion.div>
            )}
        </motion.button>
    );
}
