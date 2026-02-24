export const RolesI = {
  USER: "user",
  ADMIN: "admin",
  MANAGER: "manager",
  CLIENT: "client",
} as const;

export type RolesI = (typeof RolesI)[keyof typeof RolesI];

export const RoleTranslations: Record<RolesI, string> = {
  [RolesI.USER]: "User",
  [RolesI.ADMIN]: "Administrator",
  [RolesI.MANAGER]: "Manager",
  [RolesI.CLIENT]: "Client",
};

const ALL_ROLES = Object.values(RolesI) as RolesI[];

const ROLES = { ALL_ROLES, ...RolesI } as const;

export default ROLES;
