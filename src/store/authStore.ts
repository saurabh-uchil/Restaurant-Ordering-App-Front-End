import { create } from "zustand";

export type authState = {
    accessToken: string,
    setAccessToken: ()=>void;
}

export type userState = {
    _id:string,
    username: string,
    role: string,
    restaurant: string
}

export const useAuth = create((set) => ({
  accessToken: "",
  setAccessToken: (token:string)=>set({accessToken: token})
}));

export const useCurrentUser = create((set)=>({
    currentUser: {},
    setCurrentUser: (user:userState)=>set({currentUser:user})
}));

export const useKitchenAuth = create((set) => ({
  kitchenAccessToken: "",
  setKitchenAccessToken: (token:string)=>set({kitchenAccessToken: token})
}));

export const useKitchenUser = create((set)=>({
    kitchenUser: {},
    setKitchenUser: (user:userState)=>set({kitchenUser:user})
}));