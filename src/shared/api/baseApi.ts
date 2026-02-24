import { baseQueryWithRefresh } from "./baseQueryWithReAuth";
import { PLATFORM_CLIENTS_TAG, PLATFORM_STAFF_TAG, SESSION_TAG, STAFF_TAG } from "./tags";

import { createApi } from "@reduxjs/toolkit/query/react";

export const baseApi = createApi({
  tagTypes: [PLATFORM_CLIENTS_TAG, PLATFORM_STAFF_TAG, SESSION_TAG, STAFF_TAG],
  reducerPath: "baseApi",
  baseQuery: baseQueryWithRefresh,
  endpoints: () => ({}),
});
