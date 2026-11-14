import React, { createContext, useContext, useState, useEffect } from 'react';
import { authApi } from '../api/authApi';
import toast from 'react-hot-toast';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage
    const savedToken = localStorage.getItem('mysteryroom_token');
    const savedUser = localStorage.getItem('mysteryroom_user');

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('mysteryroom_token');
        localStorage.removeItem('mysteryroom_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password) => {
    try {
      const data = await authApi.login({ username, password });
      setToken(data.token);
      const userInfo = {
        id: data.id,
        username: data.username,
        email: data.email,
        role: data.role,
      };
      setUser(userInfo);
      localStorage.setItem('mysteryroom_token', data.token);
      localStorage.setItem('mysteryroom_user', JSON.stringify(userInfo));
      toast.success(`Welcome back, Detective ${data.username}!`);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Invalid username or password';
      toast.error(msg);
      throw err;
    }
  };

  const register = async (username, email, password) => {
    try {
      const data = await authApi.register({ username, email, password });
      setToken(data.token);
      const userInfo = {
        id: data.id,
        username: data.username,
        email: data.email,
        role: data.role,
      };
      setUser(userInfo);
      localStorage.setItem('mysteryroom_token', data.token);
      localStorage.setItem('mysteryroom_user', JSON.stringify(userInfo));
      toast.success(`Badge issued! Welcome, Detective ${data.username}!`);
      return data;
    } catch (err) {
      const msg = err.response?.data?.message || 'Registration failed';
      toast.error(msg);
      throw err;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('mysteryroom_token');
    localStorage.removeItem('mysteryroom_user');
    toast('Logged out. Stay sharp, Detective!', { icon: '👋' });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
