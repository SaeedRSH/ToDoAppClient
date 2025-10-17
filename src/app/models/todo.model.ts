/**
 * Domain model used by the client to match backend DTOs.
 */
export interface ToDoItem {
  id?: number;
  title: string;
  dueDate?: string | null;
  isCompleted: boolean;
}
