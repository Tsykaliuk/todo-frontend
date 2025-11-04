import { taskService } from "@app/services/task.service";
import type { ApiError } from "@app/types/shared";
import type {
  CreateTaskDto,
  Task,
  TaskFilters,
  TaskStatus,
} from "@app/types/task.types";
import { DraggableTaskList, TaskForm } from "@components/tasks";
import {
  Button,
  LoadingSpinner,
  Modal,
  Notification,
  Pagination,
} from "@components/ui";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";

const getErrorMessage = (err: unknown): string => {
  const error = err as ApiError;
  return error.response?.data?.message || error.message || "An error occurred";
};

export const TaskManager: React.FC = () => {
  const queryClient = useQueryClient();

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  const [searchInput, setSearchInput] = useState("");

  const [filters, setFilters] = useState<TaskFilters>({
    take: 10,
    skip: 0,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilters((prev) => ({
        ...prev,
        search: searchInput || undefined,
        skip: 0,
      }));
    }, 300);

    return () => clearTimeout(timer);
  }, [searchInput]);

  const {
    data: taskData,
    isLoading,
    error: queryError,
  } = useQuery({
    queryKey: ["tasks", filters],
    queryFn: () => taskService.getTasks(filters),
    placeholderData: (prevData) => prevData,
  });

  const { data: statsData } = useQuery({
    queryKey: ["task-stats"],
    queryFn: () => taskService.getTaskStats(),
  });

  const tasks = taskData?.data || [];
  const total = taskData?.total || 0;

  const invalidateQueries = () => {
    queryClient.invalidateQueries({ queryKey: ["tasks"] });
    queryClient.invalidateQueries({ queryKey: ["task-stats"] });
  };

  const createMutation = useMutation({
    mutationFn: taskService.createTask,
    onSuccess: () => {
      invalidateQueries();
      setShowForm(false);
      localStorage.removeItem("taskDescription");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateTaskDto> }) =>
      taskService.updateTask(id, data),
    onSuccess: () => {
      invalidateQueries();
      setShowForm(false);
      setEditingTask(null);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: taskService.deleteTask,
    onSuccess: () => {
      invalidateQueries();
      setShowDeleteModal(false);
      setTaskToDelete(null);
    },
  });

  const reorderMutation = useMutation({
    mutationFn: taskService.reorderTasks,
    onMutate: async (taskIds: string[]) => {
      await queryClient.cancelQueries({ queryKey: ["tasks"] });

      const previousData = queryClient.getQueryData(["tasks", filters]);

      queryClient.setQueryData(["tasks", filters], (old: unknown) => {
        if (!old || typeof old !== "object" || !("data" in old)) return old;

        const oldData = old as {
          data: Task[];
          total: number;
          skip: number;
          take: number;
        };
        const reorderedTasks = taskIds
          .map((id) => oldData.data.find((task: Task) => task.id === id))
          .filter((task): task is Task => task !== undefined);

        return { ...oldData, data: reorderedTasks };
      });

      return { previousData };
    },
    onError: (_err, _variables, context) => {
      if (context?.previousData) {
        queryClient.setQueryData(["tasks", filters], context.previousData);
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });

  const handleCreate = (data: CreateTaskDto) => {
    createMutation.mutate(data);
  };

  const handleUpdate = (data: CreateTaskDto) => {
    if (!editingTask) return;
    updateMutation.mutate({ id: editingTask.id, data });
  };

  const handleDelete = () => {
    if (!taskToDelete) return;
    deleteMutation.mutate(taskToDelete);
  };

  const handleStatusChange = (id: string, status: TaskStatus) => {
    updateMutation.mutate({ id, data: { status } });
  };

  const handleReorder = (taskIds: string[]) => {
    reorderMutation.mutate(taskIds);
  };

  const handleEdit = (task: Task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const handleDeleteClick = (id: string) => {
    setTaskToDelete(id);
    setShowDeleteModal(true);
  };

  const handleCloseForm = () => {
    setShowForm(false);
    setEditingTask(null);
  };

  const handleFilterChange = (newFilters: Partial<TaskFilters>) => {
    if ("search" in newFilters) {
      setSearchInput(newFilters.search || "");
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { search, ...restFilters } = newFilters;
      setFilters((prev) => ({
        ...prev,
        ...restFilters,
        skip: 0,
      }));
    } else {
      setFilters((prev) => ({
        ...prev,
        ...newFilters,
        skip: 0,
      }));
    }
  };

  const error =
    createMutation.error ||
    updateMutation.error ||
    deleteMutation.error ||
    reorderMutation.error ||
    queryError;

  const errorMessage = error ? getErrorMessage(error) : null;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">My Tasks</h1>
              <p className="text-gray-600">
                Manage your tasks and reading list
              </p>
            </div>
            <Button
              onClick={() => setShowForm(true)}
              variant="primary"
              className="w-auto"
            >
              + New Task
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-4 mt-4">
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="text-2xl font-bold text-blue-600">
                {statsData?.todo ?? 0}
              </div>
              <div className="text-sm text-gray-600">To Do</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="text-2xl font-bold text-yellow-600">
                {statsData?.inProgress ?? 0}
              </div>
              <div className="text-sm text-gray-600">In Progress</div>
            </div>
            <div className="bg-white rounded-lg shadow-sm p-4">
              <div className="text-2xl font-bold text-green-600">
                {statsData?.done ?? 0}
              </div>
              <div className="text-sm text-gray-600">Done</div>
            </div>
          </div>
        </div>

        {errorMessage && <Notification message={errorMessage} type="error" />}

        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
            <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6">
              <h2 className="text-2xl font-bold mb-4">
                {editingTask ? "Edit Task" : "Create New Task"}
              </h2>
              <TaskForm
                task={editingTask}
                onSubmit={editingTask ? handleUpdate : handleCreate}
                onCancel={handleCloseForm}
              />
            </div>
          </div>
        )}

        <Modal
          isOpen={showDeleteModal}
          onClose={() => setShowDeleteModal(false)}
          onConfirm={handleDelete}
          title="Delete Task"
        >
          <p>Are you sure you want to delete this task?</p>
          <p className="text-sm text-gray-500 mt-2">
            This action cannot be undone.
          </p>
        </Modal>

        {isLoading ? (
          <div className="flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <DraggableTaskList
            tasks={tasks}
            onEdit={handleEdit}
            onDelete={handleDeleteClick}
            onStatusChange={handleStatusChange}
            onReorder={handleReorder}
            filters={{ ...filters, search: searchInput }}
            onFilterChange={handleFilterChange}
          />
        )}

        <Pagination
          skip={filters.skip || 0}
          take={filters.take || 10}
          total={total}
          onNext={() =>
            setFilters((prev) => ({
              ...prev,
              skip: (prev.skip || 0) + (prev.take || 10),
            }))
          }
          onPrev={() =>
            setFilters((prev) => ({
              ...prev,
              skip: Math.max(0, (prev.skip || 0) - (prev.take || 10)),
            }))
          }
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};
