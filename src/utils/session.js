// utils/session.js
import { toast } from "react-hot-toast";
import { logoutUser } from "../views/dashboard/app/Hook/authHooks";

export const handleLogOut = async (history = null) => {
  try {
    await logoutUser(); // Call your /api/auth/logout
  } catch (err) {
    console.warn("Logout API failed:", err);
    // Still continue with local logout
  }

  // Clean up local storage
  localStorage.removeItem("authSession");
  localStorage.removeItem("loginToken");
  localStorage.removeItem("orgToken");
  localStorage.removeItem("AdminEmail");
  localStorage.removeItem("orgID");
  localStorage.removeItem("orgName");
  localStorage.removeItem("orgEmail");
  localStorage.removeItem("userId");
  localStorage.removeItem("sidebarMode");// sidebar mode remove on logout to make   main always visible

  toast.error("You have been logged out!");

  setTimeout(() => {
    if (history) {
      history.push("/");
    } else {
      window.location.href = "/";
    }
  }, 500);
};
//centralizes the logout approach to auto logout on tab switching 