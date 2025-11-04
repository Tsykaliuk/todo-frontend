import { type Task, TaskStatus } from "@app/types/task.types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface SortableTaskItemProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
}

export const SortableTaskItem: React.FC<SortableTaskItemProps> = ({
  task,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const priorityColors = {
    LOW: "text-gray-500 bg-gray-100",
    MEDIUM: "text-yellow-700 bg-yellow-100",
    HIGH: "text-red-700 bg-red-100",
  };

  const statusColors = {
    TODO: "border-l-blue-500",
    IN_PROGRESS: "border-l-yellow-500",
    DONE: "border-l-green-500",
  };

  const statusLabels = {
    TODO: "To Do",
    IN_PROGRESS: "In Progress",
    DONE: "Done",
  };

  const handleStatusToggle = () => {
    const statusOrder = [
      TaskStatus.TODO,
      TaskStatus.IN_PROGRESS,
      TaskStatus.DONE,
    ];
    const currentIndex = statusOrder.indexOf(task.status);
    const nextStatus = statusOrder[(currentIndex + 1) % statusOrder.length];
    onStatusChange(task.id, nextStatus);
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border-l-4 ${
        statusColors[task.status]
      } rounded-lg shadow-sm p-4 hover:shadow-md transition-all ${
        isDragging ? "shadow-xl ring-2 ring-blue-400" : ""
      }`}
    >
      <div className="flex items-start">
        <div
          {...attributes}
          {...listeners}
          className="mr-3 cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 transition-colors"
          title="Drag to reorder"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 8h16M4 16h16"
            />
          </svg>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2">
            <h3
              className={`text-lg font-semibold ${
                task.status === TaskStatus.DONE
                  ? "line-through text-gray-400"
                  : "text-gray-800"
              }`}
            >
              {task.title}
            </h3>
            {task.type === "BOOK" && (
              <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full">
                📚 Book
              </span>
            )}
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                priorityColors[task.priority]
              }`}
            >
              {task.priority}
            </span>
          </div>

          {task.book && (
            <div className="text-sm text-gray-600 mb-2 bg-purple-50 p-2 rounded">
              📖 <strong>{task.book.title}</strong>
              {task.book.authors && task.book.authors.length > 0 && (
                <span className="text-gray-500">
                  {" "}
                  by {task.book.authors.join(", ")}
                </span>
              )}
            </div>
          )}

          {task.description && (
            <p className="text-sm text-gray-600 mb-2 line-clamp-2">
              {task.description.substring(0, 100)}
              {task.description.length > 100 && "..."}
            </p>
          )}

          {task.dueDate && (
            <div className="text-xs text-gray-500 mb-2">
              📅 Due: {new Date(task.dueDate).toLocaleDateString()}
            </div>
          )}

          <button
            onClick={handleStatusToggle}
            className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition-colors"
          >
            {statusLabels[task.status]}
          </button>
        </div>

        <div className="flex gap-2 ml-4">
          <button
            onClick={() => onEdit(task)}
            className="text-blue-600 hover:text-blue-800 p-2"
            title="Edit"
          >
            ✏️
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="text-red-600 hover:text-red-800 p-2"
            title="Delete"
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
};
