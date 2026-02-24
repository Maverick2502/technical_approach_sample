import { BriefcaseBusiness, type LucideIcon, UserPlusIcon } from "lucide-react";

export interface MenuItem {
  title: string;
  url: string;
  icon: LucideIcon;
  isActive?: boolean;
}

export const items: {
  projects: MenuItem[];
} = {
  projects: [
    {
      title: "Staff",
      url: "/platform/staff",
      icon: UserPlusIcon,
    },
  ],
};
