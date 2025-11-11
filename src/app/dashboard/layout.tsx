"use client";
import React from "react";
import { useDisclosure } from "@mantine/hooks";
import { AppShell, Burger } from "@mantine/core";
import Sidebar from "./_components/sidebar";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { useAppSelector } from "@/src/redux/store";
import { Avatar, Button, Iconify } from "@/src/components/elements";
import { useUserDataApi } from "@/src/services/user/api";
import { colors } from "@/src/utils/constants";
import Header from "./_components/header";

interface Props {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
  const { status } = useSession();
  const [opened, { toggle }] = useDisclosure();
  const { data, isLoading } = useUserDataApi(status === "authenticated");
  const { user } = useAppSelector((state) => state.user);

  if (data === undefined || (isLoading && user)) {
    return (
      <section className="flex h-screen items-center justify-center">
        <Button
          title=""
          isLoading={true}
          variant="transparent"
          size="lg"
          customStyle="w-max"
        />
      </section>
    );
  }

  return (
    <AppShell
      navbar={{
        width: 250,
        breakpoint: "sm",
        collapsed: { mobile: !opened },
      }}
      // padding="md"
      styles={{
        root: {
          backgroundColor: colors.lightGray,
        },
        navbar: {
          backgroundColor: colors.lightGray,
        },
      }}
    >
      <AppShell.Navbar
        pt="md"
        pb="lg"
        className="border-r border-theme-border!"
      >
        <Sidebar toggle={toggle} />
      </AppShell.Navbar>

      <AppShell.Main className="flex flex-col h-dvh overflow-auto">
        <Header />
        <div className="h-16"/>
        <main className="max-h-[calc(100vh-60px)] flex-1">{children}</main>
      </AppShell.Main>
    </AppShell>
  );
};

export default DashboardLayout;
