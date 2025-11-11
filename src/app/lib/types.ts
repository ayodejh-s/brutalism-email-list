import { DefaultJWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    accessToken: string;
    user: {
      email: string;
      fullname: string;
      id: number;
      image: string | null;
      role: string;
    };
  }

  interface User {
    email: string;
    fullname: string;
    id: number;
    image: string | null;
    role: string;
    accessToken: string;
  }
}

declare module "next-auth/jwt" {
  interface JWT extends DefaultJWT {
    accessToken: string;
    role: string;
  }
}

export interface PaginationMeta {
  limit: number;
  page: number;
  total: number;
  totalPages: number;
}
