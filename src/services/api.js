import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: async (name, email, password) => {
    const response = await api.post("/user/register", {
      name,
      email,
      password,
    });
    return response.data;
  },
  login: async (email, password) => {
    const response = await api.post("/user/login", { email, password });
    return response.data;
  },
  getCurrentUser: async () => {
    const response = await api.get("/user/me");
    return response.data;
  },
  updateProfile: async (name, email) => {
    const response = await api.put("/user/profile", { name, email });
    return response.data;
  },
  changePassword: async (currentPassword, newPassword) => {
    const response = await api.put("/user/password", {
      currentPassword,
      newPassword,
    });
    return response.data;
  },
};

// Tasks API
export const tasksAPI = {
  getTasks: async () => {
    const response = await api.get("/tasks/gp");
    return response.data;
  },
  createTask: async (taskData) => {
    const response = await api.post("/tasks/gp", taskData);
    return response.data;
  },
  getTaskById: async (id) => {
    const response = await api.get(`/tasks/${id}/gp`);
    return response.data;
  },
  updateTask: async (id, taskData) => {
    const response = await api.put(`/tasks/${id}/gp`, taskData);
    return response.data;
  },
  deleteTask: async (id) => {
    const response = await api.delete(`/tasks/${id}/gp`);
    return response.data;
  },
};

export default api;
