const BASE_URL = 'http://localhost:5000/api';

/**
 * Standard utility to make calls to the Express backend.
 * Automatically injects the JWT token from localStorage.
 * 
 * @param {string} endpoint - The API endpoint path (e.g., '/auth/login')
 * @param {object} options - Fetch options (method, body, headers)
 * @returns {Promise<any>} Response JSON data
 */
export const apiCall = async (endpoint, options = {}) => {
    const url = `${BASE_URL}${endpoint}`;
    
    // Set headers
    const headers = {
        'Content-Type': 'application/json',
        ...options.headers
    };

    // Attach JWT if present
    const token = localStorage.getItem('token');
    if (token) {
        headers['Authorization'] = `Bearer ${token}`;
    }

    const fetchOptions = {
        ...options,
        headers
    };

    // Stringify body if it is an object
    if (options.body && typeof options.body === 'object') {
        fetchOptions.body = JSON.stringify(options.body);
    }

    try {
        const response = await fetch(url, fetchOptions);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Something went wrong');
        }

        return data;
    } catch (error) {
        console.error(`API Call failed to ${endpoint}:`, error.message);
        throw error;
    }
};
