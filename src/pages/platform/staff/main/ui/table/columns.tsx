import type { StaffItemI } from "../../models/types";
import { UserCellActions } from "./cellActions";

import type { RolesI } from "@shared/constants/roles";
import { RoleTranslations } from "@shared/constants/roles";
import { Badge } from "@shared/ui/badge";
import { renderWithFallback } from "@shared/ui/components/customTable/tableUtils";
import type { ColumnDef } from "@tanstack/react-table";

export const columns: ColumnDef<StaffItemI>[] = [
  {
    accessorKey: "full_name",
    header: "Full Name",
    cell: ({ row }) => renderWithFallback(row.original.full_name, name => <span title={name}>{name}</span>),
    meta: { className: "max-w-30 truncate" },
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ row }) => renderWithFallback(row.original.email, email => <span title={email}>{email}</span>),
    meta: { className: "max-w-30 truncate" },
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ row }) => {
      const { role } = row.original;
      const translatedRole = RoleTranslations[role as RolesI] || role;
      return <Badge variant="outline">{translatedRole}</Badge>;
    },
  },
  {
    accessorKey: "is_active",
    header: "Status",
    cell: ({ row }) => <Badge variant="outline">{row.original.is_active ? "Active" : "Blocked"}</Badge>,
  },
  {
    id: "actions",
    cell: ({ row }) => <UserCellActions row={row} />,
    meta: { className: "w-14" },
  },
];
