import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, Button, Tag, message, Spin, Divider, Descriptions, Typography } from 'antd';
import { ArrowLeftOutlined, UserOutlined, StarOutlined, BookOutlined, TagsOutlined } from '@ant-design/icons';
import { bookService, type Book, type BookCategory } from '../services/bookService';
import { subscriptionService } from '../services/subscriptionService';
import { useAuth } from '../context/AuthContext';

const { Title, Paragraph, Text } = Typography;

const BookDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [book, setBook] = useState<Book | null>(null);
  const [categories, setCategories] = useState<BookCategory[]>([]);
  const [subscriptionCount, setSubscriptionCount] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(false);
  const [subscribing, setSubscribing] = useState<boolean>(false);

  useEffect(() => {
    if (id) {
      fetchBookDetails(parseInt(id));
    }
  }, [id]);

  const fetchBookDetails = async (bookId: number): Promise<void> => {
    try {
      setLoading(true);
      
      // 获取图书详细信息
      const bookData = await bookService.getBookById(bookId);
      setBook(bookData);
      
      // 获取订阅人数
      const count = await bookService.getSubscriptionCount(bookId);
      setSubscriptionCount(count);
      
      // ✅ 新增：获取分类信息
      const cats = await bookService.getBookCategories(bookId);
      setCategories(cats);
    } catch (error) {
      console.error('获取图书详情失败:', error);
      message.error('获取图书详情失败');
      navigate('/books');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (): Promise<void> => {
    if (!user) {
      message.warning('请先登录');
      navigate('/login');
      return;
    }

    if (!user.readerId) {
      message.error('用户信息不完整，请重新登录');
      return;
    }

    if (!book) return;

    try {
      setSubscribing(true);
      await subscriptionService.subscribeBook(user.readerId, book.id);
      message.success('订阅成功！');
      
      // 更新订阅人数
      const newCount = await bookService.getSubscriptionCount(book.id);
      setSubscriptionCount(newCount);
    } catch (error: any) {
      console.error('订阅失败:', error);
      const errorMessage = error.response?.data || error.message || '订阅失败';
      const errorMsg = typeof errorMessage === 'object' 
        ? JSON.stringify(errorMessage) 
        : String(errorMessage);
      message.error(errorMsg);
    } finally {
      setSubscribing(false);
    }
  };

  const handleBack = (): void => {
    navigate('/books');
  };

  if (loading) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Spin size="large" tip="加载中..." />
      </div>
    );
  }

  if (!book) {
    return (
      <div style={{ padding: '24px', textAlign: 'center' }}>
        <Title level={3}>图书不存在</Title>
        <Button onClick={handleBack} icon={<ArrowLeftOutlined />}>返回图书列表</Button>
      </div>
    );
  }

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      {/* 返回按钮 */}
      <Button 
        onClick={handleBack} 
        icon={<ArrowLeftOutlined />} 
        style={{ marginBottom: 16 }}
      >
        返回图书列表
      </Button>

      <Card bordered={false} style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {/* 左侧：图书封面 */}
          <div style={{ flexShrink: 0 }}>
            <img
              src={`https://via.placeholder.com/400x600?text=${encodeURIComponent(book.title)}`}
              alt={book.title}
              style={{ 
                width: 300, 
                height: 450, 
                objectFit: 'cover',
                borderRadius: 8,
                boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)'
              }}
            />
          </div>

          {/* 右侧：图书信息 */}
          <div style={{ flex: 1, minWidth: 300 }}>
            <Title level={2}>{book.title}</Title>
            
            {/* 评分和订阅人数 */}
            <div style={{ marginBottom: 16 }}>
              {book.pingfen && (
                <Tag color="gold" icon={<StarOutlined />} style={{ fontSize: 16, marginRight: 8 }}>
                   {book.pingfen} 分
                </Tag>
              )}
              <Tag color="green" icon={<UserOutlined />} style={{ fontSize: 16 }}>
                 {subscriptionCount}人订阅
              </Tag>
            </div>

            {/* ✅ 新增：显示分类 */}
            {categories.length > 0 && (
              <div style={{ marginBottom: 16 }}>
                <Text strong style={{ marginRight: 8 }}> 分类：</Text>
                {categories.map((cat, index) => (
                  <Tag 
                    key={index} 
                    color="purple" 
                    icon={<TagsOutlined />}
                    style={{ marginRight: 4, marginBottom: 4 }}
                  >
                    {cat.category2Name}
                  </Tag>
                ))}
              </div>
            )}

            {/* 基本信息 */}
            <Descriptions bordered column={1} size="middle">
              <Descriptions.Item label="作者">
                <Text strong>{book.zuozhe || '未知'}</Text>
              </Descriptions.Item>
              <Descriptions.Item label="出版社">
                {book.chubanshe || '未知'}
              </Descriptions.Item>
              <Descriptions.Item label="出版年份">
                {book.chubannian || '未知'}
              </Descriptions.Item>
              <Descriptions.Item label="页数">
                {book.yeshu ? `${book.yeshu} 页` : '未知'}
              </Descriptions.Item>
              <Descriptions.Item label="定价">
                {book.dingjia || '未知'}
              </Descriptions.Item>
              <Descriptions.Item label="ISBN">
                <Text code>{book.isbn || '未知'}</Text>
              </Descriptions.Item>
            </Descriptions>

            <Divider />

            {/* 订阅按钮 */}
            <Button 
              type="primary" 
              size="large" 
              icon={<BookOutlined />}
              loading={subscribing}
              onClick={handleSubscribe}
              block
            >
              立即借阅
            </Button>
          </div>
        </div>

        <Divider />

        {/* 内容简介 */}
        {book.neirongJianjie && (
          <>
            <Title level={3}>📖 内容简介</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              {book.neirongJianjie}
            </Paragraph>
            <Divider />
          </>
        )}

        {/* 作者简介 */}
        {book.zuozheJianjie && (
          <>
            <Title level={3}>✍️ 作者简介</Title>
            <Paragraph style={{ fontSize: 16, lineHeight: 1.8 }}>
              {book.zuozheJianjie}
            </Paragraph>
            <Divider />
          </>
        )}

        {/* 评价统计 */}
        {(book.wuxingPingjia || book.sixingPingjia || book.sanxingPingjia || book.erxingPingjia || book.yixingPingjia) && (
          <>
            <Title level={3}>⭐ 评价分布</Title>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 16 }}>
              {book.wuxingPingjia && (
                <Tag color="success" style={{ fontSize: 14 }}>
                  ⭐⭐⭐⭐⭐ {book.wuxingPingjia}%
                </Tag>
              )}
              {book.sixingPingjia && (
                <Tag color="processing" style={{ fontSize: 14 }}>
                  ⭐⭐⭐⭐ {book.sixingPingjia}%
                </Tag>
              )}
              {book.sanxingPingjia && (
                <Tag color="warning" style={{ fontSize: 14 }}>
                  ⭐⭐⭐ {book.sanxingPingjia}%
                </Tag>
              )}
              {book.erxingPingjia && (
                <Tag color="orange" style={{ fontSize: 14 }}>
                  ⭐⭐ {book.erxingPingjia}%
                </Tag>
              )}
              {book.yixingPingjia && (
                <Tag color="error" style={{ fontSize: 14 }}>
                  ⭐ {book.yixingPingjia}%
                </Tag>
              )}
            </div>
          </>
        )}

        {/* 评价人数 */}
        {book.pingjiaRenshu && (
          <Paragraph style={{ color: '#666', fontSize: 14 }}>
            共有 <Text strong>{book.pingjiaRenshu}</Text> 人参与评价
          </Paragraph>
        )}
      </Card>
    </div>
  );
};

export default BookDetail;
