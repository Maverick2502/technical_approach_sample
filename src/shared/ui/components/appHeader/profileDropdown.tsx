import { sessionApi, useLogoutMutation } from "@pages/auth/login/api/sessionApi";
import { useAppDispatch } from "@shared/hooks";
import { resetAllCrudDialogs } from "@shared/models/crudDialogsSlices";
import { Avatar, AvatarFallback } from "@shared/ui/avatar";
import { Button } from "@shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@shared/ui/dropdown-menu";
import { Loader2, LogOut } from "lucide-react";

export const ProfileDropdown = () => {
  const dispatch = useAppDispatch();

  const { data: userData } = sessionApi.endpoints.getMe.useQueryState();
  const [logout, { isLoading }] = useLogoutMutation();
  const firstName = userData?.data.full_name.charAt(0) || "-";

  const handleLogout = async () => {
    try {
      await logout().unwrap();
      dispatch(resetAllCrudDialogs());
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  if (isLoading)
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white bg-opacity-90">
        <Loader2 className="h-12 w-12 animate-spin text-gray-600" />
        <p className="font-medium text-gray-600">Signing out...</p>
      </div>
    );

  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            <AvatarFallback>{firstName}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userData?.data.full_name}</p>
            <p className="text-xs leading-none text-muted-foreground">{userData?.data.role.toUpperCase()}</p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="cursor-pointer" onClick={handleLogout}>
          <LogOut className="mr-2 h-4 w-4" />
          Sign out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
