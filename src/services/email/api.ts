import { useQuery } from "@tanstack/react-query";
import { handleErrors } from "@/src/utils/helpers";
import api from "@/src/utils/axios";
import { emails } from "./queryKey";
import { Email, EmailsCount } from "./interface";
import { PaginationMeta } from "@/src/app/lib/types";

export const useEmailsCount = () => {
  return useQuery<EmailsCount>({
    queryKey: [emails.emailsCount],
    queryFn: async () => {
      try {
        const response = await api.get("/emails/counts");
        return response.data.data;
      } catch (err) {
        handleErrors(err);
        throw err;
      }
    },
  });
};

export const useEmails = (params: Record<string, any>) => {
  return useQuery<{
    data: Email[];
    pagination: PaginationMeta;
  }>({
    queryKey: [emails.emails, params],
    queryFn: async () => {
      try {
        const response = await api.get("/emails", { params });
        return response.data;
      } catch (err) {
        handleErrors(err);
        throw err;
      }
    },
  });
};
