import axios from './axios';

export const authAPI = {
  login: async (email, password) => {
    const response = await axios.post('/auth/login', { email, password });
    return response.data;
  },

  register: async (name, email, password) => {
    const response = await axios.post('/auth/register', { name, email, password });
    return response.data;
  },

  getMe: async (token) => {
    const response = await axios.get('/auth/me', {
      headers: { Authorization: `Bearer ${token}` }
    });
    return response.data.user;
  },

  logout: async () => {
    const response = await axios.post('/auth/logout');
    return response.data;
  }
};
