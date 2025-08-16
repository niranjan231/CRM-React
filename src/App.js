
import React, { useEffect, useState } from "react";
import IndexRouters from "./router/index";
import "./app.css";
import "./assets/scss/hope-ui.scss";
import "./assets/scss/dark.scss";
import "./assets/scss/rtl.scss";
import "./assets/scss/custom.scss";
import "./assets/scss/customizer.scss";

import { Toaster } from "react-hot-toast";
import { WorkspaceProvider } from "./views/dashboard/app/workspace/WorkSpaceContext";
import { ModuleProvider } from "./components/partials/dashboard/SidebarStyle/ModuleContext";

import useUserStore from "./views/dashboard/app/store/userStore";
import { getUserProfile, useTokenRefresher } from "./views/dashboard/app/Hook/userHooks";
import { handleLogOut } from "./utils/session";

function App() {
  const { setUser, user, isAuthenticated, isLoading } = useUserStore();
  const [hasFetched, setHasFetched] = useState(false); // ⛔ Prevent loop
  useTokenRefresher(); //token to refresh app every 30 minutes

  // // ✅ Fetch user profile once on app mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await getUserProfile();
        const userData = response?.data?.user;

        if (userData?.isActive) {
          setUser(userData);
          console.log("✅ User loaded:", userData);
        } else {
          console.warn("🚫 Inactive user");
          setUser(null);
        }
      } catch (error) {
        console.error("❌ Error loading user profile:", error);
        setUser(null);
      } finally {
        setHasFetched(true);
      }
    };

    fetchUser();
  }, [setUser]);

  // // 🧠 Logout after first fetch only if unauthenticated
  // useEffect(() => {
  //   if (hasFetched && !isLoading && (!isAuthenticated || !user?.isActive)) {
  //     console.warn("🔒 Logging out due to invalid session");
  //     handleLogOut();
  //   }
  // }, [hasFetched, isLoading, isAuthenticated, user]);

  // 🔁 Sync across tabs
  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "authSession") {
        const newSession = JSON.parse(event.newValue);
        const thisTabSession = JSON.parse(localStorage.getItem("authSession"));

        if (
          newSession?.adminEmail &&
          thisTabSession?.adminEmail &&
          newSession.adminEmail !== thisTabSession.adminEmail
        ) {
          console.warn("🔁 Switched user in another tab");
          handleLogOut();
        }

        if (!newSession && thisTabSession) {
          console.warn("👋 Logged out from another tab");
          handleLogOut();
        }

        if (!newSession || !newSession.loginToken || !newSession.adminEmail) {
          console.warn("⚠️ Broken session");
          handleLogOut();
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  return (
    <ModuleProvider>
      <WorkspaceProvider>
        <div className="App h-100vh">
          <Toaster />
          <IndexRouters />
        </div>
      </WorkspaceProvider>
    </ModuleProvider>
  );
}

export default App;
