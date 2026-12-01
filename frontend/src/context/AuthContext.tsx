'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  status?: string;
  headline?: string;
  bio?: string;
  avatar?: string;
  walletBalance?: number;
  currency?: string;
  panNumber?: string;
  upiId?: string;
  bankAccountNumber?: string;
  bankIfsc?: string;
  bankAccountName?: string;
  kycStatus?: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; message: string }>;
  register: (name: string, email: string, password: string, role?: string, referralCode?: string) => Promise<{ success: boolean; message: string }>;
  sendOtp: (email: string, referralCode?: string) => Promise<{ success: boolean; message: string; demoOtp?: string }>;
  verifyOtp: (email: string, otp: string, role?: string) => Promise<{ success: boolean; message: string }>;
  googleLogin: (emailOrToken: string, name?: string, avatar?: string, role?: string, referralCode?: string) => Promise<{ success: boolean; message: string }>;
  updateKyc: (data: {
    panNumber: string;
    upiId: string;
    bankAccountNumber: string;
    bankIfsc: string;
    bankAccountName: string;
  }) => Promise<{ success: boolean; message: string }>;
  logout: () => void;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    // Restore session on mount
    const savedToken = localStorage.getItem('ks_auth_token');
    const savedUser = localStorage.getItem('ks_user');

    if (savedToken && savedUser) {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
      } catch {
        localStorage.removeItem('ks_auth_token');
        localStorage.removeItem('ks_user');
      }
    }
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (data.success && data.data?.token) {
        setToken(data.data.token);
        setUser(data.data.user);
        localStorage.setItem('ks_auth_token', data.data.token);
        localStorage.setItem('ks_user', JSON.stringify(data.data.user));
        return { success: true, message: data.message || 'Login successful' };
      }

      return { success: false, message: data.message || 'Invalid credentials' };
    } catch {
      return { success: false, message: 'Server is currently unreachable' };
    }
  };

  const register = async (name: string, email: string, password: string, role = 'BUYER', referralCode?: string) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role, referralCode }),
      });

      const data = await res.json();

      if (data.success && data.data?.token) {
        setToken(data.data.token);
        setUser(data.data.user);
        localStorage.setItem('ks_auth_token', data.data.token);
        localStorage.setItem('ks_user', JSON.stringify(data.data.user));
        return { success: true, message: data.message || 'Registration successful' };
      }

      return { success: false, message: data.message || 'Registration failed' };
    } catch {
      return { success: false, message: 'Server is currently unreachable' };
    }
  };

  const sendOtp = async (email: string, referralCode?: string) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, referralCode }),
      });
      const data = await res.json();
      if (data.success) {
        return {
          success: true,
          message: data.message || 'OTP sent successfully',
          demoOtp: data.data?.demoOtp,
        };
      }
      return { success: false, message: data.message || 'Failed to send OTP' };
    } catch {
      return { success: false, message: 'Server is currently unreachable' };
    }
  };

  const verifyOtp = async (email: string, otp: string, role?: string) => {
    try {
      const res = await fetch('http://localhost:5000/api/auth/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp, role }),
      });
      const data = await res.json();
      if (data.success && data.data?.token) {
        setToken(data.data.token);
        setUser(data.data.user);
        localStorage.setItem('ks_auth_token', data.data.token);
        localStorage.setItem('ks_user', JSON.stringify(data.data.user));
        return { success: true, message: data.message || 'Verification successful' };
      }
      return { success: false, message: data.message || 'Invalid verification code' };
    } catch {
      return { success: false, message: 'Server is currently unreachable' };
    }
  };

  const googleLogin = async (emailOrToken: string, name?: string, avatar?: string, role = 'BUYER', referralCode?: string) => {
    try {
      const isJwtToken = emailOrToken.includes('.') && emailOrToken.length > 50;
      const payload = isJwtToken
        ? { credential: emailOrToken, role, referralCode }
        : { email: emailOrToken, name: name || 'Google User', avatar, role, referralCode };

      const res = await fetch('http://localhost:5000/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success && data.data?.token) {
        setToken(data.data.token);
        setUser(data.data.user);
        localStorage.setItem('ks_auth_token', data.data.token);
        localStorage.setItem('ks_user', JSON.stringify(data.data.user));
        return { success: true, message: 'Google authentication successful' };
      }
      return { success: false, message: data.message || 'Google sign in failed' };
    } catch {
      return { success: false, message: 'Server is currently unreachable' };
    }
  };

  const updateKyc = async (kycData: {
    panNumber: string;
    upiId: string;
    bankAccountNumber: string;
    bankIfsc: string;
    bankAccountName: string;
  }) => {
    if (!token) return { success: false, message: 'Please sign in first' };
    try {
      const res = await fetch('http://localhost:5000/api/auth/kyc', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(kycData),
      });
      const data = await res.json();
      if (data.success) {
        await refreshUser();
        return { success: true, message: 'KYC & payout details updated successfully' };
      }
      return { success: false, message: data.message || 'Failed to update KYC' };
    } catch {
      return { success: false, message: 'Server is currently unreachable' };
    }
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('ks_auth_token');
    localStorage.removeItem('ks_user');
  };

  const refreshUser = async () => {
    if (!token) return;
    try {
      const res = await fetch('http://localhost:5000/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (data.success && data.data) {
        setUser(data.data);
        localStorage.setItem('ks_user', JSON.stringify(data.data));
      }
    } catch {}
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoggedIn: !!user,
        login,
        register,
        sendOtp,
        verifyOtp,
        googleLogin,
        updateKyc,
        logout,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

