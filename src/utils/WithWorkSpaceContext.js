// utils/WithWorkspaceContext.js or near your router file
import React from "react";
import { WorkspaceProvider } from "../views/dashboard/app/workspace/WorkSpaceContext";

const WithWorkspaceContext = (Component) => {
  return (props) => (
    <WorkspaceProvider>
      <Component {...props} />
    </WorkspaceProvider>
  );
};

export default WithWorkspaceContext;
