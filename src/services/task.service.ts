import api from "../api/api";
import type { IPaginationResponse } from "../types/shared";
import type {
  CreateTaskDto,
  Task,
  TaskFilters,
  TaskStats,
  TaskStatus,
  UpdateTaskDto,
} from "../types/task.types";

export interface ReadingStatsData {
  statusDistribution: { status: TaskStatus; count: number }[];
  completionTrend: { month: string; count: number }[];
}

export const taskService = {
  async getTasks(filters?: TaskFilters): Promise<IPaginationResponse<Task>> {
    const params = new URLSearchParams();

    if (filters?.take) params.append("take", filters.take.toString());
    if (filters?.skip) params.append("skip", filters.skip.toString());
    if (filters?.status) params.append("status", filters.status);
    if (filters?.priority) params.append("priority", filters.priority);
    if (filters?.type) params.append("type", filters.type);
    if (filters?.search) params.append("search", filters.search);

    const response = await api.get<IPaginationResponse<Task>>(
      `/tasks?${params.toString()}`
    );
    return response.data;
  },

  async getTaskById(id: string): Promise<Task> {
    const response = await api.get<Task>(`/tasks/${id}`);
    return response.data;
  },

  async createTask(data: CreateTaskDto): Promise<Task> {
    const response = await api.post<Task>(`/tasks`, data);
    return response.data;
  },

  async updateTask(id: string, data: UpdateTaskDto): Promise<Task> {
    const response = await api.patch<Task>(`/tasks/${id}`, data);
    return response.data;
  },

  async deleteTask(id: string): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },

  async reorderTasks(taskIds: string[]): Promise<void> {
    await api.put(`/tasks/reorder`, { taskIds });
  },

  async getTaskStats(): Promise<TaskStats> {
    const response = await api.get<TaskStats>(`/tasks/stats`);
    return response.data;
  },

  getReadingStats: async (): Promise<ReadingStatsData> => {
    const response = await api.get<ReadingStatsData>("/tasks/stats/reading");
    return response.data;
  },
};
