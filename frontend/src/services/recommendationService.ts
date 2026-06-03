import api from './api';
import type { Book } from './bookService';

// 推荐结果类型（带推荐理由）
export interface RecommendationResult {
  book: Book;
  reason: string;
}

// 获取个性化推荐
export const getPersonalizedRecommendations = (readerId: number, limit: number = 10): Promise<Book[]> => {
  return api.get<Book[]>(`/recommendations/personalized/${readerId}`, {
    params: { limit }
  }).then(response => response.data);
};

// 获取热门图书
export const getPopularBooks = (limit: number = 10): Promise<Book[]> => {
  return api.get<Book[]>('/recommendations/popular', {
    params: { limit }
  }).then(response => response.data);
};

// 获取同分类推荐
export const getByCategory = (category: string, limit: number = 10): Promise<Book[]> => {
  return api.get<Book[]>('/recommendations/by-category', {
    params: { category, limit }
  }).then(response => response.data);
};

// 获取同作者推荐
export const getByAuthor = (author: string, limit: number = 10): Promise<Book[]> => {
  return api.get<Book[]>('/recommendations/by-author', {
    params: { author, limit }
  }).then(response => response.data);
};

// 获取 AI 智能推荐（带推荐理由）
export const getAIRecommendations = (readerId: number, limit: number = 10): Promise<RecommendationResult[]> => {
  return api.get<RecommendationResult[]>(`/recommendations/ai/${readerId}`, {
    params: { limit }
  }).then(response => response.data);
};
