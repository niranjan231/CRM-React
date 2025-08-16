// src/store/userStore.js
import { create } from "zustand";

const useUserStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: true,

  setUser: (userData) => {
    console.log("🟡 Setting user data:", userData);
    set({
      user: userData,
      isAuthenticated: userData?.isActive || false,
      isLoading: false,
    });
    console.log("✅ User data set in store.");
  },

  logout: () => {
    console.log("🔴 Logging out user.");
    set({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
    console.log("🧹 User state cleared.");
  },
}));

export default useUserStore;
