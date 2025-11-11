import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import { authOptions } from "../lib/auth";

interface Props {
  children: ReactNode;
}
const AuthLayout = async ({ children }: Props) => {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <section className="bg-gray-100 flex items-center justify-center min-h-screen page_pad">
      {children}
    </section>
  );
};

export default AuthLayout;
