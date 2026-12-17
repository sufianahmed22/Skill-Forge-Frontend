// src/api.js
import axios from "axios";

// Create Axios instance. Backend URL comes from the environment (set
// VITE_API_URL in .env.local, or your hosting provider's env vars) rather
// than being hardcoded, so the same build can point at different
// deployments (local, staging, production) without a code change.
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://skill-forge-back.vercel.app/api",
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
