import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AdminUser } from '@/types';

interface AuthContextType {
  user: AdminUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const mockAdmin: AdminUser = {
  id: 'admin1',
  name: 'Alex Thompson',
  email: 'admin@eventify.com',
  avatar: 'AT',
  role: 'super_admin',
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(mockAdmin);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Mock login - always succeeds with mock admin
    if (email && password) {
      setUser(mockAdmin);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
