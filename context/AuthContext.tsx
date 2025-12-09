import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { db } from '../services/mockDatabase';

interface AuthContextType {
  user: User | null;
  login: (email: string) => Promise<void>;
  register: (name: string, email: string, phone: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Auto-login check (simulated)
  useEffect(() => {
    const savedUser = localStorage.getItem('luxstay_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const foundUser = await db.login(email);
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('luxstay_user', JSON.stringify(foundUser));
    } else {
      alert("User not found! Try 'admin@luxstay.com' or 'dave@gmail.com'");
    }
    setIsLoading(false);
  };

  const register = async (name: string, email: string, phone: string) => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 800));
    
    try {
        const newUser = await db.register(name, email, phone);
        setUser(newUser);
        localStorage.setItem('luxstay_user', JSON.stringify(newUser));
    } catch (e: any) {
        alert(e.message || "Registration failed");
    } finally {
        setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('luxstay_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};