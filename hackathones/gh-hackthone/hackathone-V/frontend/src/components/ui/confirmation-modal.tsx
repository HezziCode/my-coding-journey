"use client";

import * as React from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { AlertCircle, Trash2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmText?: string;
  cancelText?: string;
  variant?: "danger" | "warning" | "info";
  isLoading?: boolean;
}

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  description,
  confirmText = "Delete",
  cancelText = "Cancel",
  variant = "danger",
  isLoading = false,
}: ConfirmationDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[440px] p-0 overflow-hidden border-none bg-transparent shadow-none">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="bg-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-200 relative overflow-hidden"
            >
              {/* Background Accent */}
              <div className={`absolute top-0 left-0 right-0 h-2 ${
                variant === "danger" ? "bg-red-500" : variant === "warning" ? "bg-orange-500" : "bg-slate-900"
              }`} />

              <div className="flex flex-col items-center text-center">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${
                  variant === "danger" ? "bg-red-50 text-red-500" : variant === "warning" ? "bg-orange-50 text-orange-500" : "bg-slate-50 text-slate-900"
                }`}>
                  {variant === "danger" ? <Trash2 className="w-8 h-8" /> : <AlertCircle className="w-8 h-8" />}
                </div>

                <DialogHeader className="space-y-3 mb-8">
                  <DialogTitle className="text-2xl font-black text-slate-900 tracking-tight leading-none">
                    {title}
                  </DialogTitle>
                  <DialogDescription className="text-sm font-bold text-slate-500 leading-relaxed px-4">
                    {description}
                  </DialogDescription>
                </DialogHeader>

                <DialogFooter className="w-full flex flex-col sm:flex-row gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={onClose}
                    className="flex-1 py-6 rounded-2xl border-2 border-slate-100 font-black uppercase tracking-widest text-[10px] hover:bg-slate-50 transition-all h-auto"
                    disabled={isLoading}
                  >
                    {cancelText}
                  </Button>
                  <Button
                    type="button"
                    onClick={onConfirm}
                    className={`flex-1 py-6 rounded-2xl font-black uppercase tracking-widest text-[10px] shadow-xl transition-all h-auto ${
                      variant === "danger" 
                        ? "bg-red-500 hover:bg-red-600 shadow-red-500/20 text-white" 
                        : variant === "warning"
                        ? "bg-orange-500 hover:bg-orange-600 shadow-orange-500/20 text-white"
                        : "bg-slate-900 hover:bg-black shadow-slate-900/20 text-white"
                    }`}
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <span className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                        >
                          <AlertCircle className="w-4 h-4" />
                        </motion.div>
                        Processing
                      </span>
                    ) : (
                      confirmText
                    )}
                  </Button>
                </DialogFooter>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
}
