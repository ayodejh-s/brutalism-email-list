import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        user: { label: "User Data", type: "text" },
      },
      async authorize(credentials): Promise<any> {
        if (!credentials?.user) {
          return null;
        }

        try {
          const userData = JSON.parse(credentials.user);
          return {
            id: userData.user.id,
            name: userData.user.name,
            email: userData.user.email,
            role: userData.user.role,
            accessToken: userData.token,
            image: userData.user.avatar,
          };
        } catch (error) {
          console.error("Error parsing user data:", error);
          throw new Error("Credential Authentication Failed");
        }
      },
    }),
  ],

  callbacks: {
    async jwt({ token, user, trigger, session }) {
      if (trigger === "update") {
        return { ...token, ...session.user };
      }
      if (user) {
        token.accessToken = user.accessToken;
        token.role = user.role;
        token.fullname = user.fullname;
        token.email = user.email;
        token.sub = String(user.id);
        token.image = user.image ?? null;
      }
      return token;
    },

    async session({ session, token }) {
      session.accessToken = token.accessToken as string;
      session.user = {
        id: Number(token.sub),
        fullname: (token.fullname as string) || "",
        email: (token.email as string) || "",
        role: (token.role as string) || "",
        image: (token.image as string) ?? null,
      };
      return session;
    },
  },

  session: {
    strategy: "jwt",
  },

  pages: {
    signIn: "/auth/login",
  },
};
