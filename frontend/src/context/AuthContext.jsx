import React, { createContext, useContext, useState } from "react";
import { loginRequest } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("stagia_user");
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      localStorage.removeItem("stagia_user");
      return null;
    }
  });

  const [token, setToken] = useState(() => {
    const savedToken = localStorage.getItem("stagia_token");
    return savedToken;
  });

  const loading = false;

  const login = async (email, password) => {
    const data = await loginRequest(email, password); // appelle l’API Laravel

    setToken(data.token);
    setUser(data.user);

    localStorage.setItem("stagia_token", data.token);
    localStorage.setItem("stagia_user", JSON.stringify(data.user));
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("stagia_token");
    localStorage.removeItem("stagia_user");
  };

  const value = {
    user,
    token,
    loading,
    login,
    logout,
    setUser,
    setToken,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  return useContext(AuthContext);
};
