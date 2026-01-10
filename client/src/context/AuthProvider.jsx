import { useCallback, useEffect, useRef, useState } from "react";
import { authAPI } from "../services/api";
import { AuthContext } from "./AuthContext";

// Separate modal context for better separation of concerns can be considered later

// Safe localStorage access
const safeLocalStorage = {
  getItem: (key) => {
    try {
      return localStorage.getItem(key);
    } catch (err) {
      console.warn("localStorage access failed:", err);
      return null;
    }
  },
  setItem: (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      console.warn("failed to save to localStorage:", err);
    }
  },
  removeItem: (key) => {
    try {
      localStorage.removeItem(key);
    } catch (err) {
      console.warn("failed to remove from localStorage:", err);
    }
  },
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal States - centralized here for better control
  const [showSignInModal, setShowSignInModal] = useState(false);
  const [showSignUpModal, setShowSignUpModal] = useState(false);

  // Ref to track component mount status (prevent memory leaks)
  const isMountedRef = useRef(true);

  //Check is useris already logged in on mount
  useEffect(() => {
    isMountedRef.current = true;

    const checkAuth = async () => {
      const token = localStorage.getItem("authToken");
      if (token) {
        try {
          const data = await authAPI.getProfile();
          if (isMountedRef.current) {
            setUser(data.user);
            setIsAuthenticated(true);
          }
        } catch {
          safeLocalStorage.removeItem("authToken");
          if (isMountedRef.current) {
            setUser(null);
            setIsAuthenticated(false);
          }
        }
      }
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    };
    checkAuth();
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const signIn = useCallback(async (credentials) => {
    setIsLoading(true);
    setError(null);
    try {
      const data = await authAPI.signIn(credentials);
      if (isMountedRef.current) {
        if (data.token) {
          safeLocalStorage.setItem("authToken", data.token);
        }

        setUser(data.user);
        setIsAuthenticated(true);
        setShowSignInModal(false);
      }
      return { success: true };
    } catch (err) {
      if (isMountedRef.current) {
        const errorMessage = err?.message || "Sign In failed";
        setError(errorMessage);
        return { success: false, error: err.message };
      }
      return { success: false, error: "Component unmounted" };
    } finally {
      if (isMountedRef.current) {
        setIsLoading(false);
      }
    }
  }, []);

  const signUp = useCallback(async (userData) => {
    setIsLoading(true);
    setError(null);
    try {
      await authAPI.signUp(userData);
      if (isMountedRef.current) {
        setShowSignUpModal(false);
        setShowSignInModal(true); // Sign In after successful Sign Up
      }
      return { success: true, message: "Sign Up successful. Please Sign In." };
    } catch (err) {
      if (!isMountedRef.current) {
        const errorMessage = err?.message || "Sign Up failed";
        setError(errorMessage);
        return { success: false, error: err.message };
      }
      return { success: false, error: "Component unmounted" };
    } finally {
      setIsLoading(false);
    }
  }, []);

  const signOut = useCallback(() => {
    authAPI.signOut();
    safeLocalStorage.removeItem("authToken");
    setUser(null);
    setIsAuthenticated(false);
    setError(null);
  }, []);

  const openSignInModal = useCallback(() => {
    setShowSignUpModal(false);
    setShowSignInModal(true);
    setError(null);
  }, []);
  const openSignUpModal = useCallback(() => {
    setShowSignInModal(false);
    setShowSignUpModal(true);
    setError(null);
  }, []);

  const closeModals = useCallback(() => {
    setShowSignInModal(false);
    setShowSignUpModal(false);
    setError(null);
  }, []);

  const clearError = useCallback(() => setError(null), []);

  const value = {
    user,
    isAuthenticated,
    isLoading,
    error,
    signIn,
    signUp,
    signOut,
    clearError,
    //Modal Controls
    showSignInModal,
    showSignUpModal,
    openSignInModal,
    openSignUpModal,
    closeModals,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
