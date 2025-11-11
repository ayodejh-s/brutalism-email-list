import axios, { AxiosInstance } from "axios";
import { getSession, signOut } from "next-auth/react";

export const baseURL = `${process.env.NEXT_PUBLIC_BACKEND_URL}`;

const api = axios.create({
  baseURL,
});

const createAuthInterceptor = (axiosInstance: AxiosInstance) => {
  axiosInstance.interceptors.request.use(
    async (config) => {
      const session = await getSession();
      if (session?.accessToken) {
        config.headers.Authorization = `Bearer ${session.accessToken}`;
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.status === 401) {
        signOut({
          callbackUrl: "/auth/login",
        });
      }
      return Promise.reject(error);
    }
  );
};

createAuthInterceptor(api);
export default api;
