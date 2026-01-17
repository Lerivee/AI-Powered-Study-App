import React, { useEffect, useState, createContext, useContext } from 'react';
import { storage, User } from '../utils/storage';
interface AuthContextType {
  currentUser: User | null;
  loading: boolean;
  login: (user: User) => void;
  logout: () => void;
  updateUser: (updates: Partial<User>) => void;
}
const AuthContext = createContext<AuthContextType | undefined>(undefined);
export function AuthProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Check for existing session
    const userId = storage.auth.getCurrentUserId();
    if (userId) {
      const user = storage.users.getById(userId);
      if (user) {
        setCurrentUser(user);
      } else {
        storage.auth.clearSession();
      }
    }
    setLoading(false);
  }, []);
  const login = (user: User) => {
    setCurrentUser(user);
    storage.auth.setCurrentUserId(user.id);
  };
  const logout = () => {
    setCurrentUser(null);
    storage.auth.clearSession();
  };
  const updateUser = (updates: Partial<User>) => {
    if (currentUser) {
      const updated = storage.users.update(currentUser.id, updates);
      if (updated) {
        setCurrentUser(updated);
      }
    }
  };
  return <AuthContext.Provider value={{
    currentUser,
    loading,
    login,
    logout,
    updateUser
  }}>
      {children}
    </AuthContext.Provider>;
}
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}