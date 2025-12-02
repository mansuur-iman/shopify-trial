// src/components/helper/AuthContext.jsx
import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("customerToken"));
  const [customerName, setCustomerName] = useState(
    localStorage.getItem("customerName")
  );

  const login = (token, name) => {
    localStorage.setItem("customerToken", token);
    localStorage.setItem("customerName", name);
    setToken(token);
    setCustomerName(name);
  };

  const logout = () => {
    localStorage.removeItem("customerToken");
    localStorage.removeItem("customerName");
    setToken(null);
    setCustomerName(null);
  };

  return (
    <AuthContext.Provider value={{ token, customerName, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
