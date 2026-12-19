import { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  clearAuthToken,
  fetchCurrentUser,
  getAuthToken,
  getErrorMessage,
  loginUser,
  registerUser,
  storeAuthToken,
} from "../services/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [authError, setAuthError] = useState("");

  const retry = useCallback(async () => {
    if (!getAuthToken()) {
      setUser(null);
      setStatus("unauthenticated");
      setAuthError("");
      return;
    }

    setStatus("loading");
    setAuthError("");
    try {
      setUser(await fetchCurrentUser());
      setStatus("authenticated");
    } catch (error) {
      if (error.response?.status === 401) {
        clearAuthToken();
        setUser(null);
        setStatus("unauthenticated");
      } else {
        setAuthError(getErrorMessage(error));
        setStatus("error");
      }
    }
  }, []);

  useEffect(() => {
    void retry();
  }, [retry]);

  const authenticate = (result, rememberMe) => {
    storeAuthToken(result.token, rememberMe);
    setUser(result.user);
    setAuthError("");
    setStatus("authenticated");
  };

  const login = async (email, password, rememberMe) => {
    const result = await loginUser(email, password, rememberMe);
    authenticate(result, rememberMe);
  };

  const register = async (email, password) => {
    const result = await registerUser(email, password);
    authenticate(result, true);
  };

  const logout = () => {
    clearAuthToken();
    setUser(null);
    setStatus("unauthenticated");
  };

  return (
    <AuthContext.Provider value={{ user, status, authError, retry, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
}
