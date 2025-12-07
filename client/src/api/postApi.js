import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5600/api",
});

// Automatically attach token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});


export const fetchPosts = () => API.get('/posts');
export const createPost = (formData) => API.post('/posts', formData);
export const deletePost = (id) => API.delete(`/posts/${id}`);
export const likePost = (id) => API.post(`/posts/${id}/like`);
export const getAllPosts = () => API.get("/posts");
