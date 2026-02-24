import type { PayloadAction } from "@reduxjs/toolkit";
import { createSlice } from "@reduxjs/toolkit";

export type DialogType = "create" | "update" | "delete" | "block" | "updateMultiple";

interface DialogState {
  isOpen: boolean;
  type: DialogType | null;
}

interface CrudDialogsState {
  dialogs: Record<string, DialogState>;
  currentRow: Record<string, any> | null;
}

const initialState: CrudDialogsState = {
  dialogs: {},
  currentRow: null,
};

export const crudDialogsSlice = createSlice({
  name: "crudDialogs",
  initialState,
  reducers: {
    toggleCrudDialog: (state: CrudDialogsState, action: PayloadAction<{ key: string; type: DialogType }>) => {
      const { key, type } = action.payload;

      if (!state.dialogs[key]) {
        state.dialogs[key] = { isOpen: false, type: null };
      }
      state.dialogs[key].isOpen = !state.dialogs[key].isOpen;
      state.dialogs[key].type = state.dialogs[key].isOpen ? type : null;
    },

    closeCrudDialog: (state: CrudDialogsState, action: PayloadAction<string>) => {
      const key = action.payload;
      if (state.dialogs[key]) {
        state.dialogs[key].isOpen = false;
      }
    },

    setCurrentCrudRow: <T extends Record<string, any>>(
      state: CrudDialogsState,
      action: PayloadAction<{ key: string; data: T | null }>,
    ) => {
      const { key, data } = action.payload;
      if (!state.currentRow) {
        state.currentRow = {};
      }
      state.currentRow[key] = data;
    },

    resetCrudDialog: (state: CrudDialogsState, action: PayloadAction<string>) => {
      const key = action.payload;
      if (state.dialogs[key]) {
        state.dialogs[key] = { isOpen: false, type: null };
      }
      if (state.currentRow && state.currentRow[key]) {
        state.currentRow[key] = null;
      }
    },

    resetAllCrudDialogs: (state: CrudDialogsState) => {
      state.dialogs = {};
      state.currentRow = null;
    },
  },
});

export const { toggleCrudDialog, closeCrudDialog, setCurrentCrudRow, resetCrudDialog, resetAllCrudDialogs } =
  crudDialogsSlice.actions;

export default crudDialogsSlice.reducer;
