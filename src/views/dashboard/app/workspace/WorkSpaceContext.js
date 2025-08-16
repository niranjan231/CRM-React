import { createContext, useContext, useState } from "react";

// Create context
const WorkspaceContext = createContext();

// Create provider
export const WorkspaceProvider = ({ children }) => {
  const [hasWorkspace, setHasWorkspace] = useState(false); // you can default this to true/false
  const [nextStep, setNextStep]= useState(1);
  return (
    <WorkspaceContext.Provider value={{ hasWorkspace, setHasWorkspace,nextStep,setNextStep }}>
      {children}
    </WorkspaceContext.Provider>
  );
};//having bot steps and  has workspace

// Create hook for easy use
export const useWorkspace = () => {
  const context = useContext(WorkspaceContext);
  if (!context) {
    throw new Error("useWorkspace must be used within a WorkspaceProvider");
  }
  return context;
};