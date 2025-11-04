import {
  TaskPriority,
  TaskStatus,
  TaskType,
  type CreateTaskDto,
  type Task,
} from "@app/types/task.types";
import { GoogleBooksQuickSearch, MarkdownEditor } from "@components/tasks";
import { Button, FormInput } from "@components/ui";
import { useEffect, useState } from "react";

interface TaskFormProps {
  task?: Task | null;
  onSubmit: (data: CreateTaskDto) => void;
  onCancel: () => void;
}

export const TaskForm: React.FC<TaskFormProps> = ({
  task,
  onSubmit,
  onCancel,
}) => {
  const [formData, setFormData] = useState<CreateTaskDto>({
    title: "",
    description: "",
    status: TaskStatus.TODO,
    priority: TaskPriority.MEDIUM,
    type: TaskType.REGULAR,
    dueDate: undefined,
    bookId: undefined,
  });
  const [selectedBookInfo, setSelectedBookInfo] = useState<{
    title: string;
    authors?: string[];
  } | null>(null);

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || "",
        status: task.status,
        priority: task.priority,
        type: task.type,
        dueDate: task.dueDate
          ? new Date(task.dueDate).toISOString().split("T")[0]
          : undefined,
        bookId: task.bookId || undefined,
      });
    }
  }, [task]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const handleChange = (
    field: keyof CreateTaskDto,
    value: string | undefined
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value || undefined,
    }));
  };

  const handleBookSelect = (book: {
    id: string;
    title: string;
    authors?: string[];
  }) => {
    setFormData((prev) => ({
      ...prev,
      bookId: book.id,
      title: `Read: ${book.title}`,
      type: TaskType.BOOK,
    }));
    setSelectedBookInfo({
      title: book.title,
      authors: book.authors,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <FormInput
        label="Task Title *"
        id="title"
        type="text"
        required
        value={formData.title}
        onChange={(e) => handleChange("title", e.target.value)}
        placeholder="e.g. Read Clean Code book"
      />

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Task Type *
        </label>
        <select
          value={formData.type}
          onChange={(e) => handleChange("type", e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
        >
          <option value={TaskType.REGULAR}>Regular Task</option>
          <option value={TaskType.BOOK}>Book Task</option>
        </select>
      </div>

      {formData.type === TaskType.BOOK && !task && (
        <GoogleBooksQuickSearch onBookSelect={handleBookSelect} />
      )}

      {formData.type === TaskType.BOOK && selectedBookInfo && (
        <div className="bg-purple-50 border border-purple-200 rounded-md p-3">
          <div className="flex items-start">
            <span className="text-2xl mr-2">📖</span>
            <div className="flex-1">
              <div className="font-semibold text-purple-900">
                {selectedBookInfo.title}
              </div>
              {selectedBookInfo.authors && (
                <div className="text-sm text-purple-700">
                  by {selectedBookInfo.authors.join(", ")}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <MarkdownEditor
        value={formData.description || ""}
        onChange={(value) => handleChange("description", value)}
      />

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <select
            value={formData.priority}
            onChange={(e) => handleChange("priority", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value={TaskPriority.LOW}>Low</option>
            <option value={TaskPriority.MEDIUM}>Medium</option>
            <option value={TaskPriority.HIGH}>High</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => handleChange("status", e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value={TaskStatus.TODO}>To Do</option>
            <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
            <option value={TaskStatus.DONE}>Done</option>
          </select>
        </div>
      </div>

      <FormInput
        label="Due Date (optional)"
        id="dueDate"
        type="date"
        value={formData.dueDate || ""}
        onChange={(e) => handleChange("dueDate", e.target.value)}
      />

      <div className="flex gap-4 pt-4">
        <Button type="submit" variant="primary">
          {task ? "Update Task" : "Create Task"}
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
