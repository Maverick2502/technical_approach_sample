import { useDeleteStaffMutation } from "../../api/staffApi";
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

export const DeleteStaffDialog = ({ isOpen, onOpenChange, item }: DialogProps) => {
  const [deleteRequest, { isLoading }] = useDeleteStaffMutation();

  const handleDelete = async () => {
    try {
      const response = await deleteRequest(item.id).unwrap();
      toast.success(response.message || "Successfully deleted", { duration: 1000 });
      onOpenChange(false);
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete. Please try again!");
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
          <AlertDialogTitle className="flex items-center text-red-500">
            <AlertCircle className="mr-2 h-5 w-5" />
            Confirm deletion
          </AlertDialogTitle>
          <div className="py-2 text-sm text-muted-foreground">
            Are you sure you want to delete{" "}
            <span className="font-bold text-slate-950 underline">{item?.full_name}</span>? This action cannot be undone.
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant="outline" disabled={isLoading}>
              Cancel
            </Button>
          </AlertDialogCancel>
          <Button variant="destructive" onClick={handleDelete} disabled={isLoading} isLoading={isLoading}>
            Delete
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};
