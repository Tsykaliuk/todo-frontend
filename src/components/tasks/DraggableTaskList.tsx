import {
  TaskPriority,
  TaskStatus,
  TaskType,
  type Task,
  type TaskFilters,
} from "@app/types/task.types";
import { SortableTaskItem } from "@components/tasks";
import {
  closestCenter,
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useMemo } from "react";

interface DraggableTaskListProps {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: TaskStatus) => void;
  onReorder: (taskIds: string[]) => void;
  filters: TaskFilters;
  onFilterChange: (filters: Partial<TaskFilters>) => void;
}

export const DraggableTaskList: React.FC<DraggableTaskListProps> = ({
  tasks,
  onEdit,
  onDelete,
  onStatusChange,
  onReorder,
  filters,
  onFilterChange,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const taskIds = useMemo(() => tasks.map((task) => task.id), [tasks]);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = taskIds.indexOf(active.id as string);
      const newIndex = taskIds.indexOf(over.id as string);

      const newTaskOrder = arrayMove(tasks, oldIndex, newIndex);
      const newTaskIds = newTaskOrder.map((task) => task.id);

      onReorder(newTaskIds);
    }
  };

  return (
    <div>
      <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Filters</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs text-gray-600 mb-1">Status</label>
            <select
              value={filters.status || ""}
              onChange={(e) =>
                onFilterChange({
                  status: e.target.value
                    ? (e.target.value as TaskStatus)
                    : undefined,
                })
              }
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All</option>
              <option value={TaskStatus.TODO}>To Do</option>
              <option value={TaskStatus.IN_PROGRESS}>In Progress</option>
              <option value={TaskStatus.DONE}>Done</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-1">Priority</label>
            <select
              value={filters.priority || ""}
              onChange={(e) =>
                onFilterChange({
                  priority: e.target.value
                    ? (e.target.value as TaskPriority)
                    : undefined,
                })
              }
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All</option>
              <option value={TaskPriority.LOW}>Low</option>
              <option value={TaskPriority.MEDIUM}>Medium</option>
              <option value={TaskPriority.HIGH}>High</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-1">Type</label>
            <select
              value={filters.type || ""}
              onChange={(e) =>
                onFilterChange({
                  type: e.target.value
                    ? (e.target.value as TaskType)
                    : undefined,
                })
              }
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All</option>
              <option value={TaskType.REGULAR}>Regular</option>
              <option value={TaskType.BOOK}>Book</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-gray-600 mb-1">Search</label>
            <input
              type="text"
              value={filters.search || ""}
              onChange={(e) =>
                onFilterChange({
                  search: e.target.value || undefined,
                })
              }
              placeholder="Search tasks..."
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {(filters.status ||
          filters.priority ||
          filters.type ||
          filters.search) && (
          <button
            onClick={() =>
              onFilterChange({
                status: undefined,
                priority: undefined,
                type: undefined,
                search: undefined,
              })
            }
            className="mt-3 text-sm text-blue-600 hover:text-blue-800"
          >
            Clear all filters
          </button>
        )}
      </div>

      <div>
        {tasks.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-8 text-center text-gray-500">
            <div className="text-4xl mb-2">📝</div>
            <p>No tasks found</p>
            <p className="text-sm">Create your first task to get started!</p>
          </div>
        ) : (
          <>
            <div className="mb-3 text-sm text-gray-600 flex items-center">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4"
                />
              </svg>
              Drag tasks to reorder
            </div>

            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={taskIds}
                strategy={verticalListSortingStrategy}
              >
                <div className="space-y-3">
                  {tasks.map((task) => (
                    <SortableTaskItem
                      key={task.id}
                      task={task}
                      onEdit={onEdit}
                      onDelete={onDelete}
                      onStatusChange={onStatusChange}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>
          </>
        )}
      </div>
    </div>
  );
};
