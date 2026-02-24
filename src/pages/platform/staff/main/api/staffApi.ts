import type { CreateStaffSchema, UpdateStaffSchema } from "../models/formSchemas";
import type { StaffFiltersI, StaffResponseByIdI, StaffResponseI } from "../models/types";

import { baseApi } from "@shared/api/baseApi";

export const staffApi = baseApi.injectEndpoints({
  endpoints: builder => ({
    getStaff: builder.query<StaffResponseI, void | StaffFiltersI>({
      query: params => ({
        url: "/staff/get",
        method: "GET",
        params: { ...params },
      }),
      providesTags: ["STAFF_TAG"],
    }),

    getStaffById: builder.query<StaffResponseByIdI, number>({
      query: id => ({
        url: `/staff/${id}`,
        method: "GET",
      }),
    }),

    blockStaff: builder.mutation<{ message: string }, { id: number; isBlocking: boolean }>({
      query: ({ id, isBlocking }) => ({
        url: `/staff/block/${id}?type=${isBlocking ? "block" : "unblock"}`,
        method: "GET",
      }),
      invalidatesTags: (_, error) => (error ? [] : ["STAFF_TAG"]),
    }),

    createsStaff: builder.mutation<StaffResponseI, CreateStaffSchema>({
      query: data => {
        return {
          url: "/staff/create",
          method: "POST",
          body: data,
        };
      },
      invalidatesTags: (_, error) => (error ? [] : ["STAFF_TAG"]),
    }),

    updatesStaff: builder.mutation<StaffResponseI, { id: string; data: UpdateStaffSchema }>({
      query: ({ id, data }) => {
        return {
          url: `/staff/update/${id}`,
          method: "PUT",
          body: data,
        };
      },
      invalidatesTags: (_, error) => (error ? [] : ["STAFF_TAG"]),
    }),

    deleteStaff: builder.mutation<{ message: string }, number>({
      query: id => {
        return {
          url: `/staff/block/${id}`,
          method: "DELETE",
        };
      },
      invalidatesTags: (_, error) => (error ? [] : ["STAFF_TAG"]),
    }),
  }),
});

export const {
  useGetStaffQuery,
  useGetStaffByIdQuery,
  useBlockStaffMutation,
  useCreatesStaffMutation,
  useLazyGetStaffQuery,
  useUpdatesStaffMutation,
  useDeleteStaffMutation,
  useLazyGetStaffByIdQuery,
} = staffApi;
