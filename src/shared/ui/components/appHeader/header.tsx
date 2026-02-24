import { useLocation } from "react-router";

import { SidebarTrigger } from "../appSidebar/sidebar";
import { ProfileDropdown } from "./profileDropdown";

import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@shared/ui/breadcrumb";
import { Separator } from "@shared/ui/separator";

type ParentSection = {
  path: string;
  label: string;
};

const breadcrumbsMap: Record<string, string> = {
  "/platform/clients": "Clients",
};

const getParentSection = (pathname: string): ParentSection | null => {
  if (pathname.startsWith("/platform")) {
    return { path: "/platform", label: "Platform" };
  }
  return null;
};

const getBreadcrumbTitle = (pathname: string): string => {
  if (breadcrumbsMap[pathname]) {
    return breadcrumbsMap[pathname];
  }

  const pathParts = pathname.split("/");

  if (pathParts.length >= 3) {
    const basePath = `/${pathParts[1]}/${pathParts[2]}`;
    if (breadcrumbsMap[basePath]) {
      return breadcrumbsMap[basePath];
    }
  }

  return "[Unknown path]";
};

export const LayoutHeader = () => {
  const { pathname } = useLocation();
  const breadcrumbTitle = getBreadcrumbTitle(pathname);
  const parentSection = getParentSection(pathname);

  return (
    <header className="group-has-data-[collapsible=icon]/sidebar-wrapper:h-16 flex h-16 shrink-0 items-center gap-2 border-b p-4 transition-[width,height] ease-linear">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />

      <Breadcrumb>
        <BreadcrumbList>
          {parentSection && (
            <>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink className="text-base font-medium">{parentSection.label}</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
            </>
          )}
          <BreadcrumbItem>
            <BreadcrumbPage className="text-base font-medium">{breadcrumbTitle}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center space-x-4">
        <ProfileDropdown />
      </div>
    </header>
  );
};
