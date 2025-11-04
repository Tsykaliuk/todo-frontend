import { authService } from "@app/services/auth.service";
import { Button } from "@components/ui";

export const LoginPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="p-8 bg-white rounded-lg shadow-md max-w-sm w-full text-center">
        <h1 className="text-2xl font-bold mb-2">Welcome to My ToDo</h1>
        <p className="text-gray-600 mb-6">
          Sign in to manage your tasks and reading list.
        </p>
        <Button
          onClick={() => authService.redirectToGoogleLogin()}
          variant="primary"
          className="w-full"
        >
          Sign in with Google
        </Button>
      </div>
    </div>
  );
};
