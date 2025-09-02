// /type/contact.ts
export type Contact = {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt?: string | { _seconds: number; _nanoseconds: number } | null;
};
