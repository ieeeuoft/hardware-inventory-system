"use client";

import { createContext, useContext, useMemo, useState } from "react";

const STORAGE_KEY = "auth_session";

function decodeJwtPayload(token: string) {
  try {
    const base64 = token.split(".")[1];
    const json = atob(base64.replace(/-/g, "+").replace(/_/g, "/"));
    return JSON.parse(json);
  } catch {
    return null;
  }
}

function loadSession() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const session = JSON.parse(raw);
    return session.token ? session : null;
  } catch {
    return null;
  }
}

const AuthContext = createContext({
  token: "",
  role: "",
  accountId: null as number | null,
  email: "",
  isAuthenticated: false,
  login: (_token: string) => {},
  logout: () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState(loadSession);

  const value = useMemo(() => {
    const login = (token: string) => {
      const decoded = decodeJwtPayload(token);
      const next = {
        token,
        role: decoded?.role || "",
        accountId: decoded?.id ?? null,
        email: decoded?.email || "",
      };
      setSession(next);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    };

    const logout = () => {
      setSession(null);
      localStorage.removeItem(STORAGE_KEY);
    };

    return {
      token: session?.token || "",
      role: session?.role || "",
      accountId: session?.accountId ?? null,
      email: session?.email || "",
      isAuthenticated: Boolean(session?.token),
      login,
      logout,
    };
  }, [session]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
