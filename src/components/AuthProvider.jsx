import { useState, useCallback } from 'react';
import { AuthContext, findDemoUser } from '../lib/auth';

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('aether_user');
      return saved ? JSON.parse(saved) : null;
    } catch { return null; }
  });

  const login = useCallback((email, password) => {
    const found = findDemoUser(email, password);
    if (found) {
      setUser(found.user);
      localStorage.setItem('aether_user', JSON.stringify(found.user));
      return true;
    }
    return false;
  }, []);

  const register = useCallback((name, email, _password) => {
    const newUser = {
      id: crypto.randomUUID(),
      name, email, role: 'Viewer', company: '', phone: '',
    };
    setUser(newUser);
    localStorage.setItem('aether_user', JSON.stringify(newUser));
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('aether_user');
  }, []);

  const updateProfile = useCallback((updates) => {
    setUser((prev) => {
      if (!prev) return prev;
      const updated = { ...prev, ...updates };
      localStorage.setItem('aether_user', JSON.stringify(updated));
      return updated;
    });
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}
