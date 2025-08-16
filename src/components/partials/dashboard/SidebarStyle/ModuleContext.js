// // src/context/ModuleContext.js (or .jsx)

// import React, { createContext, useContext, useState } from "react";

// // 1. Create the context
// export const ModuleContext = createContext();

// // 2. Provider component
// export const ModuleProvider = ({ children }) => {
//   const [selectedModule, setSelectedModule] = useState("Dashboard"); // default module

//   return (
//     <ModuleContext.Provider value={{ selectedModule, setSelectedModule }}>
//       {children}
//     </ModuleContext.Provider>
//   );
// };

// // 3. Custom hook to use the ModuleContext
// export const useModule = () => {
//   const context = useContext(ModuleContext);
//   if (!context) {
//     throw new Error("useModule must be used within a ModuleProvider");
//   }
//   return context;
// };
// src/context/ModuleContext.js

import React, { createContext, useContext, useState, useEffect } from "react";

// 1. Create the context
export const ModuleContext = createContext();

// 2. Provider component
export const ModuleProvider = ({ children }) => {
  const [selectedModule, setSelectedModule] = useState(() => {
    // Initialize from localStorage
    return localStorage.getItem("selectedModule") || "Dashboard";
  });

  // Sync to localStorage whenever selectedModule changes
  useEffect(() => {
    localStorage.setItem("selectedModule", selectedModule);
  }, [selectedModule]);

  return (
    <ModuleContext.Provider value={{ selectedModule, setSelectedModule }}>
      {children}
    </ModuleContext.Provider>
  );
};

// 3. Custom hook to use the ModuleContext
export const useModule = () => {
  const context = useContext(ModuleContext);
  if (!context) {
    throw new Error("useModule must be used within a ModuleProvider");
  }
  return context;
};
//change module context to persist value in local storage of module