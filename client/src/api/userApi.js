import API from './axios';

export const getUser = (id) => API.get(`/users/${id}`);
export const updateUser = (id, data) => API.put(`/users/${id}`, data);
export const getProfile = () => API.get('/users/profile');