// src/constants/allPermissions.js

import { PERMISSIONS } from "../enums/role.enum";

// Recursive flatten function to extract all permission strings
const flattenPermissions = (obj, acc = []) => {
  Object.values(obj).forEach((value) => {
    if (typeof value === "string") {
      acc.push(value);
    } else if (typeof value === "object" && value !== null) {
      flattenPermissions(value, acc);
    }
  });
  return acc;
};

export const ALL_PERMISSIONS = flattenPermissions(PERMISSIONS);
