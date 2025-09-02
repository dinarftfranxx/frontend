import { Timestamp } from "firebase/firestore";

export type JoinUs = {
  id: string;
  name: string;
  salary: number;
  position: string;
  address: string;
  email: string;
  number: string;
  note: string;
  createdAt?: Timestamp; // Untuk sorting berdasarkan waktu data masuk
};
