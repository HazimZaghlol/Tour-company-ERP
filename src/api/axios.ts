import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://52bf79b93c99.ngrok-free.app/api/",
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "69420",
  },
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token");
    if (token && config.url !== "users/login") {
      try {
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        sessionStorage.removeItem("user");
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);
