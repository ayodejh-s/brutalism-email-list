"use client";
import React from "react";
import { Provider } from "react-redux";
import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MantineProvider } from "@mantine/core";
import { store } from "@/src/redux/store";

const client = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: (error) => {
        if ((error as any)?.response?.status === 401) {
          return false;
        }
        return true;
      },
    },
  },
});

const GlobalProvider = ({ children }: { children: React.ReactNode }) => {
  return (
    <MantineProvider>
      <Provider store={store}>
        <Toaster
          position="top-center"
          richColors
          closeButton
          duration={2000}
          toastOptions={{
            style: { height: "64px" },
          }}
        />

        <SessionProvider>
          <QueryClientProvider client={client}>{children}</QueryClientProvider>
        </SessionProvider>
      </Provider>
    </MantineProvider>
  );
};

export default GlobalProvider;
