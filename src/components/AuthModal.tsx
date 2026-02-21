import React, { useState } from "react";
import { useAuth } from "@/context/AuthContext";

export function AuthModal({
  open,
  mode,
  onOpenChange,
  onSwitchMode,
}: {
  open: boolean;
  mode: "login" | "signup";
  onOpenChange: (v: boolean) => void;
  onSwitchMode: (m: "login" | "signup") => void;
}) {
  const { login, signup } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      if (mode === "login") await login(email, password);
      else await signup(email, password);
      onOpenChange(false);
    } catch (err: any) {
      setError(err?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center">
      {/* Persistent backdrop: no click-to-close */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm anim-fade" />
      <div className="relative w-[92%] max-w-sm rounded-2xl border border-zinc-800 bg-zinc-950 p-5 shadow-[0_12px_40px_rgba(0,0,0,0.55)] anim-pop">
        <div className="mb-4">
          <h3 className="text-lg font-semibold text-white">
            {mode === "login" ? "Login" : "Create an account"}
          </h3>
          <p className="text-xs text-zinc-400">
            {mode === "login" ? "Welcome back!" : "Join us in seconds."}
          </p>
        </div>
        <form onSubmit={submit} className="space-y-3">
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full h-10 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-200 outline-none focus:border-zinc-600"
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs text-zinc-400">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full h-10 px-3 rounded-lg bg-zinc-900 border border-zinc-800 text-sm text-zinc-200 outline-none focus:border-zinc-600"
              placeholder="••••••••"
            />
          </div>
          {error && <div className="text-xs text-rose-400">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full h-10 rounded-xl bg-emerald-600 text-white text-sm disabled:opacity-60 disabled:cursor-not-allowed hover:bg-emerald-500"
          >
            {loading ? "Please wait…" : mode === "login" ? "Login" : "Sign up"}
          </button>
        </form>
        <div className="mt-3 text-center">
          <button
            className="text-xs text-zinc-400 hover:text-zinc-200"
            onClick={() => onSwitchMode(mode === "login" ? "signup" : "login")}
          >
            {mode === "login" ? "Don't have an account? Sign up" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
}
