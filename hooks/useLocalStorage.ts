"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type UseLocalStorageResult<T> = {
  value: T | null;
  setValue: (next: T) => void;
  isHydrated: boolean;
};

export function useLocalStorage<T>(key: string, initialValue: T): UseLocalStorageResult<T> {
  const [value, setValueState] = useState<T | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const initialRef = useRef(initialValue);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (!raw) {
        setValueState(initialRef.current);
      } else {
        const parsed = JSON.parse(raw) as unknown;
        setValueState(parsed as T);
      }
    } catch {
      setValueState(initialRef.current);
    } finally {
      setIsHydrated(true);
    }
  }, [key]);

  const setValue = useCallback(
    (next: T) => {
      setValueState(next);
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // ignore write errors (private mode / storage full)
      }
    },
    [key]
  );

  return { value, setValue, isHydrated };
}