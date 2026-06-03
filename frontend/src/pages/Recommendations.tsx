import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Tabs, Tag, Empty, Spin, message, Button, Tooltip } from 'antd';
import type { TabsProps } from 'antd';
import { FireOutlined, StarOutlined, RobotOutlined, ReloadOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getPersonalizedRecommendations, getPopularBooks, getAIRecommendations, type RecommendationResult } from '../services/recommendationService';
import { subscriptionService } from '../services/subscriptionService';
import { type Book } from '../services/bookService';

const Recommendations: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState<boolean>(false);
  const [aiLoading, setAiLoading] = useState<boolean>(false);
  const [popularLoading, setPopularLoading] = useState<boolean>(false);
  const [personalizedBooks, setPersonalizedBooks] = useState<Book[]>([]);
  const [popularBooks, setPopularBooks] = useState<Book[]>([]);
  const [aiRecommendations, setAiRecommendations] = useState<RecommendationResult[]>([]);

  // 加载个性化推荐
  useEffect(() => {
    if (user?.readerId) {
      loadPersonalizedRecommendations();
      loadAIRecommendations();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  // 加载热门图书
  useEffect(() => {
    loadPopularBooks();
  }, []);

  const loadPersonalizedRecommendations = async (): Promise<void> => {
    try {
      setLoading(true);
      const data = await getPersonalizedRecommendations(user!.readerId, 12);
      setPersonalizedBooks(data);
    } catch (error) {
      console.error('加载个性化推荐失败:', error);
      message.error('加载个性化推荐失败');
    } finally {
      setLoading(false);
    }
  };

  const loadPopularBooks = async (): Promise<void> => {
    try {
      setPopularLoading(true);
      const data = await getPopularBooks(12);
      setPopularBooks(data);
    } catch (error) {
      console.error('加载热门图书失败:', error);
      message.error('加载热门图书失败');
    } finally {
      setPopularLoading(false);
    }
  };

  const loadAIRecommendations = async (): Promise<void> => {
    try {
      setAiLoading(true);
      const data = await getAIRecommendations(user!.readerId, 8);
      setAiRecommendations(data);
    } catch (error) {
      console.error('加载 AI 推荐失败:', error);
      message.error('加载 AI 推荐失败');
    } finally {
      setAiLoading(false);
    }
  };

  const handleSubscribe = async (bookId: number): Promise<void> => {
    if (!user) {
      message.warning('请先登录');
      navigate('/login');
      return;
    }

    try {
      await subscriptionService.subscribeBook(user.readerId, bookId);
      message.success('订阅成功！');
      // 重新加载推荐列表
      loadPersonalizedRecommendations();
      loadAIRecommendations();
      loadPopularBooks();
    } catch (error: any) {
      const errorMessage = error.response?.data || error.message || '订阅失败';
      const errorMsg = typeof errorMessage === 'object' 
        ? JSON.stringify(errorMessage) 
        : String(errorMessage);
      message.error(errorMsg);
    }
  };

  const handleBookClick = (bookId: number) => {
    navigate(`/books/${bookId}`);
  };

  const renderBookCard = (book: Book) => (
    <Col xs={24} sm={12} md={8} lg={6} key={book.id}>
      <Card
        hoverable
        onClick={() => handleBookClick(book.id)}
        cover={
          <img 
            alt={book.title} 
            src={`https://via.placeholder.com/300x400?text=${encodeURIComponent(book.title)}`} 
            style={{ height: 240, objectFit: 'cover', cursor: 'pointer' }} 
          />
        }
        actions={[
          <Tooltip title="订阅这本书">
            <span 
              onClick={(e) => {
                e.stopPropagation();
                handleSubscribe(book.id);
              }} 
              style={{ cursor: 'pointer', color: '#1890ff' }}
            >
              立即借阅
            </span>
          </Tooltip>
        ]}
      >
        <Card.Meta
          title={
            <div style={{ 
              fontSize: 14, 
              fontWeight: 500, 
              overflow: 'hidden', 
              textOverflow: 'ellipsis', 
              whiteSpace: 'nowrap' 
            }}>
              {book.title}
            </div>
          }
          description={
            <>
              <p style={{ margin: '4px 0', color: '#666', fontSize: 12 }}>
                作者：{book.zuozhe || '未知'}
              </p>
              <p style={{ margin: '4px 0', color: '#666', fontSize: 12 }}>
                出版社：{book.chubanshe || '未知'}
              </p>
              <div style={{ marginTop: 8 }}>
                {book.pingfen && (
                  <Tag color="gold">
                    ⭐ {book.pingfen}
                  </Tag>
                )}
                {book.pingjiaRenshu && (
                  <Tag color="blue">
                    {book.pingjiaRenshu} 人评价
                  </Tag>
                )}
              </div>
            </>
          }
        />
      </Card>
    </Col>
  );

  const renderAIBookCard = (result: RecommendationResult) => (
    <Col xs={24} sm={12} md={8} lg={6} key={result.book.id}>
      <Card
        hoverable
        onClick={() => handleBookClick(result.book.id)}
        cover={
          <img 
            alt={result.book.title} 
            src={`https://via.placeholder.com/300x400?text=${encodeURIComponent(result.book.title)}`} 
            style={{ height: 240, objectFit: 'cover', cursor: 'pointer' }} 
          />
        }
        actions={[
          <Tooltip title="订阅这本书">
            <span 
              onClick={(e) => {
                e.stopPropagation();
                handleSubscribe(result.book.id);
              }} 
              style={{ cursor: 'pointer', color: '#1890ff' }}
            >
              立即借阅
            </span>
          </Tooltip>
        ]}
      >
        <Card.Meta
          title={
            <div style={{ 
              fontSize: 14, 
              fontWeight: 500, 
              overflow: 'hidden', 
              textOverflow: 'ellipsis', 
              whiteSpace: 'nowrap' 
            }}>
              {result.book.title}
            </div>
          }
          description={
            <>
              <p style={{ margin: '4px 0', color: '#666', fontSize: 12 }}>
                作者：{result.book.zuozhe || '未知'}
              </p>
              <p style={{ margin: '4px 0', color: '#666', fontSize: 12 }}>
                出版社：{result.book.chubanshe || '未知'}
              </p>
              <div style={{ 
                marginTop: 8, 
                padding: '8px', 
                backgroundColor: '#f0f5ff', 
                borderRadius: '4px',
                fontSize: '11px',
                color: '#165dff'
              }}>
                <RobotOutlined style={{ marginRight: 4 }} />
                {result.reason || 'AI 为你智能推荐'}
              </div>
              <div style={{ marginTop: 8 }}>
                {result.book.pingfen && (
                  <Tag color="gold">
                    ⭐ {result.book.pingfen}
                  </Tag>
                )}
                {result.book.pingjiaRenshu && (
                  <Tag color="blue">
                    {result.book.pingjiaRenshu} 人评价
                  </Tag>
                )}
              </div>
            </>
          }
        />
      </Card>
    </Col>
  );

  const items: TabsProps['items'] = [
    {
      key: '1',
      label: (
        <span>
          <RobotOutlined /> AI 智能推荐
        </span>
      ),
      children: user?.readerId ? (
        aiLoading ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <Spin size="large" />
            <p style={{ marginTop: 16 }}>AI 正在为你精心挑选...</p>
          </div>
        ) : aiRecommendations.length > 0 ? (
          <Row gutter={[16, 16]}>
            {aiRecommendations.map(renderAIBookCard)}
          </Row>
        ) : (
          <Empty description="暂无 AI 推荐，快去订阅一些图书吧！" />
        )
      ) : (
        <Empty 
          description={<span>请先登录查看 AI 推荐</span>}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="primary" onClick={() => navigate('/login')}>
            去登录
          </Button>
        </Empty>
      ),
    },
    {
      key: '2',
      label: (
        <span>
          <StarOutlined /> 为你推荐
        </span>
      ),
      children: user?.readerId ? (
        loading ? (
          <Spin size="large" />
        ) : personalizedBooks.length > 0 ? (
          <Row gutter={[16, 16]}>
            {personalizedBooks.map(renderBookCard)}
          </Row>
        ) : (
          <Empty description="暂无个性化推荐，快去订阅一些图书吧！" />
        )
      ) : (
        <Empty 
          description={<span>请先登录查看个性化推荐</span>}
          image={Empty.PRESENTED_IMAGE_SIMPLE}
        >
          <Button type="primary" onClick={() => navigate('/login')}>
            去登录
          </Button>
        </Empty>
      ),
    },
    {
      key: '3',
      label: (
        <span>
          <FireOutlined /> 热门推荐
        </span>
      ),
      children: popularLoading ? (
        <Spin size="large" />
      ) : popularBooks.length > 0 ? (
        <Row gutter={[16, 16]}>
          {popularBooks.map(renderBookCard)}
        </Row>
      ) : (
        <Empty description="暂无热门推荐" />
      ),
    },
  ];

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 24 
      }}>
        <h2 style={{ margin: 0 }}>📖 智能推荐</h2>
        {user && (
          <Tooltip title="刷新推荐">
            <Button 
              icon={<ReloadOutlined />} 
              onClick={() => {
                loadPersonalizedRecommendations();
                loadAIRecommendations();
                loadPopularBooks();
              }}
              loading={loading || aiLoading || popularLoading}
            >
              刷新
            </Button>
          </Tooltip>
        )}
      </div>
      <Tabs defaultActiveKey="1" items={items} />
    </div>
  );
};

export default Recommendations;
