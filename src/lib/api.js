const API_BASE_URL = 'http://localhost:5000/api';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Network error' }));
    throw new Error(error.message || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// Helper function to make API requests
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  // Add auth token if available
  const adminToken = localStorage.getItem('admin_token');
  const regularToken = localStorage.getItem('token');
  
  console.log('🔍 API Request:', { endpoint, adminToken: adminToken ? 'present' : 'missing', regularToken: regularToken ? 'present' : 'missing' });
  
  if (options.headers && options.headers['x-admin-token'] === 'admin' && adminToken) {
    // Admin request - use admin token
    config.headers['x-admin-token'] = adminToken;
    console.log('🔐 Using admin token for admin request');
  } else if (adminToken && !options.headers?.['x-admin-token']) {
    // Admin request without explicit flag - still use admin token
    config.headers['x-admin-token'] = adminToken;
    console.log('🔐 Using admin token for implicit admin request');
  } else if (regularToken && !adminToken) {
    // Regular user request
    config.headers.Authorization = `Bearer ${regularToken}`;
    console.log('🔐 Using regular token for user request');
  } else {
    console.log('⚠️ No token available for request');
  }

  console.log('📤 Making request to:', url);
  const response = await fetch(url, config);
  console.log('📥 Response status:', response.status);
  
  return handleResponse(response);
};

// Auth API
export const authAPI = {
  register: (userData) => apiRequest('/auth/register', {
    method: 'POST',
    body: JSON.stringify(userData),
  }),

  login: (credentials) => apiRequest('/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  getProfile: () => apiRequest('/auth/profile'),

  updateProfile: (userData) => apiRequest('/auth/profile', {
    method: 'PUT',
    body: JSON.stringify(userData),
  }),

  changePassword: (passwordData) => apiRequest('/auth/change-password', {
    method: 'PUT',
    body: JSON.stringify(passwordData),
  }),
};

// Products API
export const productsAPI = {
  getAll: (params = {}) => {
    const searchParams = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== '') {
        searchParams.append(key, value);
      }
    });
    return apiRequest(`/products?${searchParams.toString()}`);
  },

  getById: (id) => apiRequest(`/products/${id}`),

  getFeatured: () => apiRequest('/products/featured'),

  getCategories: () => apiRequest('/products/categories'),
};

// Orders API
export const ordersAPI = {
  create: (orderData) => apiRequest('/orders', {
    method: 'POST',
    body: JSON.stringify(orderData),
  }),

  getUserOrders: () => apiRequest('/orders/my-orders'),

  getOrderDetails: (orderId) => apiRequest(`/orders/my-orders/${orderId}`),
};

// Admin API
export const adminAPI = {
  login: (credentials) => apiRequest('/auth/admin/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  }),

  logout: () => apiRequest('/auth/admin/logout', {
    method: 'POST',
  }),

  getDashboardStats: () => {
    return apiRequest('/admin/dashboard/stats', {
      headers: {
        'x-admin-token': 'admin', // Flag to indicate this is an admin request
      },
    });
  },

  getAllUsers: () => {
    return apiRequest('/admin/users', {
      headers: {
        'x-admin-token': 'admin', // Flag to indicate this is an admin request
      },
    });
  },

  updateUser: (userId, userData) => {
    return apiRequest(`/admin/users/${userId}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
      headers: {
        'x-admin-token': 'admin', // Flag to indicate this is an admin request
      },
    });
  },

  deleteUser: (userId) => {
    return apiRequest(`/admin/users/${userId}`, {
      method: 'DELETE',
      headers: {
        'x-admin-token': 'admin', // Flag to indicate this is an admin request
      },
    });
  },

  getAllOrders: () => {
    return apiRequest('/orders', {
      headers: {
        'x-admin-token': 'admin', // Flag to indicate this is an admin request
      },
    });
  },

  updateOrderStatus: (orderId, status) => {
    return apiRequest(`/orders/${orderId}/status`, {
      method: 'PUT',
      body: JSON.stringify({ status }),
      headers: {
        'x-admin-token': 'admin', // Flag to indicate this is an admin request
      },
    });
  },

  getAnalytics: () => {
    return apiRequest('/admin/analytics', {
      headers: {
        'x-admin-token': 'admin', // Flag to indicate this is an admin request
      },
    });
  },
};

// Health check
export const healthCheck = () => fetch('http://localhost:5000/health').then(handleResponse); 