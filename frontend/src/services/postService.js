import api from './api';

export const postService = {
  getPosts: async (params = {}) => {
    const response = await api.get('/posts/', { params });
    return response.data;
  },

  getPostById: async (id) => {
    const response = await api.get(`/posts/${id}/`);
    return response.data;
  },

  createPost: async (postData) => {
    const response = await api.post('/posts/', postData);
    return response.data;
  },

  updatePost: async (id, postData) => {
    const response = await api.put(`/posts/${id}/`, postData);
    return response.data;
  },

  deletePost: async (id) => {
    const response = await api.delete(`/posts/${id}/`);
    return response.data;
  },

  getMyPosts: async () => {
    const response = await api.get('/my-posts/');
    return response.data;
  },

  getUserDashboardStats: async () => {
    const response = await api.get('/user-dashboard/');
    return response.data;
  },

  getAdminStats: async () => {
    const response = await api.get('/admin/stats/');
    return response.data;
  },

  getAdminPosts: async () => {
    const response = await api.get('/admin/posts/');
    return response.data;
  },

  deleteAdminPost: async (id) => {
    const response = await api.delete(`/admin/posts/${id}/`);
    return response.data;
  },
};
