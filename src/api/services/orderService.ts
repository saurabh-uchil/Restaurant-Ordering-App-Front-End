import { api } from "../api";
import type { OrderItem } from "../apihooks/useOrder";

export const createOrder = async (items: OrderItem[], table:string | null, restaurantId:string) =>{
    const response = await api.post('/orders', {items, table, restaurantId});
    return response.data;
}

export const getOrderById = async(orderId: string)=>{
    const response =  await api.get(`/orders/${orderId}`);
    return response.data;
}

export const getOrdersByRestaurantId = async(restaurantId: string)=>{
    const response = await api.get(`/orders/restaurant/${restaurantId}`);
    return response.data;
}

export const getActiveOrdersByRestaurantId = async(restaurantId: string)=>{
    const response = await api.get(`/orders/restaurant/${restaurantId}/active`);
    return response.data;
}

export const editOrderStatus = async(orderId: string, newStatus: string)=>{
    const response = await api.patch(`/orders/${orderId}/status`, {newStatus});
    return response.data;
}

export const getCompletedOrdersByRestaurantId = async(restaurantId: string)=>{
    const response = await api.get(`/orders/restaurant/${restaurantId}/completed`);
    return response.data;
}

export const createSession = async(restaurantId: string, table: string)=>{

    const response = await api.post(`/session`, {restaurantId, table: parseInt(table)});
    return response.data;
}

export const validateSession = async()=>{
    const response = await api.get(`/session/isValid`);
    return response.data;
}

export const checkActiveSession = async(restaurantId: string, table: string)=>{
    const response = await api.get(`/session/active?restaurantId=${restaurantId}&table=${table}`);
    return response.data;
}

export const getOrdersBySessionId = async()=>{
    const response = await api.get(`/orders/session/current`);
    return response.data;
}

export const joinSession = async (sessionId: string) => {
  const response = await api.post("/session/join", {
    sessionId,
  });

  return response.data;
};

export const getActiveSessionsByRestaurantId = async (restaurantId: string) => {
  const response = await api.get(`/session/${restaurantId}/active`);
  return response.data;
}

export const closeSession = async (sessionId: string) => {
  const response = await api.patch(`/session/${sessionId}/close`);
  return response.data;
};