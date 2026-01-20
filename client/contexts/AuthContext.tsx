import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../axios";

import { User } from "../types";

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAdmin: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    fullName: string;
    email: string;
    password: string;
  }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const API_URL = "http://localhost:3000/api/auth";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  /* AUTO LOGIN */
useEffect(() => {
  const savedUser = localStorage.getItem("shopphone_user");
  const savedToken = localStorage.getItem("shopphone_token");

  if (savedUser && savedToken) {
    setUser(JSON.parse(savedUser));
    setToken(savedToken);
    api.defaults.headers.common["Authorization"] = `Bearer ${savedToken}`;
  }
}, []);

/* LOGIN */
const login = async (email: string, password: string) => {
  const res = await api.post("/api/auth/login", { email, password });

  const { user, token } = res.data;

  setUser(user);
  setToken(token);

  localStorage.setItem("shopphone_user", JSON.stringify(user));
  localStorage.setItem("shopphone_token", token);

  api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
};
  /* ================= REGISTER ================= */
  const register = async (data: {
    fullName: string;
    email: string;
    password: string;
  }) => {
    // ⚠️ backend của bạn KHÔNG trả token khi register
    const res = await axios.post(`${API_URL}/register`, data);

    // 👉 Sau khi đăng ký, tự động login
    await login(data.email, data.password);
  };

  /* LOGOUT */
const logout = () => {
  setUser(null);
  setToken(null);
  localStorage.clear();
  delete api.defaults.headers.common["Authorization"];
};


  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAdmin: user?.role === "admin",
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

/* ================= HOOK ================= */
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return ctx;
};
