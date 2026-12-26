import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addStaffMember, getMenu, getRestaurant, getRestaurantStats } from "../services/restaurantService";

export const useRestuarant = (slug:string) =>{
    return  useQuery({
        queryKey:['restaurant'],
        queryFn: ()=> getRestaurant(slug),
    });
}

export const useGetMenu = (slug:string)=>{
    return  useQuery({
        queryKey:['menu'],
        queryFn: ()=> getMenu(slug),
    });
}

export const useGetRestaurantStats = (restaurantId:string)=>{
    return  useQuery({
        queryKey:['restaurantStats'],   
        queryFn: ()=> getRestaurantStats(restaurantId),
    });
}

export const useAddStaffMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      restaurantId,
      name,
      accessToken,
    }: {
      restaurantId: string;
      name: string;
      accessToken: string;
    }) => addStaffMember(restaurantId, name, accessToken),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["staff"],
      });
    },
  });
};