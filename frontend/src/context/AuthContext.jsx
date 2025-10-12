// frontend/src/context/AuthContext.jsx - UPDATED & FIXED
import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on app start
    const token = authService.getToken();
    const userData = authService.getCurrentUser();
    
    if (token && userData) {
      setUser(userData);
    }
    setLoading(false);
  }, []);

  // ✅ FIXED: Proper isAdmin function
  const isAdmin = () => {
    return user && user.role === 'admin';
  };

  // ✅ FIXED: Enhanced isAuthenticated function
  const isAuthenticated = () => {
    const token = authService.getToken();
    const userData = authService.getCurrentUser();
    return !!(token && userData && user);
  };

  // REAL login function
  const login = async (email, password) => {
    try {
      setLoading(true);
      const result = await authService.login(email, password);
      
      if (result.success) {
        const userData = authService.getCurrentUser();
        setUser(userData);
        return { success: true, message: 'Login successful' };
      } else {
        return { success: false, message: result.message };
      }
    } catch (error) {
      console.error('Login error in context:', error);
      return { 
        success: false, 
        message: error.message || 'Login failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };

  // REAL register function
  const register = async (userData) => {
    try {
      setLoading(true);
      const result = await authService.register(userData);
      
      if (result.success) {
        const userData = authService.getCurrentUser();
        setUser(userData);
        return { success: true, message: 'Registration successful' };
      } else {
        return { success: false, message: result.message };
      }
    } catch (error) {
      console.error('Registration error in context:', error);
      return { 
        success: false, 
        message: error.message || 'Registration failed. Please try again.' 
      };
    } finally {
      setLoading(false);
    }
  };

  // ✅ FIXED: Enhanced logout function
  const logout = () => {
    console.log('🔄 Logging out user...');
    // Clear from localStorage first
    authService.logout();
    // Clear from state
    setUser(null);
    // Force complete cleanup
    setTimeout(() => {
      window.dispatchEvent(new Event('storage')); // Trigger storage event
    }, 100);
  };

  // Listen for storage changes (like when localStorage is cleared)
  useEffect(() => {
    const handleStorageChange = () => {
      const token = authService.getToken();
      const userData = authService.getCurrentUser();
      
      if (!token || !userData) {
        setUser(null);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated, // ✅ Now checks both state and localStorage
    isAdmin // ✅ Proper function
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};