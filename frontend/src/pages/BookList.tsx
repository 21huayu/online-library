import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Button, Tag, message, Input, Empty, Spin } from 'antd';
import { SearchOutlined, UserOutlined, TagsOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { bookService, type Book, type BookCategory } from '../services/bookService';
import { subscriptionService } from '../services/subscriptionService';
import { useAuth } from '../context/AuthContext';

const { Meta } = Card;

// 定义图书及其订阅人数和分类的类型
interface BookWithDetails extends Book {
  subscriptionCount?: number;
  categories?: BookCategory[];
}

const BookList: React.FC = () => {
  const [books, setBooks] = useState<BookWithDetails[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchBooks();
  }, []);

  // 调试：监控 user 状态变化
  useEffect(() => {
    console.log('=== BookList 中的 user 状态 ===');
    console.log('user:', user);
    console.log('user?.readerId:', user?.readerId);
    console.log('==============================');
  }, [user]);

  const fetchBooks = async (): Promise<void> => {
    try {
      setLoading(true);
      const data = await bookService.getAllBooks();
      
      // 为每本图书获取订阅人数和分类
      const booksWithDetails = await Promise.all(
        data.map(async (book) => {
          try {
            const [count, categories] = await Promise.all([
              bookService.getSubscriptionCount(book.id),
              bookService.getBookCategories(book.id)
            ]);
            return { ...book, subscriptionCount: count, categories };
          } catch (error) {
            console.error(`获取图书 ${book.id} 的详细信息失败:`, error);
            return { ...book, subscriptionCount: 0, categories: [] };
          }
        })
      );
      
      setBooks(booksWithDetails);
    } catch (error) {
      message.error('获取图书列表失败');
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (bookId: number): Promise<void> => {
    console.log('=== 点击订阅按钮 ===');
    console.log('当前 user:', user);
    console.log('user?.readerId:', user?.readerId);
    
    if (!user) {
      message.warning('请先登录');
      navigate('/login');
      return;
    }

    if (!user.readerId) {
      console.error('❌ readerId 为 undefined！');
      console.error('完整的 user 对象:', JSON.stringify(user, null, 2));
      message.error('用户信息不完整，请重新登录');
      return;
    }

    try {
      console.log('准备调用订阅接口:');
      console.log('  - readerId:', user.readerId);
      console.log('  - bookId:', bookId);
      
      await subscriptionService.subscribeBook(user.readerId, bookId);
      message.success('订阅成功！');
      
      // 刷新图书列表以更新订阅人数
      fetchBooks();
    } catch (error: any) {
      console.error('订阅失败:', error);
      const errorMessage = error.response?.data || error.message || '订阅失败';
      const errorMsg = typeof errorMessage === 'object' 
        ? JSON.stringify(errorMessage) 
        : String(errorMessage);
      message.error(errorMsg);
    }
  };

  // 处理点击图书卡片跳转到详情页
  const handleCardClick = (bookId: number): void => {
    navigate(`/books/${bookId}`);
  };

  const handleSearch = async (): Promise<void> => {
    if (!searchTerm.trim()) {
      fetchBooks();
      return;
    }
    
    try {
      setLoading(true);
      // 先按书名搜索，如果没有结果再按作者搜索
      let data = await bookService.searchBooksByTitle(searchTerm);
      if (data.length === 0) {
        data = await bookService.searchBooksByAuthor(searchTerm);
      }
      
      // 为搜索结果添加订阅人数和分类
      const booksWithDetails = await Promise.all(
        data.map(async (book) => {
          try {
            const [count, categories] = await Promise.all([
              bookService.getSubscriptionCount(book.id),
              bookService.getBookCategories(book.id)
            ]);
            return { ...book, subscriptionCount: count, categories };
          } catch (error) {
            console.error(`获取图书 ${book.id} 的详细信息失败:`, error);
            return { ...book, subscriptionCount: 0, categories: [] };
          }
        })
      );
      
      setBooks(booksWithDetails);
    } catch (error) {
      message.error('搜索失败');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = (): void => {
    setSearchTerm('');
    fetchBooks();
  };

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <div style={{ marginBottom: 24, textAlign: 'center' }}>
        <h1 style={{ fontSize: 32, marginBottom: 16 }}>📚 电子图书馆</h1>
        
        <div style={{ maxWidth: 600, margin: '0 auto' }}>
          <Input.Search
            placeholder="搜索书名或作者..."
            allowClear
            enterButton={<SearchOutlined />}
            size="large"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            onSearch={handleSearch}
            style={{ marginBottom: 16 }}
          />
          
          {searchTerm && (
            <Button onClick={handleReset} style={{ marginLeft: 8 }}>
              重置
            </Button>
          )}
        </div>
      </div>

      <Row gutter={[16, 16]}>
        {loading ? (
          <Col span={24}>
            <Spin size="large" tip="加载中..." />
          </Col>
        ) : books.length > 0 ? (
          books.map((book) => (
            <Col xs={24} sm={12} md={8} lg={6} key={book.id}>
              {/* 添加 onClick 事件，点击整个卡片跳转到详情页 */}
              <Card
                hoverable
                onClick={() => handleCardClick(book.id)}
                style={{ cursor: 'pointer' }}
                cover={
                  <img
                    alt={book.title}
                    src={`https://via.placeholder.com/300x200?text=${encodeURIComponent(book.title)}`}
                    style={{ height: 200, objectFit: 'cover' }}
                  />
                }
                actions={[
                  <Button 
                    type="primary" 
                    onClick={(e) => {
                      e.stopPropagation(); // 阻止事件冒泡，避免触发卡片点击
                      handleSubscribe(book.id);
                    }}
                  >
                    立即借阅
                  </Button>
                ]}
              >
                <Meta
                  title={book.title}
                  description={
                    <>
                      <p style={{ margin: '4px 0' }}>
                        <strong>作者：</strong>{book.zuozhe || '未知'}
                      </p>
                      <p style={{ margin: '4px 0' }}>
                        <strong>出版社：</strong>{book.chubanshe || '未知'}
                      </p>
                      
                      {/* ✅ 新增：显示分类标签 */}
                      {book.categories && book.categories.length > 0 && (
                        <div style={{ margin: '8px 0' }}>
                          {book.categories.slice(0, 2).map((cat, index) => (
                            <Tag 
                              key={index} 
                              color="purple" 
                              icon={<TagsOutlined />}
                              style={{ marginRight: 4, marginBottom: 4 }}
                            >
                              {cat.category2Name}
                            </Tag>
                          ))}
                          {book.categories.length > 2 && (
                            <Tag color="default">+{book.categories.length - 2}</Tag>
                          )}
                        </div>
                      )}
                      
                      {/* 显示评分 */}
                      {book.pingfen && (
                        <Tag color="gold">⭐ {book.pingfen}</Tag>
                      )}
                      
                      {/* 显示页数 */}
                      {book.yeshu && (
                        <Tag color="blue">{book.yeshu}页</Tag>
                      )}
                      
                      {/* 显示订阅人数 */}
                      <Tag color="green" icon={<UserOutlined />}>
                         {book.subscriptionCount || 0}人订阅
                      </Tag>
                      
                      {/* 显示 ISBN */}
                      {book.isbn && (
                        <p style={{ margin: '4px 0', fontSize: 12, color: '#999' }}>
                          ISBN: {book.isbn}
                        </p>
                      )}
                    </>
                  }
                />
              </Card>
            </Col>
          ))
        ) : (
          <Col span={24}>
            <Empty description={loading ? "加载中..." : "暂无图书"} />
          </Col>
        )}
      </Row>
    </div>
  );
};

export default BookList;
