import { WorkspaceProvider } from "../../context/WorkspaceContext";
import { Outlet } from "react-router-dom";

const WorkspaceRoutes = () => {
  return (
    <WorkspaceProvider>
      <Outlet />
    </WorkspaceProvider>
  );
};

export default WorkspaceRoutes;
