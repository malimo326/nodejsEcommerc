const API_BASE_URL = 'http://localhost:5000/api';

// Generic fetch function with auth
async function apiCall(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    
    const config = {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token && { 'Authorization': `Bearer ${token}` }),
            ...options.headers
        }
    };
    
    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
        const data = await response.json();
        
        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }
        
        return data;
    } catch (error) {
        console.error('API Error:', error);
        throw error;
    }
}

// Auth API
const authAPI = {
    register: async (userData) => {
        return apiCall('/auth/register', {
            method: 'POST',
            body: JSON.stringify(userData)
        });
    },
    
    login: async (credentials) => {
        return apiCall('/auth/login', {
            method: 'POST',
            body: JSON.stringify(credentials)
        });
    },
    
    getMe: async () => {
        return apiCall('/auth/me');
    }
};

// Products API
const productAPI = {
    getAll: async (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return apiCall(`/products${queryString ? `?${queryString}` : ''}`);
    },
    
    getById: async (id) => {
        return apiCall(`/products/${id}`);
    },
    
    create: async (productData) => {
        const formData = new FormData();
        
        Object.keys(productData).forEach(key => {
            if (key === 'images' && productData.images instanceof FileList) {
                Array.from(productData.images).forEach(file => {
                    formData.append('images', file);
                });
            } else if (key !== 'images') {
                formData.append(key, productData[key]);
            }
        });
        
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/products`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Something went wrong');
        return data;
    },
    
    update: async (id, productData) => {
        const formData = new FormData();
        
        Object.keys(productData).forEach(key => {
            if (key === 'images' && productData.images instanceof FileList) {
                Array.from(productData.images).forEach(file => {
                    formData.append('images', file);
                });
            } else if (key !== 'images') {
                formData.append(key, productData[key]);
            }
        });
        
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_BASE_URL}/products/${id}`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });
        
        const data = await response.json();
        if (!response.ok) throw new Error(data.message || 'Something went wrong');
        return data;
    },
    
    delete: async (id) => {
        return apiCall(`/products/${id}`, {
            method: 'DELETE'
        });
    }
};

// Orders API
const orderAPI = {
    create: async (orderData) => {
        return apiCall('/orders', {
            method: 'POST',
            body: JSON.stringify(orderData)
        });
    },
    
    getAll: async () => {
        return apiCall('/orders');
    },
    
    getById: async (id) => {
        return apiCall(`/orders/${id}`);
    },
    
    updateStatus: async (id, status) => {
        return apiCall(`/orders/${id}/status`, {
            method: 'PUT',
            body: JSON.stringify({ status })
        });
    },
    
    delete: async (id) => {
        return apiCall(`/orders/${id}`, {
            method: 'DELETE'
        });
    }
};
