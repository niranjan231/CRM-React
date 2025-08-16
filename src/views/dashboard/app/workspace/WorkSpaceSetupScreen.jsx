// import React, { useEffect, useState } from "react";
// import { useWorkspace } from "./WorkSpaceContext";
// import { addNewWorkspace, getAllWorkspaces } from "../../Hook/workspaceHooks";
// import { useHistory } from "react-router-dom";
// import { SuccessToast, ErrorToast } from "../../../components/toast";
// import IntranetLandingPage from "./WorkSpaceFIrstPage";

// const WorkspaceSetupScreen = () => {
// //   const { setWorkspaceData, setLoading } = useWorkspace();
//   const history = useHistory();
//   const orgName = localStorage.getItem("orgName");

//   const [setupStarted, setSetupStarted] = useState(false); // ✅ Prevent repeated calls
//  const {nextStep, setNextStep}= useWorkspace();
//   // useEffect(() => {
//   //   if (setupStarted) return;

//   //   setSetupStarted(true); // ✅ Run only once

//   //   const setupWorkspace = async () => {
//   //     try {
        

//   //       const defaultWorkspace = {
//   //         name: "My First Workspace",
//   //         description: "Auto-created workspace. You can edit this anytime.",
//   //         createdBy: "system",
//   //         isDefault: true,
//   //       };

//   //       const createRes = await addNewWorkspace(defaultWorkspace);
//   //       SuccessToast("Default workspace created");

//   //       const res = await getAllWorkspaces();
//   //       const workspaces = res?.data?.workspaces || [];

//   //       const updatedWorkspaces = workspaces.map((workspace, index) => ({
//   //         ...workspace,
//   //         key: workspace._id || `workspace-${index}`,
//   //         initial: workspace.name?.charAt(0).toUpperCase() || "W",
//   //         color: `hsl(${(index * 50) % 360}, 70%, 70%)`,
//   //         role: "Owner",
//   //         isMain: index === 0,
//   //       }));

//   //       setWorkspaceData(updatedWorkspaces);

//   //       // ✅ Redirect to avoid loader being shown again
//   //       history.push(`/${orgName}/dashboard/settings/workspace/workspace-list`);
//   //     } catch (error) {
//   //       console.error("Workspace setup failed:", error);
//   //       ErrorToast("Failed to set up default workspace.");
//   //     } finally {
//   //       setLoading(false);
//   //     }
//   //   };

//   //   setupWorkspace();
//   // }, [setupStarted, setLoading, setWorkspaceData, history, orgName]);
// if (nextStep === 1) {
//   return <><IntranetLandingPage/></>;
// } else if (nextStep === 2) {
//   return (
//     <>
//       <style>
//         {`
//           @keyframes bounce-slow {
//             0%, 100% { transform: translateY(0); }
//             50% { transform: translateY(-10px); }
//           }
//           .animate-bounce-slow {
//             animation: bounce-slow 1.8s ease-in-out infinite;
//           }
//           @keyframes progress-bar {
//             0% { transform: translateX(-100%); }
//             100% { transform: translateX(100%); }
//           }
//           .animate-progress-bar {
//             animation: progress-bar 1.6s linear infinite;
//           }
//           .glow-ring {
//             height: 16rem;
//             width: 16rem;
//             border: 4px solid #3b82f6;
//             opacity: 0.2;
//             filter: blur(40px);
//             animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
//           }
//           @keyframes pulse {
//             0%, 100% {
//               opacity: 0.2;
//             }
//             50% {
//               opacity: 0.4;
//             }
//           }
//         `}
//       </style>

//       <div className="position-relative vh-100 w-100 bg-light d-flex flex-column align-items-center justify-content-center text-center overflow-hidden">
//         <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
//           <div className="glow-ring rounded-circle"></div>
//         </div>

//         <div className="position-relative" style={{ zIndex: 10 }}>
//           <img
//             src="https://cdn-icons-png.flaticon.com/512/3105/3105856.png"
//             alt="Setup illustration"
//             className="animate-bounce-slow"
//             style={{ height: "6rem", width: "6rem" }}
//           />
//         </div>

//         <div className="mt-4 position-relative" style={{ zIndex: 10 }}>
//           <h1 className="fs-5 fw-semibold text-dark">Setting up your workspace</h1>
//           <p className="small text-muted mt-1">This may take a few seconds…</p>
//         </div>

