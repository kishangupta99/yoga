import axios from 'axios';

// Create an instance of axios for your API calls
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Your backend URL
  headers: {
    'Content-Type': 'application/json',
  },
});

/*
  This logic automatically attaches your login token to every API request.
  It checks localStorage for a 'token' and adds it to the request header.
  This is crucial for accessing protected backend routes.
*/
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;