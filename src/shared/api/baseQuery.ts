import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import type { BaseQueryFn, FetchArgs } from "@reduxjs/toolkit/query/react";
import type { ApiErrorResponseI } from "@shared/lib/errorHandler";
import Cookies from "js-cookie";

export const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.DEV ? import.meta.env.VITE_BASE_URL : import.meta.env.VITE_BASE_REMOTE,
  prepareHeaders: headers => {
    const token = Cookies.get("accessToken");
    if (token) {
      headers.set("Authorization", token);
    }
    return headers;
  },
}) as BaseQueryFn<string | FetchArgs, unknown, ApiErrorResponseI>;
