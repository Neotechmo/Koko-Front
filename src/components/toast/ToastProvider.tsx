import React, { createContext, useContext, useMemo, useRef, useState } from "react";

type ToastType = "success" | "info" | "error";

type Toast = {
  id: string;
  title: string;
  type: ToastType;
  durationMs: number;
  entering: boolean;
  leaving: boolean;
};

type ToastContextValue = {
  toast: (opts: { title: string; type?: ToastType; durationMs?: number }) => void;
};

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast debe usarse dentro de <ToastProvider />");
  return ctx;
}

function iconFor(type: ToastType) {
  if (type === "success") return "✓";
  if (type === "error") return "!";
  return "i";
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<Toast[]>([]);
  const timers = useRef<Map<string, number>>(new Map());

  const EXIT_MS = 220; // igual que duration-200 aprox

  const startRemove = (id: string) => {
    setItems((prev) => prev.map((t) => (t.id === id ? { ...t, leaving: true } : t)));

    window.setTimeout(() => {
      setItems((prev) => prev.filter((t) => t.id !== id));
      const timer = timers.current.get(id);
      if (timer) window.clearTimeout(timer);
      timers.current.delete(id);
    }, EXIT_MS);
  };

  const api = useMemo<ToastContextValue>(() => {
    return {
      toast: ({ title, type = "info", durationMs = 2500 }) => {
        const id = crypto.randomUUID();

        const next: Toast = {
          id,
          title,
          type,
          durationMs,
          entering: true,
          leaving: false,
        };

        // máx 4 visibles
        setItems((prev) => [...prev, next].slice(-4));

        // Activa la animación de entrada en el siguiente frame
        requestAnimationFrame(() => {
          setItems((prev) => prev.map((t) => (t.id === id ? { ...t, entering: false } : t)));
        });

        const timeout = window.setTimeout(() => startRemove(id), durationMs);
        timers.current.set(id, timeout);
      },
    };
  }, []);

  return (
    <ToastContext.Provider value={api}>
      {children}

      <div className="fixed right-6 bottom-6 z-50 pointer-events-none">
        <div className="relative w-[360px] max-w-[calc(100vw-48px)]">
          {items.map((t, i) => {
            const depth = items.length - 1 - i;

            // Stack (atrás)
            const stackY = depth * 10;
            const scale = 1 - depth * 0.03;
            const baseOpacity = 1 - depth * 0.18;

            // Animación entrada/salida (abajo -> arriba)
            const animY = t.entering ? 14 : t.leaving ? 14 : 0;
            const animOpacity = t.entering || t.leaving ? 0 : 1;

            return (
              <div
                key={t.id}
                className="absolute right-0 bottom-0 w-full transition-all duration-200 ease-out"
                style={{
                  transform: `translateY(-${stackY - animY}px) scale(${scale})`,
                  opacity: baseOpacity * animOpacity,
                }}
              >
                <div className="pointer-events-auto rounded-xl border border-black/10 bg-white shadow-lg px-4 py-3 flex items-center gap-3">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center font-bold bg-black/10 text-black"
                    aria-hidden="true"
                  >
                    {iconFor(t.type)}
                  </div>

                  <div className="flex-1 text-sm text-black/80 font-medium">{t.title}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ToastContext.Provider>
  );
}
