import type { ReactNode } from "react";

import { sessionApi } from "@pages/auth/login/api/sessionApi";

type PermissionGuarProps = {
  hasPermission: string[];
  fallback?: ReactNode;
  children: ReactNode;
};

export const PermissionGuard = ({ hasPermission = [], fallback = null, children }: PermissionGuarProps): ReactNode => {
  const { data, isLoading } = sessionApi.endpoints.getMe.useQueryState();

  if (isLoading) return null;

  const role = data?.data?.role || "";

  if (hasPermission.length === 0) return children;

  return hasPermission.includes(role) ? children : fallback;
};
