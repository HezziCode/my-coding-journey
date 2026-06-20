"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { getTaskStatus } from "@/lib/api";
import type { TaskStatusResponse } from "@/lib/types";

const TERMINAL_STATES = ["completed", "failed", "timed_out"];

export function useTaskPolling(taskId: string, intervalMs = 3000) {
  const [status, setStatus] = useState<TaskStatusResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const poll = useCallback(async () => {
    try {
      const data = await getTaskStatus(taskId);
      setStatus(data);
      setError(null);

      if (!TERMINAL_STATES.includes(data.status)) {
        timeoutRef.current = setTimeout(poll, intervalMs);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Polling failed");
      timeoutRef.current = setTimeout(poll, intervalMs * 2);
    }
  }, [taskId, intervalMs]);

  useEffect(() => {
    poll();
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [poll]);

  const retry = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    poll();
  }, [poll]);

  return { status, error, retry };
}
