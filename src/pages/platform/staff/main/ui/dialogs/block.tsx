import { useBlockStaffMutation } from "../../api/staffApi";
import type { StaffItemI } from "../../models/types";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@shared/ui/alert-dialog";
import { Button } from "@shared/ui/button";
import { AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface DialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  item: StaffItemI;
}

export const BlockDialog = ({ isOpen, onOpenChange, item }: DialogProps) => {
  const [blockStaff, { isLoading }] = useBlockStaffMutation();
  const isActive = item?.is_active;

  const handleStatusChange = async () => {
    try {
      const response = await blockStaff({ id: item.id, isBlocking: isActive }).unwrap();
      const successMessage = isActive ? "User successfully blocked" : "User successfully unblocked";
      toast.success(response.message || successMessage, { duration: 1000 });
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      const errorMessage = isActive
        ? "Failed to block user. Please try again!"
        : "Failed to unblock user. Please try again!";
      toast.error(errorMessage, { duration: 1000 });
    }
  };

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={state => {
        if (!state) onOpenChange(state);
      }}
    >
      <AlertDialogContent className="sm:max-w-[425px]">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center">
            <AlertCircle className="mr-2 h-5 w-5" />
            {isActive ? "Block user" : "Unblock user"}
          </AlertDialogTitle>
          <div className="py-2 text-sm text-muted-foreground">
            Are you sure you want to {isActive ? "block" : "unblock"} user{" "}
            <span className="font-bold text-slate-950 underline">{item?.full_name}</span>?
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="outline" disabled={isLoading}>
              Cancel
            </Button>
          </AlertDialogCancel>
          <Button
            variant={isActive ? "destructive" : "default"}
            onClick={handleStatusChange}
            disabled={isLoading}
            isLoading={isLoading}
            className={!isActive ? "bg-green-500 hover:bg-green-600" : ""}
          >
            {isActive ? "Block" : "Unblock"}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
