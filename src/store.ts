import { useCallback, useState } from "react";

/** Guarda uma escolha neste navegador. Se ele não deixar, a escolha dura até fechar a página. */
export function useStored<T>(key: string, initial: T): [T, (next: T | ((now: T) => T)) => void] {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(`forensight-manual:${key}`);
      return saved === null ? initial : (JSON.parse(saved) as T);
    } catch {
      return initial;
    }
  });
  const set = useCallback(
    (next: T | ((now: T) => T)) => {
      setValue((now) => {
        const value = typeof next === "function" ? (next as (now: T) => T)(now) : next;
        try {
          localStorage.setItem(`forensight-manual:${key}`, JSON.stringify(value));
        } catch {
          // Sem armazenamento: não há nada a fazer.
        }
        return value;
      });
    },
    [key],
  );
  return [value, set];
}

export const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
