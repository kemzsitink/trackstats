"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { addLog } from "../lib/adminStore";

export type AuthUser = { email: string; avatar?: string } | null;

type AuthContextType = {
  user: AuthUser;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  logout: () => void;
  updateAvatar: (dataUrl: string) => void;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser>(null);

  useEffect(() => {
    const raw = localStorage.getItem("auth_user");
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {}
    }
  }, []);

  useEffect(() => {
    if (user) localStorage.setItem("auth_user", JSON.stringify(user));
    else localStorage.removeItem("auth_user");
  }, [user]);

  const login = async (email: string, _password: string) => {
    // Mock auth; replace with real API later
    await new Promise((r) => setTimeout(r, 400));
    setUser((prev) => ({ email, avatar: prev?.avatar }));
    try { addLog({ ts: Date.now(), type: "login", detail: { email } }); } catch {}
  };

  const signup = async (email: string, _password: string) => {
    await new Promise((r) => setTimeout(r, 500));
    setUser({ email });
    try { addLog({ ts: Date.now(), type: "signup", detail: { email } }); } catch {}
  };

  const logout = () => { const e = user?.email; setUser(null); try { addLog({ ts: Date.now(), type: "logout", detail: { email: e } }); } catch {} };

  const updateAvatar = (dataUrl: string) => {
    setUser((u) => (u ? { ...u, avatar: dataUrl } : u));
  };

  const value = useMemo(() => ({ user, login, signup, logout, updateAvatar }), [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
