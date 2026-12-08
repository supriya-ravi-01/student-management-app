import { useEffect, useState } from "react";

// Works like useState, but keeps the value in the browser so it survives a refresh.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage can be blocked; the app still works without saving */
    }
  }, [key, value]);

  return [value, setValue];
}
