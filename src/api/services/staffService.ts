import { api } from "../api";

export const addStaffMember = async (restaurantId: string, name: string, accessToken: string) =>{
    const response = await api.post(`/staff/${restaurantId}`, { name }, {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });
    return response.data;
}

export const getStaffMembers = async (restaurantId: string, accessToken: string) =>{
    console.log("Fetching staff members for restaurantId:", restaurantId);
    console.log("Using accessToken:", accessToken);
    const response = await api.get(`/staff/${restaurantId}`, {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });
    return response.data;
}

export const disableStaffMember = async (restaurantId: string, staffId: number, accessToken: string) =>{
    const response = await api.patch(`/staff/${restaurantId}/disable/${staffId}`, {}, {
        headers: {
            Authorization: `Bearer ${accessToken}`
        }
    });
    return response.data;
}

export const staffLogin = async (restaurantId: string, staffId: number, accessCode: string) =>{
    const response = await api.post(`/staff/${restaurantId}/login`, { staffId, accessCode });
    return response.data;
}