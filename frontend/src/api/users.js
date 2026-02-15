import axios from 'axios';

const JSONPLACEHOLDER_API = 'https://jsonplaceholder.typicode.com';

export const usersAPI = {
  // Get all users from JSONPlaceholder
  getUsers: async () => {
    const response = await axios.get(`${JSONPLACEHOLDER_API}/users`);
    return response.data;
  },

  // Get single user
  getUser: async (id) => {
    const response = await axios.get(`${JSONPLACEHOLDER_API}/users/${id}`);
    return response.data;
  },

  // Search users (client-side)
  searchUsers: (users, query) => {
    if (!query) return users;
    
    const lowerQuery = query.toLowerCase();
    return users.filter(user => 
      user.name.toLowerCase().includes(lowerQuery) ||
      user.email.toLowerCase().includes(lowerQuery) ||
      user.username.toLowerCase().includes(lowerQuery)
    );
  },

  // Sort users (client-side)
  sortUsers: (users, order = 'asc') => {
    return [...users].sort((a, b) => {
      const nameA = a.name.toLowerCase();
      const nameB = b.name.toLowerCase();
      
      if (order === 'asc') {
        return nameA > nameB ? 1 : -1;
      } else {
        return nameA < nameB ? 1 : -1;
      }
    });
  },

  // Paginate users (client-side)
  paginateUsers: (users, page = 1, perPage = 10) => {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    
    return {
      data: users.slice(start, end),
      currentPage: page,
      totalPages: Math.ceil(users.length / perPage),
      totalUsers: users.length,
      hasMore: end < users.length
    };
  }
};
