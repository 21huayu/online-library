import api from './api';

// 定义图书类型（与后端数据库字段完全一致）
export interface Book {
  id: number;                    // 图书ID（主键）
  ts?: string;                   // 数据时间戳
  title: string;                 // 书名
  pingfen?: number;              // 评分（如8.6）
  pingjiaRenshu?: number;        // 评价人数
  chuban?: string;               // 出版信息原始字符串
  neirongJianjie?: string;       // 内容简介
  zuozheJianjie?: string;        // 作者简介
  zuozhe?: string;               // 作者
  chubanshe?: string;            // 出版社
  chubannian?: string;           // 出版年份/日期
  yeshu?: number;                // 页数
  dingjia?: string;              // 定价（包含货币符号）
  isbn?: string;                 // ISBN号
  wuxingPingjia?: number;        // 五星好评百分比
  sixingPingjia?: number;        // 四星百分比
  sanxingPingjia?: number;       // 三星百分比
  erxingPingjia?: number;        // 二星百分比
  yixingPingjia?: number;        // 一星百分比
}

// 定义图书分类类型
export interface BookCategory {
  category1Id?: number;          // 一级分类ID
  category1Name?: string;        // 一级分类名称
  category2Id: number;           // 二级分类ID
  category2Name: string;         // 二级分类名称
}

export const bookService = {
  getAllBooks: async (): Promise<Book[]> => {
    const response = await api.get<Book[]>('/books/all');
    return response.data;
  },
  
  getBookById: async (id: number): Promise<Book> => {
    const response = await api.get<Book>(`/books/${id}`);
    return response.data;
  },
  
  searchBooksByTitle: async (keyword: string): Promise<Book[]> => {
    const response = await api.get<Book[]>(`/books/search/title?keyword=${keyword}`);
    return response.data;
  },
  
  searchBooksByAuthor: async (keyword: string): Promise<Book[]> => {
    const response = await api.get<Book[]>(`/books/search/author?keyword=${keyword}`);
    return response.data;
  },
  
  createBook: async (bookData: Book): Promise<Book> => {
    const response = await api.post<Book>('/books', bookData);
    return response.data;
  },
  
  updateBook: async (id: number, bookData: Book): Promise<Book> => {
    const response = await api.put<Book>(`/books/${id}`, bookData);
    return response.data;
  },
  
  deleteBook: async (id: number): Promise<void> => {
    await api.delete(`/books/${id}`);
  },
  
  /**
   * 获取图书的订阅人数
   */
  getSubscriptionCount: async (bookId: number): Promise<number> => {
    const response = await api.get<number>(`/books/${bookId}/subscriptions/count`);
    return response.data;
  },
  
  /**
   * 获取图书的分类列表
   */
  getBookCategories: async (bookId: number): Promise<BookCategory[]> => {
    const response = await api.get<BookCategory[]>(`/books/${bookId}/categories`);
    return response.data;
  },
};
