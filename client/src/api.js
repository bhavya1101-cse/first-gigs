import axios from "axios";

const api = axios.create({
  baseURL: (import.meta.env.VITE_API_URL || "http://localhost:5000").trim().replace(/\/+$/, "") + "/api",
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const errorText = (err, fallback = "Something went wrong. Please try again.") =>
  err?.response?.data?.error || (err?.code === "ERR_NETWORK" ? "Can't reach the server. Is the API running?" : fallback);

export default api;
