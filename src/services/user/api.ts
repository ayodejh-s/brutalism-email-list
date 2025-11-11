import { useQuery } from "@tanstack/react-query";
import { userKey } from "./queryKey";
import { useAppDispatch } from "@/src/redux/store";
import { handleErrors } from "@/src/utils/helpers";
import { setUser } from "@/src/redux/userSlice";
import api from "@/src/utils/axios";

export const useUserDataApi = (isAuthenticated: boolean) => {
  const dispatch = useAppDispatch();
  return useQuery({
    queryKey: [userKey.user],
    queryFn: async () => {
      try {
        const response = await api.get("/auth/profile");
        dispatch(setUser(response.data.data));
        return response;
      } catch (err) {
        handleErrors(err);
        throw err;
      }
    },
    enabled: isAuthenticated,
  });
};
