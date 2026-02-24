import { Fragment } from "react/jsx-runtime";
import { NavLink } from "react-router";

import type { MenuItem } from "./constants";
import { items } from "./constants";

import { PermissionGuard } from "@shared/lib/permissionGuard";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@shared/ui/components/appSidebar/sidebar";

const sectionPermissions: Record<string, string[]> = {
  platform: ["admin", "manager", "client", "user"],
};

export const NavMain = () => {
  return (
    <Fragment>
      <PermissionGuard hasPermission={sectionPermissions.platform}>
        <SidebarGroup className="group-data-[collapsible=icon]:hidden">
          <SidebarGroupLabel>Platform</SidebarGroupLabel>
          <SidebarMenu>
            {items.projects.map((item: MenuItem, idx: number) => (
              <SidebarMenuItem key={`${item.title}-${idx}`}>
                <NavLink to={item.url}>
                  {({ isActive }) => (
                    <SidebarMenuButton isActive={isActive} asChild tooltip={item.title}>
                      <div>
                        <item.icon />
                        <span title={item.title}>{item.title}</span>
                      </div>
                    </SidebarMenuButton>
                  )}
                </NavLink>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </PermissionGuard>
    </Fragment>
  );
};
