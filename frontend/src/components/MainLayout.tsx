import React from 'react';
import { Layout, Menu } from 'antd';
import type { MenuProps } from 'antd';
import { BookOutlined, UserOutlined, LogoutOutlined, StarOutlined } from '@ant-design/icons';
import { useNavigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const { Header, Content } = Layout;

const MainLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') {
      logout();
      navigate('/login');
    } else {
      navigate(key);
    }
  };

  const menuItems: MenuProps['items'] = [
    {
      key: '/books',
      icon: <BookOutlined />,
      label: '图书列表',
    },
    {
      key: '/recommendations',
      icon: <StarOutlined />,
      label: '智能推荐',
    },
    {
      key: '/my-subscriptions',
      icon: <UserOutlined />,
      label: '我的订阅',
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Header style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'space-between',
        background: '#fff',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
      }}>
        <div style={{ fontSize: 20, fontWeight: 'bold', color: '#1890ff' }}>
          📚 电子图书馆
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ color: '#666' }}>
            欢迎，{user?.username}
          </span>
          <Menu
            mode="horizontal"
            items={menuItems}
            onClick={handleMenuClick}
            selectedKeys={[location.pathname]}
            style={{ border: 'none' }}
          />
        </div>
      </Header>
      
      <Content>
        <Outlet />
      </Content>
    </Layout>
  );
};

export default MainLayout;
