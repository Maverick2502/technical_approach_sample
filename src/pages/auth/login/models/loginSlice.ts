import { sessionApi } from "../api/sessionApi";

import { createSlice } from "@reduxjs/toolkit";

interface AuthState {
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  isAuthenticated: false,
};

export const sessionSlice = createSlice({
  name: "session",
  initialState,
  reducers: {
    clearSessionData: state => {
      state.isAuthenticated = false;
    },
  },
  extraReducers: builder => {
    builder.addMatcher(sessionApi.endpoints.login.matchFulfilled, state => {
      state.isAuthenticated = true;
    });

    builder.addMatcher(sessionApi.endpoints.getMe.matchFulfilled, state => {
      state.isAuthenticated = true;
    });

    builder.addMatcher(sessionApi.endpoints.logout.matchFulfilled, state => {
      state.isAuthenticated = false;
    });
  },
});

export const { clearSessionData } = sessionSlice.actions;

export default sessionSlice.reducer;
