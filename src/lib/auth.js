import { createContext, useContext } from 'react';

// Demo users for authentication
export const DEMO_USERS = [
  {
    email: 'admin@logitrack.com',
    password: 'admin123',
    user: {
      id: '1', name: 'Rajesh Kumar', email: 'admin@logitrack.com',
      role: 'Admin', company: 'AETHER Logistics Pvt. Ltd.', phone: '+91 98765 43210',
    },
  },
  {
    email: 'manager@logitrack.com',
    password: 'manager123',
    user: {
      id: '2', name: 'Priya Sharma', email: 'manager@logitrack.com',
      role: 'Fleet Manager', company: 'AETHER Logistics Pvt. Ltd.', phone: '+91 87654 32109',
    },
  },
  {
    email: 'driver@logitrack.com',
    password: 'driver123',
    user: {
      id: '3', name: 'Amit Patel', email: 'driver@logitrack.com',
      role: 'Driver', company: 'AETHER Logistics Pvt. Ltd.', phone: '+91 76543 21098',
    },
  },
];

export const AuthContext = createContext(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export function findDemoUser(email, password) {
  return DEMO_USERS.find(
    (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
  );
}
