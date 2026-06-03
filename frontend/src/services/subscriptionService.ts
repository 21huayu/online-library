import api from './api';

// 定义订阅类型（与后端数据库字段完全一致）
export interface Subscription {
  subId: number;                 // 订阅ID（主键）
  readerId: number;              // 读者ID
  bookId: number;                // 图书ID
  subscribeTime?: string;        // 订阅时间
}

export const subscriptionService = {
  subscribeBook: async (readerId: number, bookId: number): Promise<Subscription> => {
    const response = await api.post<Subscription>('/subscriptions', { readerId, bookId });
    return response.data;
  },
  
  cancelSubscription: async (subId: number): Promise<void> => {
    await api.delete(`/subscriptions/${subId}`);
  },
  
  getMySubscriptions: async (readerId: number): Promise<Subscription[]> => {
    const response = await api.get<Subscription[]>(`/subscriptions/reader/${readerId}`);
    return response.data;
  },
};
