// src/api.js
import axios from "axios";

// Create Axios instance
const API = axios.create({
 baseURL: "https://skill-forge-back.vercel.app/api",
});

// ✅ Request interceptor to attach token automatically
API.interceptors.request.use(
  (config) => {
    // Get token from localStorage
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
