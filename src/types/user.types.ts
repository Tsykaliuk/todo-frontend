export interface User {
  email: string;
  id: string;
  isPremium: boolean;
}

export interface AuthResponse {
  user: User;
  token: string;
}
