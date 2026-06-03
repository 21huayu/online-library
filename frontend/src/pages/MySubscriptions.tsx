import React, { useState, useEffect } from 'react';
import { Table, Button, Tag, message, Empty, Space, Typography } from 'antd';
import type { ColumnsType } from 'antd/es/table';
import { subscriptionService, type Subscription } from '../services/subscriptionService';
import { bookService, type Book } from '../services/bookService';
import { useAuth } from '../context/AuthContext';

const { Title } = Typography;

// 扩展订阅类型，包含图书信息
interface SubscriptionWithBook extends Subscription {
  book?: Book;
}

const MySubscriptions: React.FC = () => {
  const [subscriptions, setSubscriptions] = useState<SubscriptionWithBook[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchSubscriptions();
    }
  }, [user]);

  const fetchSubscriptions = async (): Promise<void> => {
    try {
      setLoading(true);
      // 获取用户的订阅列表
      // 注意：这里假设 user 对象中有 readerId 字段，如果之前是 userId 请根据实际情况调整
      const subs = await subscriptionService.getMySubscriptions(user.readerId);
      
      // 为每个订阅获取图书详情
      const subsWithBooks = await Promise.all(
        subs.map(async (sub) => {
          try {
            const book = await bookService.getBookById(sub.bookId);
            return { ...sub, book };
          } catch (error) {
            console.error(`获取图书 ${sub.bookId} 失败:`, error);
            return { ...sub, book: undefined };
          }
        })
      );
      
      setSubscriptions(subsWithBooks);
    } catch (error) {
      message.error('获取订阅列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (subId: number): Promise<void> => {
    try {
      await subscriptionService.cancelSubscription(subId);
      message.success('取消订阅成功！');
      fetchSubscriptions();
    } catch (error: any) {
      const errorMessage = error.response?.data || error.message || '取消订阅失败';
      const errorMsg = typeof errorMessage === 'object' 
        ? JSON.stringify(errorMessage) 
        : String(errorMessage);
      message.error(errorMsg);
    }
  };

  const columns: ColumnsType<SubscriptionWithBook> = [
    {
      title: '图书名称',
      dataIndex: ['book', 'title'],
      key: 'title',
      render: (_, record) => record.book?.title || '未知图书',
    },
    {
      title: '作者',
      dataIndex: ['book', 'zuozhe'],
      key: 'author',
      render: (_, record) => record.book?.zuozhe || '未知',
    },
    {
      title: '出版社',
      dataIndex: ['book', 'chubanshe'],
      key: 'publisher',
      render: (_, record) => record.book?.chubanshe || '未知',
    },
    {
      title: '评分',
      dataIndex: ['book', 'pingfen'],
      key: 'rating',
      render: (_, record) => record.book?.pingfen ? (
        <Tag color="gold">{record.book.pingfen}</Tag>
      ) : '-',
    },
    {
      title: '订阅时间',
      dataIndex: 'subscribeTime',
      key: 'subscribeTime',
      render: (time: string) => time ? new Date(time).toLocaleString('zh-CN') : '-',
    },
    {
      title: '操作',
      key: 'action',
      render: (_: any, record: SubscriptionWithBook) => (
        <Space size="middle">
          <Button 
            danger 
            size="small"
            onClick={() => handleCancel(record.subId)}
          >
            取消订阅
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: '24px', minHeight: '100vh', background: '#f0f2f5' }}>
      <Title level={2}>📖 我的订阅</Title>
      
      {subscriptions.length > 0 ? (
        <Table
          columns={columns}
          dataSource={subscriptions}
          rowKey="subId"
          loading={loading}
          pagination={{ pageSize: 10 }}
        />
      ) : (
        <Empty description={loading ? "加载中..." : "暂无订阅记录"} />
      )}
    </div>
  );
};

export default MySubscriptions;
