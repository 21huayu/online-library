import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';
import type { User } from '../services/authService';

// 定义 Context 值的类型
interface AuthContextType {
  user: User | null;
  token: string | null;
  login: (userData: User, authToken: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));

  useEffect(() => {
    console.log('=== AuthContext 初始化 ===');
    const storedUser = localStorage.getItem('user');
    const storedToken = localStorage.getItem('token');
    
    console.log('storedUser:', storedUser);
    console.log('storedToken:', storedToken);
    
    if (storedUser && storedToken) {
      try {
        const parsedUser = JSON.parse(storedUser);
        console.log('解析后的用户对象:', parsedUser);
        console.log('parsedUser.readerId:', parsedUser.readerId);
        setUser(parsedUser);
        setToken(storedToken);
      } catch (error) {
        console.error('解析用户信息失败:', error);
        // 清除损坏的数据
        localStorage.removeItem('user');
        localStorage.removeItem('token');
      }
    }
    console.log('========================');
  }, []);

  const login = (userData: User, authToken: string): void => {
    console.log('=== AuthContext.login 被调用 ===');
    console.log('传入的 userData:', userData);
    console.log('userData.readerId:', userData.readerId);
    console.log('authToken:', authToken);
    
    setUser(userData);
    setToken(authToken);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', authToken);
    
    console.log('存储到 localStorage 后:');
    console.log('localStorage.user:', localStorage.getItem('user'));
    console.log('localStorage.token:', localStorage.getItem('token'));
    console.log('=== 登录完成 ===');
  };

  const logout = (): void => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  const value: AuthContextType = {
    user,
    token,
    login,
    logout,
    isAuthenticated: !!token,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
