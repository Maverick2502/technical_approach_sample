import { lazy } from "react";

// Auth
export const Login = lazy(() => import("@pages/auth/login/ui/page"));

// Platform
export const Staff = lazy(() => import("@pages/platform/staff/main/ui/page"));
export const StaffCreate = lazy(() => import("@pages/platform/staff/create/page"));
export const StaffUpdate = lazy(() => import("@pages/platform/staff/update/page"));

// 404 (Error Page)
export const NotFound = lazy(() => import("@shared/ui/components/errors/notFound"));
