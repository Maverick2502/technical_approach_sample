import type { StaffItemI } from "../../models/types";
import { DIALOG_KEYS } from "../dialogs/constants";

import { ROUTES } from "@shared/constants/routes";
import { useCrudDialogs } from "@shared/hooks";
import { Button } from "@shared/ui/button";
import { ConfirmNavLink } from "@shared/ui/components/navigationConfirmDialog/navigationConfirmDialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@shared/ui/dropdown-menu";
import type { Row } from "@tanstack/react-table";
import { EditIcon, Ellipsis, LockKeyholeIcon, Trash, UnlockIcon } from "lucide-react";

interface ActionsProps {
  row: Row<StaffItemI>;
}

export const UserCellActions = ({ row }: ActionsProps) => {
  const blockDialog = useCrudDialogs<StaffItemI>({ key: DIALOG_KEYS.BLOCK });
  const deleteDialog = useCrudDialogs<StaffItemI>({ key: DIALOG_KEYS.DELETE });
  const isActive = row.original.is_active;

  const handleStatusChange = () => {
    blockDialog.setCurrentRow(row.original);
    blockDialog.toggleDialog("block");
  };

  const handleDelete = () => {
    deleteDialog.setCurrentRow(row.original);
    deleteDialog.toggleDialog("delete");
  };

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
          <Ellipsis className="h-4 w-4" />
          <span className="sr-only">Open menu</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-[160px]">
        <DropdownMenuItem onSelect={e => e.preventDefault()}>
          <ConfirmNavLink
            navigateToText={row.original.full_name}
            underlineText={false}
            to={`${ROUTES.staff}/${row.original.id}`}
          >
            Edit
            <DropdownMenuShortcut>
              <EditIcon size={16} />
            </DropdownMenuShortcut>
          </ConfirmNavLink>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleStatusChange}>
          {isActive ? "Block" : "Unblock"}
          <DropdownMenuShortcut>
            {isActive ? <LockKeyholeIcon size={16} /> : <UnlockIcon size={16} />}
          </DropdownMenuShortcut>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={handleDelete} className="!text-red-500">
          Delete
          <DropdownMenuShortcut>
            <Trash size={16} />
          </DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
