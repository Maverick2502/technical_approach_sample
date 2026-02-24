import { Navigate, Outlet } from "react-router";

import { useGetMeQuery } from "@pages/auth/login/api/sessionApi";
import { skipToken } from "@reduxjs/toolkit/query";
import { ROUTES } from "@shared/constants/routes";
import { useAppSelector } from "@shared/hooks/useTypedRedux";
import { Layout } from "@shared/ui/components/layout/layout";
import Cookies from "js-cookie";
import { Loader2 } from "lucide-react";

const LoadingView = () => (
  <div className="flex min-h-screen items-center justify-center bg-gray-50">
    <div className="flex flex-col items-center space-y-4">
      <Loader2 className="h-12 w-12 animate-spin" />
      <p className="font-medium text-gray-600">Loading...</p>
    </div>
  </div>
);

interface PrivateRouteProps {
  onlyFor: (string | string[])[];
}

export const ProtectedRoute = ({ onlyFor }: PrivateRouteProps) => {
  const isAuthenticated = useAppSelector(state => state.session.isAuthenticated);

  const { data, isLoading } = useGetMeQuery(Cookies.get("accessToken") ? undefined : skipToken);

  if (!isLoading && !isAuthenticated) {
    return <Navigate to={ROUTES.login} />;
  }

  if (isLoading) {
    return <LoadingView />;
  }

  if (data && onlyFor.length > 0) {
    const userRole = data.data.role;

    const allowedRoles = onlyFor.flat();

    if (!allowedRoles.includes(userRole)) {
      return <AccessDeniedView />;
    }
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};
