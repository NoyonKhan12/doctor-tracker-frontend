import axios from "axios";

export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem("token");
    }
    return Promise.reject(error);
  }
);

export function getApiError(error, fallback = "Something went wrong") {
  return (
    error?.response?.data?.message ||
    (error?.code === "ERR_NETWORK" ? "Cannot reach the server" : null) ||
    error?.message ||
    fallback
  );
}

export function getApiFieldErrors(error) {
  return error?.response?.data?.errors || null;
}

export default api;
