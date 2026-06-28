import api from "./axios";

// Place a new order (requires auth token)
export const placeOrder = (data) => api.post("/orders/place", data);

// Get all orders — admin only
export const getOrders = () => api.get("/orders");

// Update order status — admin only
export const updateOrderStatus = (id, orderStatus) =>
  api.put(`/orders/${id}`, { orderStatus });
