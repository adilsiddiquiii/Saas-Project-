import { createContext, useState, useEffect } from "react";
import { authAPI } from "../api/auth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check auth on load
  useEffect(() => {
    if (token) {
      // Demo login – create fake user
      setUser({
        name: "Demo User",
        email: "demo@example.com",
        role: "user",
      });
    }
    setLoading(false);
  }, [token]);

  // Login
  const login = async (email, password) => {
    try {
      const data = await authAPI.login(email, password);

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Login failed",
      };
    }
  };

  // Register
  const register = async (name, email, password) => {
    try {
      const data = await authAPI.register(name, email, password);

      localStorage.setItem("token", data.token);
      setToken(data.token);
      setUser(data.user);

      return { success: true };
    } catch (error) {
      return {
        success: false,
        error: error.response?.data?.message || "Registration failed",
      };
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setUser(null);
  };

  const value = {
    token,
    user,
    loading,
    login,
    register,
    logout,
    isAuthenticated: !!token && !!user,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
