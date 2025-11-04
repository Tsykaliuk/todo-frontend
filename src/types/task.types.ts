import type { Book } from "@app/types/book.types";
import type { FiltersDto } from "@app/types/shared";

export const TaskStatus = {
  TODO: "TODO",
  IN_PROGRESS: "IN_PROGRESS",
  DONE: "DONE",
} as const;

export type TaskStatus = (typeof TaskStatus)[keyof typeof TaskStatus];

export const TaskPriority = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
} as const;

export type TaskPriority = (typeof TaskPriority)[keyof typeof TaskPriority];

export const TaskType = {
  REGULAR: "REGULAR",
  BOOK: "BOOK",
} as const;

export type TaskType = (typeof TaskType)[keyof typeof TaskType];

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  type: TaskType;
  dueDate: string | null;
  bookId: string | null;
  book: Book | null;
  orderIndex: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskDto {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  type?: TaskType;
  dueDate?: string;
  bookId?: string;
  orderIndex?: number;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  type?: TaskType;
  dueDate?: string;
  bookId?: string;
  orderIndex?: number;
}

export interface TaskFilters extends FiltersDto {
  status?: TaskStatus;
  priority?: TaskPriority;
  type?: TaskType;
  search?: string;
}

export interface ReorderTasksDto {
  taskIds: string[];
}

export interface TaskStats {
  todo: number;
  inProgress: number;
  done: number;
}
