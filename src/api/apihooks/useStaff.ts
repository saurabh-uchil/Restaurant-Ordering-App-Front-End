import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  addStaffMember,
  disableStaffMember,
  getStaffMembers,
  staffLogin,
} from "../services/staffService";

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

export const useGetStaffMembers = (
  restaurantId: string,
  accessToken: string,
) => {
  return useQuery({
    queryKey: ["staff"],
    queryFn: () => getStaffMembers(restaurantId, accessToken),
  });
};

export const useDisableStaffMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      restaurantId,
      staffId,
      accessToken,
    }: {
      restaurantId: string;
      staffId: number;
      accessToken: string;
    }) => disableStaffMember(restaurantId, staffId, accessToken),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["staff"],
      });
    },
  });
};

export const useLoginStaffMember = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      restaurantId,
      staffId,  
    accessCode,
    }: {
      restaurantId: string;
      staffId: number;
      accessCode: string;
    }) => staffLogin(restaurantId, staffId, accessCode),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["staff"],
      });
    },
  });
}