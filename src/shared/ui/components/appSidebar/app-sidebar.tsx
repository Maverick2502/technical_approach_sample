import { NavMain } from "./nav-main";

import { Sidebar, SidebarContent, SidebarHeader } from "@shared/ui/components/appSidebar/sidebar";
import { TeamSwitcher } from "@shared/ui/components/appSidebar/team-switcher";

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <TeamSwitcher />
      </SidebarHeader>
      <SidebarContent>
        <NavMain />
      </SidebarContent>
    </Sidebar>
  );
}
