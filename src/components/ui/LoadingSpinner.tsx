import React from "react";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = "md",
  className = "",
}) => {
  const sizeClasses = {
    sm: "w-12 h-12",
    md: "w-16 h-16",
    lg: "w-24 h-24",
  };

  return (
    <div
      className={`flex items-center justify-center ${className}`}
      role="status"
      aria-label="Loading"
    >
      <div className="relative">
        <div
          className={`
            ${sizeClasses[size]}
            border-3
            border-blue-500
            border-t-transparent
            rounded-full
            animate-spin
          `}
        />
        <div
          className={`
            absolute
            top-1/2
            left-1/2
            transform
            -translate-x-1/2
            -translate-y-1/2
            w-1.5
            h-1.5
            bg-blue-500
            rounded-full
            animate-pulse
          `}
        />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
};
