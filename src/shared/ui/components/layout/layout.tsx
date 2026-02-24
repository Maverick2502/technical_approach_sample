import type { ReactNode } from "react";

import { LayoutHeader } from "../appHeader/header";
import { AppSidebar } from "../appSidebar/app-sidebar";

import { SidebarInset, SidebarProvider } from "@shared/ui/components/appSidebar/sidebar";

export const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <LayoutHeader />
        <main className="flex min-h-[100vh] flex-1 flex-col gap-4 p-4 md:min-h-min">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
};
