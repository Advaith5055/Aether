import { createContext, useContext } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: string;
  company: string;
  phone: string;
}

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  updateProfile: (updates: Partial<User>) => void;
}

const DEMO_USERS: { email: string; password: string; user: User }[] = [
  {
    email: "admin@logitrack.com",
    password: "admin123",
    user: {
      id: "1",
      name: "Rajesh Kumar",
      email: "admin@logitrack.com",
      role: "Admin",
      company: "LogiTrack Pvt. Ltd.",
      phone: "+91 98765 43210",
    },
  },
  {
    email: "manager@logitrack.com",
    password: "manager123",
    user: {
      id: "2",
      name: "Priya Sharma",
      email: "manager@logitrack.com",
      role: "Fleet Manager",
      company: "LogiTrack Pvt. Ltd.",
      phone: "+91 87654 32109",
    },
  },
  {
    email: "driver@logitrack.com",
    password: "driver123",
    user: {
      id: "3",
      name: "Amit Patel",
      email: "driver@logitrack.com",
      role: "Driver",
      company: "LogiTrack Pvt. Ltd.",
      phone: "+91 76543 21098",
    },
  },
];

export const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function findDemoUser(email: string, password: string) {
  return DEMO_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
}

export { DEMO_USERS };
