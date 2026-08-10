export interface Payment {
  id: string;
  dueDate: string;
  status: "PAID" | "PENDING" | "OVERDUE";
  amount: number;
}
