"use client";

import {
  Clock,
  Activity,
  CheckCircle,
  AlertCircle,
  XCircle,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { STATUS_CONFIG } from "@/lib/types";
import type { TicketStatus } from "@/lib/types";

const ICON_MAP: Record<string, React.ElementType> = {
  Clock,
  Activity,
  CheckCircle,
  AlertCircle,
  XCircle,
};

interface StatusBadgeProps {
  status: TicketStatus;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
}

export function StatusBadge({
  status,
  size = "md",
  showLabel = true,
}: StatusBadgeProps) {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.open;
  const Icon = ICON_MAP[config.icon] || Clock;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-md border font-medium",
        config.bgClass,
        size === "sm" && "px-2 py-0.5 text-[10px]",
        size === "md" && "px-2.5 py-1 text-xs",
        size === "lg" && "px-3 py-1.5 text-sm"
      )}
    >
      <Icon
        className={cn(
          size === "sm" ? "w-3 h-3" : size === "md" ? "w-3.5 h-3.5" : "w-4 h-4"
        )}
      />
      {showLabel && <span>{config.label}</span>}
    </div>
  );
}
