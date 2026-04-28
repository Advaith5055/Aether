import { useState, useCallback, type ReactNode } from "react";
import { AuthContext, findDemoUser, type User } from "@/lib/auth";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    if (typeof window === "undefined") return null;
    const saved = localStorage.getItem("logitrack_user");
    return saved ? JSON.parse(saved) : null;
  });

  const login = useCallback((email: string, password: string) => {
    const found = findDemoUser(email, password);
    if (found) {
      setUser(found.user);
      localStorage.setItem("logitrack_user", JSON.stringify(found.user));
      return true;
    }
    return false;
  }, []);

  const register = useCallback((name: string, email: string, _password: string) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role: "Viewer",
      company: "",
      phone: "",
    };
    setUser(newUser);
    localStorage.setItem("logitrack_user", JSON.stringify(newUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem("logitrack_user");
  }, []);

  const updateProfile = useCallback((updates: Partial<User>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem("logitrack_user", JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
