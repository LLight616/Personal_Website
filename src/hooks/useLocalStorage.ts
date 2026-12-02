import { useCallback, useEffect, useState } from 'react';

export function useLocalStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(() => {
    if (typeof window === 'undefined') {
      return defaultValue;
    }
    try {
      const raw = window.localStorage.getItem(key);
      if (raw === null) {
        return defaultValue;
      }
      return JSON.parse(raw) as T;
    } catch {
      return defaultValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota or private mode failures gracefully
    }
  }, [key, value]);

  const resetValue = useCallback(() => {
    setValue(defaultValue);
    try {
      window.localStorage.setItem(key, JSON.stringify(defaultValue));
    } catch {
      // Ignore storage errors
    }
  }, [key, defaultValue]);

  return [value, setValue, resetValue] as const;
}
