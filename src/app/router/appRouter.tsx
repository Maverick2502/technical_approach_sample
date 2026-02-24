import type { FC } from "react";
import { Suspense } from "react";
import { createBrowserRouter, createRoutesFromElements, Navigate, Route } from "react-router";

import { Login, NotFound, Staff, StaffCreate, StaffUpdate } from "./lazyRoutes";
import { ProtectedRoute } from "./protectedRoute";

import ROLES from "@shared/constants/roles";
import { ROUTES } from "@shared/constants/routes";
import { ErrorBoundary } from "@shared/ui/components/errors/errorBoundary";

const withSuspense = (Component: FC) => (
  <Suspense fallback="">
    <Component />
  </Suspense>
);

const { USER, ADMIN } = ROLES;

export const appRouter = createBrowserRouter(
  createRoutesFromElements(
    <Route errorElement={<ErrorBoundary />}>
      {/* Root Redirect */}
      <Route path="/" element={<Navigate to={ROUTES.login} replace />} />
      {/* Public Routes */}
      <Route path={ROUTES.login} element={withSuspense(Login)} />
      {/* Platform Routes */}
      <Route path={ROUTES.staff} element={<ProtectedRoute onlyFor={[USER, ADMIN]} />}>
        <Route index element={withSuspense(Staff)} />
        <Route path={ROUTES.staffCreate} element={withSuspense(StaffCreate)} />
        <Route path={`${ROUTES.staff}/:id`} element={withSuspense(StaffUpdate)} />
      </Route>
      <Route path="*" element={withSuspense(NotFound)} />
    </Route>,
  ),
);

if (import.meta.hot) {
  import.meta.hot.dispose(() => appRouter.dispose());
}
