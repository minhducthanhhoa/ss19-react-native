import axiosInstance from "../utils/axiosInstance";
import { Alert } from 'react-native';

export interface User {
  id: string;
  name: string;
  avatar: string;
}

export interface ArticleCategory {
  id: string;
  name: string;
  slug: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  imageUrl: string;
  author: User;
  category: ArticleCategory;
  likesCount: number;
  commentsCount: number;
  isSaved: boolean;
}

export interface ArticleForm {
  title: string;
  content: string;
  categoryId: string;
  imageUrl: string;
}

export const ArticleService = {
  getArticles: async (page: number = 1, limit: number = 10, search: string = '') => {
    const response = await axiosInstance.get('/articles', {
      params: { page, limit, search }
    });
    return response.data as { data: Article[], meta: any };
  },

  getArticleDetail: async (id: string) => {
    const response = await axiosInstance.get(`/articles/${id}`);
    return response.data.data as Article;
  },

  getMyArticles: async () => {
    const response = await axiosInstance.get('/articles/me/all');
    return response.data.data as Article[];
  },

  getSavedArticles: async () => {
    const response = await axiosInstance.get('/articles/me/saved');
    return response.data.data as Article[];
  },

  toggleSaveArticle: async (id: string) => {
    const response = await axiosInstance.post(`/articles/${id}/save`);
    Alert.alert("Thành công", response.data.message || "Đã cập nhật trạng thái lưu.");
    return response.data; 
  },
  createArticle: async (data: ArticleForm) => {
    const response = await axiosInstance.post('/articles', data);
    Alert.alert("Thành công", "Bài viết đã được tạo.");
    return response.data.data as Article;
  },

  updateArticle: async (id: string, data: Partial<ArticleForm>) => {
    const response = await axiosInstance.put(`/articles/${id}`, data);
    Alert.alert("Thành công", "Bài viết đã được cập nhật.");
    return response.data.data as Article;
  },

  deleteArticle: async (id: string) => {
    await axiosInstance.delete(`/articles/${id}`);
    Alert.alert("Thành công", "Bài viết đã được xóa.");
    return id; 
  },
};
