export interface ApiErrorResponseI {
  data: {
    error: string;
  };
  status: number | null;
}

export function isApiError(error: unknown): error is ApiErrorResponseI {
  return Boolean(error && typeof error === "object" && "data" in error && (error as ApiErrorResponseI).data?.error);
}
