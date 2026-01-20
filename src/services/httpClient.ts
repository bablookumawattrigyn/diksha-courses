import axios from 'axios';

export const httpClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'https://lb-dikshacourses.diksha.gov.in/v1',
  timeout: 20000,
});

httpClient.interceptors.request.use(
  (config) => {
    // Add auth token if available
    const token = localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle errors centrally
    if (error.response?.status === 401) {
      // Handle unauthorized
    }
    return Promise.reject(error);
  }
);
