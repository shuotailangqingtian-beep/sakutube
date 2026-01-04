import React, { createContext, useContext, useEffect, useState } from "react";

interface PasswordAuthContextType {
  isPasswordAuthenticated: boolean;
  authenticate: (password: string) => boolean;
  logout: () => void;
}

const PasswordAuthContext = createContext<PasswordAuthContextType | undefined>(undefined);

const CORRECT_PASSWORD = "saku";
const STORAGE_KEY = "sakutube_password_auth";

export function PasswordAuthProvider({ children }: { children: React.ReactNode }) {
  const [isPasswordAuthenticated, setIsPasswordAuthenticated] = useState(false);

  useEffect(() => {
    // Check if already authenticated
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored === "true") {
      setIsPasswordAuthenticated(true);
    }
  }, []);

  const authenticate = (password: string): boolean => {
    if (password === CORRECT_PASSWORD) {
      setIsPasswordAuthenticated(true);
      sessionStorage.setItem(STORAGE_KEY, "true");
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsPasswordAuthenticated(false);
    sessionStorage.removeItem(STORAGE_KEY);
  };

  return (
    <PasswordAuthContext.Provider value={{ isPasswordAuthenticated, authenticate, logout }}>
      {children}
    </PasswordAuthContext.Provider>
  );
}

export function usePasswordAuth() {
  const context = useContext(PasswordAuthContext);
  if (context === undefined) {
    throw new Error("usePasswordAuth must be used within a PasswordAuthProvider");
  }
  return context;
}
