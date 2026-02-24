import { Fragment, useEffect } from "react";

import type { StaffItemI } from "../../models/types";
import { BlockDialog } from "./block";
import { DIALOG_KEYS } from "./constants";
import { DeleteStaffDialog } from "./delete";

import { useCrudDialogs } from "@shared/hooks";

export const CrudDialogs = () => {
  const blockDialog = useCrudDialogs<StaffItemI>({ key: DIALOG_KEYS.BLOCK });
  const deleteDialog = useCrudDialogs<StaffItemI>({ key: DIALOG_KEYS.DELETE });

  useEffect(() => {
    return () => {
      blockDialog.resetDialog();
      deleteDialog.resetDialog();
    };
  }, []);

  return (
    <Fragment>
      {blockDialog.dialogType === "block" && blockDialog.currentRow && (
        <BlockDialog
          key={DIALOG_KEYS.BLOCK}
          isOpen={blockDialog.isOpen}
          item={blockDialog.currentRow}
          onOpenChange={open => {
            if (!open) {
              blockDialog.closeDialog();
              blockDialog.resetCurrentRow();
            }
          }}
        />
      )}
      {deleteDialog.dialogType === "delete" && deleteDialog.currentRow && (
        <DeleteStaffDialog
          key={DIALOG_KEYS.DELETE}
          isOpen={deleteDialog.isOpen}
          item={deleteDialog.currentRow}
          onOpenChange={open => {
            if (!open) {
              deleteDialog.closeDialog();
              deleteDialog.resetCurrentRow();
            }
          }}
        />
      )}
    </Fragment>
  );
};
