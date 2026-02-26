export type Priority = "Low" | "Medium" | "High";

export type Todo = {
  id: string;
  title: string;
  description?: string;
  createdAt: number;
  completed: boolean;
  priority: Priority;
  dueDate?: string; // YYYY-MM-DD
  dueTime?: string; // HH:MM
};

export type Filter = "All" | "Active" | "Completed";
export type Sort = "Newest" | "Oldest" | "Due Date" | "Priority";