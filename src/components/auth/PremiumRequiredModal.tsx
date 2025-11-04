import { useAuth } from "@app/hooks/useAuth";
import React, { useState } from "react";
import { Button, LoadingSpinner } from "../ui";

interface PremiumRequiredModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PremiumRequiredModal: React.FC<PremiumRequiredModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { updatePremiumStatus, isLoading: authLoading } = useAuth();
  const [isUpdating, setIsUpdating] = useState(false);

  if (!isOpen) {
    return null;
  }

  const handlePurchasePremium = async () => {
    setIsUpdating(true);
    try {
      await updatePremiumStatus(true);
    } catch (error) {
      console.error("Failed to purchase premium:", error);
      alert("Failed to purchase premium. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-sm p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Premium Access Required
        </h2>
        <p className="text-gray-700 mb-6">
          This feature is only available to Premium users. Upgrade your plan to
          get access
        </p>
        <div className="flex flex-col space-y-3">
          <Button
            onClick={handlePurchasePremium}
            disabled={isUpdating || authLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white"
          >
            {isUpdating ? (
              <div className="flex justify-center">
                <LoadingSpinner size="lg" />
              </div>
            ) : (
              "Buy Premium"
            )}
          </Button>
          <Button
            onClick={onClose}
            variant="secondary"
            disabled={isUpdating || authLoading}
            className="w-full"
          >
            Not interested
          </Button>
        </div>
      </div>
    </div>
  );
};
