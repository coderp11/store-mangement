import axios from "axios";

export const API = axios.create({
  baseURL: "http://localhost:5000",
});

// ✅ Attach token to every request
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    console.log("🔐 AUTH HEADER:", token ? `Bearer ${token}` : "undefined");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);
