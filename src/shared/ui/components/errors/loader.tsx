import { Loader2 } from "lucide-react";

export const LoadingView = () => (
  <div className="flex min-h-screen items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center space-y-4">
      <Loader2 className="h-12 w-12 animate-spin" />
      <p className="font-medium text-gray-600">Загрузка...</p>
    </div>
  </div>
);
