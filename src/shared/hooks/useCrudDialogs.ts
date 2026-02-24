import { shallowEqual } from "react-redux";

import { useAppDispatch, useAppSelector } from "./useTypedRedux";

import type { DialogType } from "@shared/models/crudDialogsSlices";
import {
  closeCrudDialog,
  resetCrudDialog,
  setCurrentCrudRow,
  toggleCrudDialog,
} from "@shared/models/crudDialogsSlices";

interface UseCrudDialogsOptions {
  key: string;
}

export const useCrudDialogs = <T extends Record<string, any> = Record<string, any>>({ key }: UseCrudDialogsOptions) => {
  const dispatch = useAppDispatch();

  const dialogState = useAppSelector(
    state => state.crudDialogs.dialogs[key] || { isOpen: false, type: null },
    shallowEqual,
  );

  const currentRow = useAppSelector(state => state.crudDialogs.currentRow?.[key] as T | null, shallowEqual);

  const isOpen = dialogState.isOpen;
  const dialogType = dialogState.type;

  const toggleDialog = (type: DialogType) => {
    dispatch(toggleCrudDialog({ key, type }));
  };

  const closeDialog = () => {
    dispatch(closeCrudDialog(key));
  };

  const setCurrentRow = (data: T | null) => {
    dispatch(setCurrentCrudRow({ key, data }));
  };

  const resetDialog = () => {
    dispatch(resetCrudDialog(key));
  };

  const resetCurrentRow = () => {
    setTimeout(() => {
      dispatch(setCurrentCrudRow({ key, data: null }));
    }, 500);
  };

  return {
    currentRow,
    isOpen,
    closeDialog,
    setCurrentRow,
    resetDialog,
    dialogType,
    toggleDialog,
    resetCurrentRow,
  };
};
