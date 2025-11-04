import { authService } from "@app/services/auth.service";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export const useAuth = () => {
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    error,
    refetch,
  } = useQuery({
    queryKey: ["auth", "profile"],
    queryFn: authService.getProfile,
    retry: false,
    refetchOnWindowFocus: false,
  });

  const updatePremiumMutation = useMutation({
    mutationFn: authService.updatePremiumStatus,
    onSuccess: (updatedUser) => {
      queryClient.setQueryData(["auth", "profile"], updatedUser);
    },
    onError: (error) => {
      console.error("Failed to update premium status:", error);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: authService.logout,
    onSuccess: () => {
      queryClient.clear();
      window.location.href = "/login";
    },
    onError: (error) => {
      console.error("Logout failed:", error);
      queryClient.clear();
      window.location.href = "/login";
    },
  });

  return {
    user: user || null,
    isAuthenticated: !!user && !error,
    isPremium: user?.isPremium ?? false,

    isLoading,
    isError: !!error,

    logout: () => logoutMutation.mutate(),
    updatePremiumStatus: (isPremium: boolean) =>
      updatePremiumMutation.mutate(isPremium),
    refetchUser: refetch,

    isLoggingOut: logoutMutation.isPending,
    isUpdatingPremium: updatePremiumMutation.isPending,
  };
};
