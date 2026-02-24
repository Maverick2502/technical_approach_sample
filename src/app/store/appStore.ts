import { sessionSlice } from "@pages/auth/login/models/loginSlice";
import type { ThunkAction, UnknownAction } from "@reduxjs/toolkit";
import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { baseApi } from "@shared/api/baseApi";
import { crudDialogsSlice } from "@shared/models/crudDialogsSlices";

const rootReducer = combineReducers({
  [sessionSlice.name]: sessionSlice.reducer,
  [crudDialogsSlice.name]: crudDialogsSlice.reducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

export const store = configureStore({
  reducer: rootReducer,
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(baseApi.middleware),
  devTools: import.meta.env.DEV,
});

export type AppStoreT = typeof store;
export type RootStateT = ReturnType<typeof store.getState>;
export type AppDispatchT = AppStoreT["dispatch"];
export type AppThunk<ReturnType = void> = ThunkAction<ReturnType, RootStateT, unknown, UnknownAction>;
