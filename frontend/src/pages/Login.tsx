import React, { useState } from 'react';
import { Form, Input, Button, Card, message, Typography } from 'antd';
import { UserOutlined, LockOutlined } from '@ant-design/icons';
import { useNavigate, Link } from 'react-router-dom';
import { authService, type LoginRequest, type User } from '../services/authService';
import { useAuth } from '../context/AuthContext';

const { Title } = Typography;

// 定义登录表单数据类型
interface LoginFormValues extends LoginRequest {}

const Login: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const onFinish = async (values: LoginFormValues) => {
    try {
      setLoading(true);
      console.log('=== 开始登录 ===');
      console.log('登录表单数据:', values);
      
      const response = await authService.login(values);
      console.log('后端返回的响应:', response);
      console.log('response.readerId:', response.readerId);
      console.log('response.username:', response.username);
      console.log('response.token:', response.token);
      
      // ✅ 关键修复：将后端的 userId 映射为前端的 readerId
      const userData: User = {
        readerId: response.readerId,  // 后端返回的是 readerId，映射为 readerId
        username: response.username,
      };
      
      console.log('构造的 userData:', userData);
      console.log('userData.readerId:', userData.readerId);
      console.log('准备调用 login()...');
      
      login(userData, response.token);
      
      console.log('登录完成，检查 localStorage:');
      console.log('localStorage.user:', localStorage.getItem('user'));
      console.log('localStorage.token:', localStorage.getItem('token'));
      
      message.success('登录成功！');
      navigate('/books');
    } catch (error: any) {
      console.error('登录失败:', error);
      // 提取错误信息，避免将对象直接传递给 message.error
      const errorMessage = error.response?.data || error.message || '登录失败';
      const errorMsg = typeof errorMessage === 'object' 
        ? JSON.stringify(errorMessage) 
        : String(errorMessage);
      message.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <Card style={{ width: 400, boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)' }}>
        <div style={{ textAlign: 'center', marginBottom: 30 }}>
          <Title level={2}>📚 电子图书馆</Title>
          <p style={{ color: '#666' }}>欢迎回来，请登录您的账户</p>
        </div>
        
        <Form name="login" onFinish={onFinish} autoComplete="off">
          <Form.Item
            name="username"
            rules={[{ required: true, message: '请输入用户名！' }]}
          >
            <Input 
              prefix={<UserOutlined />} 
              placeholder="用户名"
              size="large"
            />
          </Form.Item>

          <Form.Item
            name="password"
            rules={[{ required: true, message: '请输入密码！' }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="密码"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button 
              type="primary" 
              htmlType="submit" 
              loading={loading}
              size="large"
              block
            >
              登录
            </Button>
          </Form.Item>
        </Form>

        <div style={{ textAlign: 'center' }}>
          <span>还没有账号？</span>
          <Link to="/register" style={{ marginLeft: 8 }}>立即注册</Link>
        </div>
      </Card>
    </div>
  );
};

export default Login;
