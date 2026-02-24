import { baseQuery } from "./baseQuery";

import { type BaseQueryFn, type FetchArgs } from "@reduxjs/toolkit/query/react";
import { removeCookies } from "@shared/lib/cookies";
import type { ApiErrorResponseI } from "@shared/lib/errorHandler";

const AUTH_JWT_EXPIRED_CODE = new Set([401]);

const handleAuthFailure = () => {
  removeCookies();
};

export const baseQueryWithRefresh: BaseQueryFn<string | FetchArgs, unknown, ApiErrorResponseI> = async (
  args,
  api,
  extraOptions,
) => {
  const result = await baseQuery(args, api, extraOptions);

  if (typeof result.error?.status === "number" && AUTH_JWT_EXPIRED_CODE.has(result.error.status)) {
    handleAuthFailure();
  }

  return result;
};
