
// API service for making HTTP requests

export const API_URL = 'http://localhost:5000/api';

// Helper function to get auth token
const getToken = (): string | null => {
  return localStorage.getItem('token');
};

// Base fetch function with authorization
const fetchWithAuth = async (endpoint: string, options: RequestInit = {}) => {
  const token = getToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };
  
  if (token) {
    headers['x-auth-token'] = token;
  }
  
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });
  
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'API request failed');
  }
  
  return response.json();
};

// API functions
export const api = {
  // Auth endpoints
  auth: {
    login: (credentials: { email: string; password: string }) => 
      fetchWithAuth('/users/login', {
        method: 'POST',
        body: JSON.stringify(credentials),
      }),
    
    register: (userData: { name: string; email: string; password: string }) => 
      fetchWithAuth('/users/register', {
        method: 'POST',
        body: JSON.stringify(userData),
      }),
    
    getProfile: () => fetchWithAuth('/users/profile'),
  },
  
  // Products endpoints
  products: {
    getAll: (category?: string) => {
      const queryString = category && category !== 'all' ? `?category=${category}` : '';
      return fetchWithAuth(`/products${queryString}`);
    },
    
    getById: (id: string) => fetchWithAuth(`/products/${id}`),
  },
  
  // Cart endpoints
  cart: {
    getItems: () => fetchWithAuth('/cart'),
    
    addItem: (productId: string, quantity: number) => 
      fetchWithAuth('/cart/add', {
        method: 'POST',
        body: JSON.stringify({ productId, quantity }),
      }),
    
    updateQuantity: (productId: string, quantity: number) => 
      fetchWithAuth(`/cart/update/${productId}`, {
        method: 'PUT',
        body: JSON.stringify({ quantity }),
      }),
    
    removeItem: (productId: string) => 
      fetchWithAuth(`/cart/remove/${productId}`, {
        method: 'DELETE',
      }),
  },
  
  // Orders endpoints
  orders: {
    create: (orderData: {
      products: Array<{ product: string; quantity: number }>;
      shippingAddress: {
        address: string;
        city: string;
        postalCode: string;
        country: string;
      };
    }) => 
      fetchWithAuth('/orders', {
        method: 'POST',
        body: JSON.stringify(orderData),
      }),
    
    getMyOrders: () => fetchWithAuth('/orders/my-orders'),
  },
};

export default api;