//         <div
//           className="position-relative mt-4 overflow-hidden"
//           style={{
//             zIndex: 10,
//             width: "16rem",
//             height: "0.5rem",
//             backgroundColor: "#d1d5db",
//             borderRadius: "9999px",
//           }}
//         >
//           <div
//             className="position-absolute top-0 start-0 h-100 w-100 animate-progress-bar"
//             style={{
//               background: "linear-gradient(to right, #60a5fa, #2563eb, #60a5fa)",
//               borderRadius: "9999px",
//             }}
//           ></div>
//         </div>
//       </div>
//     </>
//   );
// }

 
// };

// export default WorkspaceSetupScreen;
import React, { useEffect, useState } from "react";
import { useWorkspace } from "./WorkSpaceContext";
import { addNewWorkspace, getAllWorkspaces } from "../../Hook/workspaceHooks";
import { useHistory } from "react-router-dom";
import { SuccessToast, ErrorToast } from "../../../components/toast";
import IntranetLandingPage from "./WorkSpaceFIrstPage";

const WorkspaceSetupScreen = () => {
  const history = useHistory();
  const orgName = localStorage.getItem("orgName");
  const { nextStep, setNextStep } = useWorkspace();

  const [setupStarted, setSetupStarted] = useState(false);

  // ✅ Auto-run setup when step === 2
  useEffect(() => {
    if (nextStep !== 2 || setupStarted) return;

    setSetupStarted(true); // Ensure runs once

    const setupWorkspace = async () => {
      try {
        const form = {
          name: "Your Workspace1",
          description: "A default workspace",
          createdBy: "system",
          isDefault: true,
        };

        const createRes = await addNewWorkspace(form);
        console.log("✅ Workspace created:", createRes.data);

        SuccessToast("Default workspace created!");

        // Optionally fetch all workspaces (for display/confirmation)
        const res = await getAllWorkspaces();
        const workspaces = res?.data?.workspaces || [];

        console.log("📁 All workspaces:", workspaces);

        // ✅ Redirect to workspace list after short delay
        setTimeout(() => {
          history.push(`/${orgName}/dashboard/settings/workspace/workspace-dashboard`);
        }, 1500);
      } catch (error) {
        console.error("Workspace setup failed:", error);
        ErrorToast("Failed to set up workspace.");
      }
    };

    setupWorkspace();
  }, [nextStep, setupStarted, history, orgName]);

  if (nextStep === 1) {
    return <IntranetLandingPage />;
  }

  if (nextStep === 2) {
    return (
      <>
        <style>
          {`
          @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
          }
          .animate-bounce-slow {
            animation: bounce-slow 1.8s ease-in-out infinite;
          }
          @keyframes progress-bar {
            0% { transform: translateX(-100%); }
            100% { transform: translateX(100%); }
          }
          .animate-progress-bar {
            animation: progress-bar 1.6s linear infinite;
          }
          .glow-ring {
            height: 16rem;
            width: 16rem;
            border: 4px solid #3b82f6;
            opacity: 0.2;
            filter: blur(40px);
            animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
          }
          @keyframes pulse {
            0%, 100% { opacity: 0.2; }
            50% { opacity: 0.4; }
          }
        `}
        </style>

        <div className="position-relative vh-100 w-100 bg-light d-flex flex-column align-items-center justify-content-center text-center overflow-hidden">
          <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center">
            <div className="glow-ring rounded-circle"></div>
          </div>

          <div className="position-relative" style={{ zIndex: 10 }}>
            <img
              src="https://cdn-icons-png.flaticon.com/512/3105/3105856.png"
              alt="Setup illustration"
              className="animate-bounce-slow"
              style={{ height: "6rem", width: "6rem" }}
            />
          </div>

          <div className="mt-4 position-relative" style={{ zIndex: 10 }}>
            <h1 className="fs-5 fw-semibold text-dark">Setting up your workspace</h1>
            <p className="small text-muted mt-1">This may take a few seconds…</p>
          </div>

          <div
            className="position-relative mt-4 overflow-hidden"
            style={{
              zIndex: 10,
              width: "16rem",
              height: "0.5rem",
              backgroundColor: "#d1d5db",
              borderRadius: "9999px",
            }}
          >
            <div
              className="position-absolute top-0 start-0 h-100 w-100 animate-progress-bar"
              style={{
                background: "linear-gradient(to right, #60a5fa, #2563eb, #60a5fa)",
                borderRadius: "9999px",
              }}
            ></div>
          </div>
        </div>
      </>
    );
  }

  return null; // fallback
};

export default WorkspaceSetupScreen;
// screen to call step 1 and step up for setup of default workspace