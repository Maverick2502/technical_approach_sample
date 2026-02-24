import type { LoginFormSchemaType } from "../models/loginSchema";
import { clearSessionData } from "../models/loginSlice";
import type { GetMeResponseI, LoginResponseI } from "../models/types";

import { baseApi } from "@shared/api/baseApi";
import { API } from "@shared/constants/api";
import { removeCookies, setCookies } from "@shared/lib/cookies";

export const sessionApi = baseApi.injectEndpoints({
  endpoints: build => ({
    login: build.mutation<LoginResponseI, LoginFormSchemaType>({
      query: body => ({
        url: API.login,
        method: "POST",
        body,
      }),
      transformResponse: (response: LoginResponseI): LoginResponseI => {
        const { access_token } = response;
        setCookies({ access_token });
        return {
          access_token,
        };
      },
    }),

    getMe: build.query<GetMeResponseI, void>({
      query: () => ({
        url: API.getMe,
        method: "GET",
      }),
      keepUnusedDataFor: Infinity,
      providesTags: ["SESSION_TAG"],
    }),

    logout: build.mutation<{ message: string }, void>({
      query: () => ({
        url: API.logOut,
        method: "POST",
      }),
      async onQueryStarted(_, { queryFulfilled, dispatch }) {
        try {
          await queryFulfilled;

          dispatch(clearSessionData());
          removeCookies();
          dispatch(sessionApi.util.resetApiState());
        } catch (error) {
          console.error("Logout failed:", error);
          dispatch(clearSessionData());
          removeCookies();
        }
      },
    }),
  }),
});

export const { useLoginMutation, useLogoutMutation, useGetMeQuery } = sessionApi;
