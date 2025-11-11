import api from "@/src/utils/axios";
import { handleErrors } from "@/src/utils/helpers";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";

const prefix = "auth";

export const useLoginApi = () => {
  return useMutation({
    mutationFn: async (data: Record<string, any>) => {
      const response = await api.post(`${prefix}/login`, data);
      return response.data.data;
    },
    onError: (err) => {
      handleErrors(err);
    },
  });
};

export const useLogOutApi = () => {
  return useMutation({
    mutationFn: async () => {
      const response = await api.post(`logout`);
      return response;
    },
    onError: (err) => {
      handleErrors(err);
    },
    onSuccess: (response) => {
      toast.success(response.data.message);
    },
  });
};
