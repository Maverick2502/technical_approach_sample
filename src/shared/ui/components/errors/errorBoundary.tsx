import { isRouteErrorResponse, useRouteError } from "react-router";

export const ErrorBoundary = () => {
  const error = useRouteError();

  const title = isRouteErrorResponse(error) ? `${error.status} ${error.statusText}` : "Something went wrong";

  const message = isRouteErrorResponse(error)
    ? error.data
    : error instanceof Error
      ? error.message
      : "An unexpected error occurred.";

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-muted-foreground">{message}</p>
    </div>
  );
};
