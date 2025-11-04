import { useAuth } from "@app/hooks/useAuth";
import { Navigate, Outlet, useLocation, useNavigate } from "react-router-dom";
import { LoadingSpinner } from "../ui/LoadingSpinner";
import { PremiumRequiredModal } from "./PremiumRequiredModal";

interface ProtectedRouteProps {
  requiresPremium?: boolean;
  children?: React.ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  requiresPremium = false,
  children,
}) => {
  const { isAuthenticated, isLoading, isPremium } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="flex justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  const handleCloseButton = () => navigate("/tasks", { replace: true });

  if (requiresPremium && !isPremium) {
    return <PremiumRequiredModal isOpen={true} onClose={handleCloseButton} />;
  }

  return children ? <>{children}</> : <Outlet />;
};
