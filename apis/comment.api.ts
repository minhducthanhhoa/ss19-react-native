import axiosInstance from "../utils/axiosInstance";
import { User, Article } from './post.api';
import { Alert } from 'react-native';

export interface Comment {
    id: string;
    text: string;
    user: User;
    article: Partial<Article>; 
    parentCommentId: string | null; 
    likesCount: number;
    replies?: Comment[]; 
    createdAt: string; 
    isLiked: boolean; 
}

export interface CommentForm {
    text: string;
    articleId: string;
    parentCommentId?: string; 
}

export const CommentService = {
    getCommentsByArticle: async (articleId: string) => {
        const response = await axiosInstance.get(`/comments/article/${articleId}`);
        return response.data.data as Comment[];
    },

    createComment: async (data: CommentForm) => {
        const response = await axiosInstance.post('/comments', data);
        Alert.alert("Thành công", "Bình luận của bạn đã được gửi.");
        return response.data.data as Comment;
    },

    deleteComment: async (commentId: string) => {
        await axiosInstance.delete(`/comments/${commentId}`);
        Alert.alert("Thành công", "Bình luận đã được xóa.");
        return commentId;
    },

    toggleLike: async (targetId: string, type: 'article' | 'comment') => {
        const response = await axiosInstance.post('/likes/toggle', {
            targetId,
            targetType: type 
        });
        const message = response.data.message || 'Đã cập nhật trạng thái Like.';
        return { message };
    }
};
