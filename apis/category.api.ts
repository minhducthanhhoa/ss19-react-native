import axiosInstance from "../utils/axiosInstance";

export interface Category {
  id: string;
  name: string;
  slug: string;
  articleCount?: number; 
}

export const CategoryService = {
  getAllCategories: async () => {
    const response = await axiosInstance.get('/article-categories/all');
    return response.data.data as Category[];
  },

  getCategoryDetail: async (id: string) => {
    const response = await axiosInstance.get(`/article-categories/detail/${id}`);
    return response.data.data as Category;
  },

  
};
