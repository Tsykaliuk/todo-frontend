import type { User } from "@app/types/user.types";
import api from "../api/api";

interface IAuthService {
  redirectToGoogleLogin: () => void;
  getProfile: () => Promise<User>;
  logout: () => Promise<void>;
  updatePremiumStatus: (isPremium: boolean) => Promise<User>;
}

export const authService: IAuthService = {
  getProfile: async (): Promise<User> => {
    const response = await api.get<User>("/auth/profile");
    return response.data;
  },

  logout: async (): Promise<void> => {
    await api.post("/auth/logout");
  },

  updatePremiumStatus: async (isPremium: boolean): Promise<User> => {
    const response = await api.patch<User>("/users/me/premium", { isPremium });
    return response.data;
  },

  redirectToGoogleLogin: () => {
    window.location.href = "http://localhost:3000/api/auth/google/login";
  },
};
