import api from './api';

// 定义注册请求类型
export interface RegisterRequest {
  username: string;
  password: string;
  email: string;
  phone?: string;
  realName?: string;
}

// 定义登录请求类型
export interface LoginRequest {
  username: string;
  password: string;
}

// 定义用户信息类型（与后端 Reader 实体对应）
export interface User {
  readerId: number;              // 读者ID（主键）- 注意：后端返回的是 userId，需要映射
  username: string;              // 用户名
  email?: string;                // 邮箱
  phone?: string;                // 手机号
  realName?: string;             // 真实姓名
  registerDate?: string;         // 注册时间
  status?: number;               // 状态（0禁用，1正常）
}

// 定义认证响应类型（与后端 AuthResponse DTO 一致）
export interface AuthResponse {
  token: string;
  username: string;
  readerId: number;                // 后端返回的字段名是 userId（实际是 readerId）
  tokenType: string;
}

export const authService = {
  register: async (userData: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/reader/register', {
        userName: userData.username,      // 映射为后端的 userName
        passwordHash: userData.password,  // 映射为后端的 passwordHash
        email: userData.email,
        phone: userData.phone,
        realName: userData.realName,});
    return response.data;
  },
  
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/reader/login', credentials);
    return response.data;
  },
};
