interface NotificationProps {
  message: string | null;
  type?: "error" | "success";
}

export const Notification: React.FC<NotificationProps> = ({
  message,
  type = "error",
}) => {
  if (!message) return null;

  const styles = {
    error: "bg-red-100 border-red-400 text-red-700",
    success: "bg-green-100 border-green-400 text-green-700",
  };

  return (
    <div
      className={`border px-4 py-3 rounded-md relative mb-4 ${styles[type]}`}
      role="alert"
    >
      <strong className="font-bold">
        {type === "error" ? "Error: " : "Success: "}
      </strong>
      <span className="block sm:inline">{message}</span>
    </div>
  );
};
