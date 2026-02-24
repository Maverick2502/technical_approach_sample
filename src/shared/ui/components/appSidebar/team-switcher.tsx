import { SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "@shared/ui/components/appSidebar/sidebar";
import { House } from "lucide-react";

export function TeamSwitcher() {
  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton size="lg" className="hover:bg-transparent active:cursor-default active:bg-transparent">
          <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary bg-sky-900 text-sidebar-primary-foreground">
            <House />
          </div>
          <div className="grid flex-1 text-left text-sm leading-tight">
            <span className="truncate font-semibold">CRM System</span>
            <span className="truncate text-xs">CRM система</span>
          </div>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
