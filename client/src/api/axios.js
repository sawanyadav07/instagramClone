import axios from "axios";

const API = axios.create({
 baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true, // if using cookies
});

// Auto add token to headers
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
