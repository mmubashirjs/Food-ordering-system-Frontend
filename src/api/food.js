import api from "./axios";

export const getFoods = () => api.get("/foods");

// Admin: add a new food item
export const addFood = (data) => api.post("/foods/add", data);

// Admin: update an existing food item by its MongoDB _id
export const updateFood = (id, data) => api.put(`/foods/${id}`, data);

// Admin: delete a food item by its MongoDB _id
export const deleteFood = (id) => api.delete(`/foods/${id}`);