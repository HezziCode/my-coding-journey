"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProgressBarProps {
    isSubmitting: boolean;
}

const STAGES = [
    { label: "Validating payload...", threshold: 25 },
    { label: "Creating ticket in CRM...", threshold: 50 },
    { label: "Analyzing for AI triage...", threshold: 75 },
    { label: "Finalizing response...", threshold: 100 }
];

export function ProgressBar({ isSubmitting }: ProgressBarProps) {
    const [progress, setProgress] = useState(0);
    const [currentStage, setCurrentStage] = useState(0);

    useEffect(() => {
        if (isSubmitting) {
            const interval = setInterval(() => {
                setProgress((oldProgress) => {
                    const diff = Math.random() * 20 + 5; // Faster increment (5-25)
                    const next = Math.min(oldProgress + diff, 99);
                    
                    // Update stage based on progress
                    const stage = STAGES.findIndex(s => next <= s.threshold);
                    if (stage !== -1) setCurrentStage(stage);
                    
                    return next;
                });
            }, 100); // Faster interval (100ms instead of 300ms)
            return () => clearInterval(interval);
        } else {
            setProgress(0);
            setCurrentStage(0);
        }
    }, [isSubmitting]);

    if (!isSubmitting) return null;

    return (
        <div className="w-full space-y-4 py-6">
            <div className="flex justify-between items-end mb-2">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={currentStage}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-sm font-bold text-orange-600 uppercase tracking-widest"
                    >
                        {STAGES[currentStage].label}
                    </motion.p>
                </AnimatePresence>
                <p className="text-xs font-mono font-bold text-slate-400">
                    {Math.round(progress)}%
                </p>
            </div>
            
            <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden border border-slate-200/50">
                <motion.div
                    className="h-full bg-gradient-to-r from-orange-500 to-orange-400 transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
            </div>
            
            <p className="text-center text-[10px] text-slate-400 font-medium uppercase tracking-widest animate-pulse">
                Please do not close this window
            </p>
        </div>
    );
}
