import { taskService } from "@app/services/task.service";
import { TaskStatus } from "@app/types/task.types";
import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LoadingSpinner } from "../ui";

const PIE_COLORS = {
  [TaskStatus.TODO]: "#3B82F6",
  [TaskStatus.IN_PROGRESS]: "#F59E0B",
  [TaskStatus.DONE]: "#10B981",
};

const STATUS_LABELS = {
  [TaskStatus.TODO]: "Planning to read",
  [TaskStatus.IN_PROGRESS]: "Reading now",
  [TaskStatus.DONE]: "Read already",
};

export const ReadingStats: React.FC = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["reading-stats"],
    queryFn: taskService.getReadingStats,
  });

  const statusData = data?.statusDistribution.map((item) => ({
    name: STATUS_LABELS[item.status] || item.status,
    value: item.count,
    status: item.status,
  }));

  const hasData =
    data &&
    (data.statusDistribution.length > 0 || data.completionTrend.length > 0);

  if (isLoading) {
    return (
      <div className="flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !hasData) {
    return (
      <div className="bg-white rounded-lg shadow-sm p-6 text-center text-gray-500">
        <p>No information at the moment.</p>
        <p className="text-sm">
          Read new books and then you will see your progress!
        </p>
      </div>
    );
  }

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Your reading panel
      </h2>
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        {statusData && statusData.length > 0 && (
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
              Reading status
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  label
                >
                  {statusData.map((entry) => (
                    <Cell
                      key={`cell-${entry.name}`}
                      fill={PIE_COLORS[entry.status]}
                    />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

        {data.completionTrend.length > 0 && (
          <div className="lg:col-span-3 bg-white rounded-lg shadow-sm p-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-4 text-center">
              Reading pace
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={data.completionTrend}
                margin={{ top: 5, right: 20, left: -10, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" name="Books read" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>
    </div>
  );
};
