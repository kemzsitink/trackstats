"use client";

import React, { createContext, useContext, useMemo, useState } from "react";

export type ToastOptions = {
  id?: string;
  title?: string;
  description?: string;
  durationMs?: number; // auto hide
  tone?: "warning" | "success" | "info" | "error";
};

export type ToastItem = Required<Pick<ToastOptions, "id">> & ToastOptions & {
  createdAt: number;
};

const ToastCtx = createContext<{ toast: (msg: string | ToastOptions) => void } | null>(null);

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider/>");
  return ctx;
}

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = (msg: string | ToastOptions) => {
    const opts: ToastOptions = typeof msg === "string" ? { description: msg } : msg;
    const id = opts.id ?? Math.random().toString(36).slice(2);
    const duration = opts.durationMs ?? 2400;
    const item: ToastItem = { id, createdAt: Date.now(), ...opts };
    setItems((prev) => [...prev, item]);
    // auto remove
    window.setTimeout(() => {
      setItems((prev) => prev.filter((i) => i.id !== id));
    }, duration);
  };

  const remove = (id: string) => setItems((prev) => prev.filter((i) => i.id !== id));

  const value = useMemo(() => ({ toast }), []);

  return (
    <ToastCtx.Provider value={value}>
      {children}
      <ToastViewport items={items} onClose={remove} />
    </ToastCtx.Provider>
  );
}

function Icon({ tone }: { tone?: ToastOptions["tone"] }) {
  const color =
    tone === "success"
      ? "text-emerald-400"
      : tone === "error"
      ? "text-red-400"
      : tone === "info"
      ? "text-sky-400"
      : "text-yellow-400"; // warning default
  return (
    <svg
      className={`shrink-0 ${color}`}
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3.5l9 16a1 1 0 0 1-.87 1.5H3.87a1 1 0 0 1-.87-1.5l9-16a1 1 0 0 1 1.74 0Z" />
      <path d="M12 9.5v4" />
      <path d="M12 17.5h.01" />
    </svg>
  );
}

function ToastCard({ t, onClose }: { t: ToastItem; onClose: (id: string) => void }) {
  const tone = t.tone ?? "warning";
  const bg =
    tone === "success"
      ? "bg-emerald-500/10 border-emerald-400/30 text-emerald-200"
      : tone === "error"
      ? "bg-red-500/10 border-red-400/30 text-red-200"
      : tone === "info"
      ? "bg-sky-500/10 border-sky-400/30 text-sky-200"
      : "bg-amber-500/10 border-amber-400/30 text-amber-200";
  const ring =
    tone === "success"
      ? "ring-emerald-400/20"
      : tone === "error"
      ? "ring-red-400/20"
      : tone === "info"
      ? "ring-sky-400/20"
      : "ring-amber-400/20";
  return (
    <div
      className={`toast-enter group pointer-events-auto relative mb-2 w-[420px] max-w-[92vw] rounded-2xl border ${bg} shadow-[0_10px_30px_rgba(0,0,0,0.35)] ring-1 ${ring}`}
      role="status"
      aria-live="polite"
    >
      {/* subtle inner glow */}
      <div className="pointer-events-none absolute inset-0 rounded-2xl [box-shadow:inset_0_0_0_1px_rgba(255,255,255,0.04),inset_0_-8px_22px_rgba(0,0,0,0.28)]" />
      <div className="relative flex items-center gap-2 pl-3 pr-2 py-2">
        <Icon tone={tone} />
        <div className="flex-1">
          {t.title && <div className="text-[11px] font-semibold tracking-wide opacity-95">{t.title}</div>}
          {t.description && <div className="text-[13px] leading-snug">{t.description}</div>}
        </div>
        <button
          onClick={() => onClose(t.id)}
          className="ml-1 inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/10 text-white/60 hover:text-white/90 hover:bg-white/5 transition-colors"
          aria-label="Dismiss notification"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

function ToastViewport({ items, onClose }: { items: ToastItem[]; onClose: (id: string) => void }) {
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex flex-col items-end gap-2 pb-[env(safe-area-inset-bottom)]">
      {items.map((t) => (
        <ToastCard key={t.id} t={t} onClose={onClose} />
      ))}
    </div>
  );
}
