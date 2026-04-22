import axios from "axios";

const API = axios.create({
  baseURL: "http://192.168.2.5/lks-backend/public/api/v1", // ganti sesuai base_url kamu
  headers: {
    "Accept": "application/json",
  },
});

// inject token kalau ada
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;