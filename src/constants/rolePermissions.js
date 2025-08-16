// src/constants/rolePermissions.js

import { PERMISSIONS } from "../enums/role.enum";

export const ROLE_PERMISSIONS_MAP = {
  SuperAdmin: Object.values(PERMISSIONS).flatMap((mod) =>
    typeof mod === "object"
      ? Object.values(mod).flatMap((sub) =>
          typeof sub === "object" ? Object.values(sub) : sub
        )
      : mod
  ),
  OrgAdmin: [
    PERMISSIONS.ORGANIZATION.CREATE,
    PERMISSIONS.ORGANIZATION.EDIT,
    PERMISSIONS.ORGANIZATION.VIEW_MEMBERS,
    PERMISSIONS.ORGANIZATION.INVITE,
    PERMISSIONS.USER.VIEW_PROFILE,
    PERMISSIONS.USER.UPDATE_PROFILE,
  ],
  Manager: [
    PERMISSIONS.CRM.CLIENT.CREATE,
    PERMISSIONS.CRM.CLIENT.EDIT,
    PERMISSIONS.CRM.LEAD.CREATE,
    PERMISSIONS.CRM.LEAD.CONVERT,
  ],
  SupportAgent: [
    PERMISSIONS.USER.RESET_PASSWORD,
    PERMISSIONS.USER.MANAGE_SESSIONS,
  ],
  User: [PERMISSIONS.USER.VIEW_PROFILE],
  Custom: [], // Custom will be manually selected
};
