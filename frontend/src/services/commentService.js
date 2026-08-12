import api from './api';

export const commentService = {
  getCommentsByPost: async (postId) => {
    const response = await api.get(`/posts/${postId}/comments/`);
    return response.data;
  },

  addComment: async (postId, content) => {
    const response = await api.post(`/posts/${postId}/comments/`, { content });
    return response.data;
  },

  deleteComment: async (commentId) => {
    const response = await api.delete(`/comments/${commentId}/`);
    return response.data;
  },

  getAdminComments: async () => {
    const response = await api.get('/admin/comments/');
    return response.data;
  },

  deleteAdminComment: async (commentId) => {
    const response = await api.delete(`/admin/comments/${commentId}/`);
    return response.data;
  },
};
