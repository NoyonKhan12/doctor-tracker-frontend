"use client";

import { createContext, useCallback, useContext, useRef, useState } from "react";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const ToastContext = createContext(null);

const ICONS = {
  success: CheckCircle2,
  error: XCircle,
  info: Info,
};

const TONES = {
  success: {
    box: "border-success/30 bg-success-soft",
    chip: "bg-success text-white",
  },
  error: {
    box: "border-danger/30 bg-danger-soft",
    chip: "bg-danger text-white",
  },
  info: {
    box: "border-primary/30 bg-primary-softer",
    chip: "bg-primary text-white",
  },
};

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const idRef = useRef(0);

  const dismiss = useCallback((id) => {
    setToasts((list) => list.filter((toast) => toast.id !== id));
  }, []);

  const push = useCallback(
    (tone, message) => {
      idRef.current += 1;
      const id = idRef.current;
      setToasts((list) => [...list.slice(-3), { id, tone, message }]);
      setTimeout(() => dismiss(id), 4000);
    },
    [dismiss]
  );

  const toast = {
    success: useCallback((message) => push("success", message), [push]),
    error: useCallback((message) => push("error", message), [push]),
    info: useCallback((message) => push("info", message), [push]),
  };

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div
        role="region"
        aria-live="polite"
        aria-label="Notifications"
        className="pointer-events-none fixed right-4 top-4 z-[80] flex w-full max-w-xs flex-col gap-2.5"
      >
        {toasts.map(({ id, tone, message }) => {
          const Icon = ICONS[tone];
          return (
            <div
              key={id}
              className={cn(
                "pointer-events-auto flex items-start gap-3 rounded-xl border p-3.5 shadow-pop",
                "animate-slide-in-down",
                TONES[tone].box
              )}
            >
              <span
                className={cn(
                  "flex h-7 w-7 shrink-0 items-center justify-center rounded-full shadow-sm",
                  TONES[tone].chip
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
              </span>
              <p className="flex-1 pt-1 text-sm font-medium leading-snug text-ink">
                {message}
              </p>
              <button
                type="button"
                onClick={() => dismiss(id)}
                aria-label="Dismiss notification"
                className="rounded-lg p-1 text-ink-muted transition-colors hover:bg-ink/[0.08] hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}

export default ToastProvider;
