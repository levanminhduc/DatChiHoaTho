"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface UsePollingOptions {
  interval: number;
  enabled?: boolean;
  pauseOnHidden?: boolean;
}

interface UsePollingReturn<T> {
  data: T | null;
  isLoading: boolean;
  error: Error | null;
  refetch: () => Promise<void>;
  pause: () => void;
  resume: () => void;
  isPaused: boolean;
}

export function usePolling<T>(
  fetchFn: () => Promise<T>,
  options: UsePollingOptions
): UsePollingReturn<T> {
  const { interval, enabled = true, pauseOnHidden = true } = options;

  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const fetchFnRef = useRef(fetchFn);
  const intervalIdRef = useRef<NodeJS.Timeout | null>(null);
  const isFetchingRef = useRef(false);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    fetchFnRef.current = fetchFn;
  }, [fetchFn]);

  const fetchData = useCallback(async () => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;

    try {
      setError(null);
      const result = await fetchFnRef.current();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Unknown error"));
    } finally {
      setIsLoading(false);
      isFetchingRef.current = false;
    }
  }, []);

  const startPolling = useCallback(() => {
    if (intervalIdRef.current) clearInterval(intervalIdRef.current);
    intervalIdRef.current = setInterval(fetchData, interval);
  }, [fetchData, interval]);

  const stopPolling = useCallback(() => {
    if (intervalIdRef.current) {
      clearInterval(intervalIdRef.current);
      intervalIdRef.current = null;
    }
  }, []);

  const pause = useCallback(() => {
    setIsPaused(true);
    stopPolling();
  }, [stopPolling]);

  const resume = useCallback(() => {
    setIsPaused(false);
    if (enabled && isVisibleRef.current) {
      fetchData();
      startPolling();
    }
  }, [enabled, fetchData, startPolling]);

  const refetch = useCallback(async () => {
    await fetchData();
  }, [fetchData]);

  useEffect(() => {
    if (!pauseOnHidden) return;

    const handleVisibilityChange = () => {
      isVisibleRef.current = document.visibilityState === "visible";
      
      if (isVisibleRef.current && enabled && !isPaused) {
        fetchData();
        startPolling();
      } else if (!isVisibleRef.current) {
        stopPolling();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    return () => document.removeEventListener("visibilitychange", handleVisibilityChange);
  }, [enabled, isPaused, fetchData, startPolling, stopPolling, pauseOnHidden]);

  useEffect(() => {
    if (enabled && !isPaused && isVisibleRef.current) {
      fetchData();
      startPolling();
    }

    return () => stopPolling();
  }, [enabled, isPaused, fetchData, startPolling, stopPolling]);

  return { data, isLoading, error, refetch, pause, resume, isPaused };
}

