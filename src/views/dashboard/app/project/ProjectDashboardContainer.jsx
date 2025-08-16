import React, { Suspense, lazy, useState } from "react";
import JiraProjectLoader from "./components/CreateProjectLoader";

// Lazy load dashboard with artificial delay
const ProjectDashboard = lazy(() =>
  new Promise((resolve) => {
    console.log("⏳ Loading ProjectDashboard...");
    setTimeout(() => {
      resolve(import("./pages/ProjectDashboard"));
    }, 2000); // Simulated 2 sec delay
  })
);

const ProjectDashboardContainer = () => {
  const [analytics, setAnalytics] = useState(null);

  console.log("🚀 Rendering ProjectDashboardContainer");

  return (
    <Suspense
      fallback={
        <JiraProjectLoader
        
         
        />
      }
    >
    
      <ProjectDashboard  />
    </Suspense>
  );
};

export default ProjectDashboardContainer;
