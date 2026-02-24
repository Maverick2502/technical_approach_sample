import type { MouseEvent, ReactNode } from "react";
import { Fragment, useCallback, useState } from "react";
import { NavLink, useNavigate } from "react-router";

import { cn } from "@shared/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@shared/ui/alert-dialog";
import { ExternalLink } from "lucide-react";

interface DialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  navigateToText?: string;
}

const NavigationConfirmDialog = ({ isOpen, onOpenChange, onConfirm, navigateToText }: DialogProps) => {
  return (
    <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
      <AlertDialogContent className="sm:max-w-[425px]">
        <AlertDialogHeader>
          <AlertDialogTitle className="flex items-center gap-2">
            <ExternalLink className="h-5 w-5 text-slate-500" />
            Подтверждение перехода
          </AlertDialogTitle>
          <AlertDialogDescription className="py-2 text-sm text-muted-foreground">
            <span className="inline">
              Вы уверены, что хотите перейти на{" "}
              <span title={navigateToText} className="line-clamp-2 inline-flex font-bold text-slate-950 underline">
                {navigateToText}
              </span>
              ?
            </span>
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Отмена</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm}>Перейти</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

interface ConfirmNavLinkProps {
  to: string;
  children: ReactNode;
  title?: string;
  navigateToText?: string;
  underlineText?: boolean;
}

export const ConfirmNavLink = ({ to, children, title, navigateToText, underlineText = true }: ConfirmNavLinkProps) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleClick = useCallback((e: MouseEvent) => {
    e.preventDefault();
    setOpen(true);
  }, []);

  const handleConfirm = useCallback(() => {
    setOpen(false);
    navigate(to);
  }, [navigate, to]);

  return (
    <Fragment>
      <NavLink
        to={to}
        title={title}
        onClick={handleClick}
        className={cn("flex w-full text-blue-600", underlineText ? "underline" : null)}
      >
        {children}
      </NavLink>
      <NavigationConfirmDialog
        isOpen={open}
        onOpenChange={setOpen}
        onConfirm={handleConfirm}
        navigateToText={navigateToText}
      />
    </Fragment>
  );
};
