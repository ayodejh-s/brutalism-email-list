export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  avatar: string | null;
  unreadMessages: number;
  unreadNotifications: number;
}
