import { createContext, useContext, useEffect, useState } from "react";
import api from "../api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUserState] = useState(() => JSON.parse(localStorage.getItem("user") || "null"));

  const setUser = (u) => {
    setUserState(u);
    u ? localStorage.setItem("user", JSON.stringify(u)) : localStorage.removeItem("user");
  };

  const signIn = ({ token, user }) => {
    localStorage.setItem("token", token);
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  const refresh = async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data);
    } catch (err) {
      if (err.response?.status === 401) logout();
    }
  };

  // Keep XP / earnings fresh on load
  useEffect(() => {
    if (localStorage.getItem("token")) refresh();
  }, []);

  return <AuthContext.Provider value={{ user, setUser, signIn, logout, refresh }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
