// import React, { useState, useEffect } from "react";
// import { Container } from "react-bootstrap";
// import useFullPageLoader from "../../Hook/useFullPageLoader";
// import { getAllWorkspaces } from "../../Hook/workspaceHooks";
// import { ErrorToast } from "../../../components/toast";
// import { useHistory } from "react-router-dom";
// import UpdateWorkspaceModal from "./UpdateWorkspaceModal";
// import { MdOutlineEdit, MdDeleteOutline } from "react-icons/md";
// import ConfirmDeleteModal from "./DeleteWorkspaceModal";
// import { SuccessToast } from "../../../components/toast";
// import { deleteWorkspace } from "../../Hook/workspaceHooks";
// import { useWorkspace } from "./WorkSpaceContext";
// const WorkspaceBrowserUI = () => {
//    const { workspaceData, setWorkspaceData, loading, setLoading } = useWorkspace();
//   const [searchTerm, setSearchTerm] = useState("");
//   const [details, setDetails] = useState([]);
//   const [loader, showLoader, hideLoader] = useFullPageLoader();
//   const history = useHistory();
//   const orgName = localStorage.getItem("orgName");
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedWorkspace, setSelectedWorkspace] = useState(null);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [workspaceToDelete, setWorkspaceToDelete] = useState(null);

//   const handleOpenEditModal = (workspace) => {
//     setSelectedWorkspace(workspace);
//     setShowEditModal(true);
//   };

//   const handleCloseEditModal = () => {
//     setShowEditModal(false);
//     setSelectedWorkspace(null);
//   };

//   const handleUpdateSuccess = (updatedData) => {
//     setDetails((prev) =>
//       prev.map((ws) =>
//         ws._id === updatedData._id ? { ...ws, ...updatedData } : ws
//       )
//     );
//   };

//   //logic to delete ws

//   const handleOpenDeletePopup = (workspace) => {
//     setWorkspaceToDelete(workspace);
//     setShowDeleteModal(true);
//   };

//   const handleConfirmDelete = async (workspaceId) => {
//     try {
//       await deleteWorkspace(workspaceId); // Replace with your API call
//       SuccessToast("Workspace deleted");
//       setShowDeleteModal(false);
//       getDetails(); // Re-fetch workspaces
//     } catch (error) {
//       ErrorToast("Failed to delete workspace");
//     }
//   };

//   const getDetails = async () => {
//     try {
//       showLoader();
//       const response = await getAllWorkspaces();
//       console.log("Workspaces fetched:", response);

//       const workspaces = response?.data?.workspaces || [];

//       const updatedWorkspaces = workspaces.map((workspace, index) => ({
//         ...workspace,
//         key: workspace._id || `workspace-${index}`,
//         initial: workspace.name?.charAt(0).toUpperCase() || "W",
//         color: `hsl(${(index * 50) % 360}, 70%, 70%)`, // nice varied colors
//         role: "Owner", // You can modify this based on actual data
//         isMain: index === 0, // Example logic to mark the first one as main
//       }));

//       setDetails(updatedWorkspaces);
//       hideLoader();
//     } catch (error) {
//       console.error("Failed to fetch workspaces:", error);
//       ErrorToast("Failed to fetch workspaces.");
//       hideLoader();
//     }
//   };

//   useEffect(() => {
//     getDetails();
//   }, []);

//   return (
//     <div className="d-flex min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
//       <div className="flex-fill">
//         <Container fluid className="px-4">
//           {/* Search and Filter Header */}
//           <div className="bg-white border-bottom py-4">
//             <div className="row align-items-center">
//               <div className="col-md-6">
//                 <div className="position-relative">
//                   <svg
//                     width="16"
//                     height="16"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     className="position-absolute text-muted"
//                     style={{
//                       left: "12px",
//                       top: "50%",
//                       transform: "translateY(-50%)",
//                     }}
//                   >
//                     <circle cx="11" cy="11" r="8"></circle>
//                     <path d="m21 21-4.35-4.35"></path>
//                   </svg>
//                   <input
//                     type="text"
//                     className="form-control ps-5"
//                     placeholder="Search for a workspace"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     style={{
//                       backgroundColor: "#f8f9fa",
//                       border: "1px solid #dee2e6",
//                     }}
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 text-end">
//                 <button className="btn btn-outline-secondary d-flex align-items-center ms-auto">
//                   <svg
//                     width="16"
//                     height="16"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     className="me-2"
//                   >
//                     <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"></polygon>
//                   </svg>
//                   Filter
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Content Area */}
//           <div className="pt-4">
//             <h4 className="mb-4 fw-semibold text-dark">Recent workspaces</h4>

//             <div className="row g-3">
//               {details
//                 .filter((workspace) =>
//                   workspace.name
//                     .toLowerCase()
//                     .includes(searchTerm.toLowerCase())
//                 )
//                 .map((workspace) => (
//                   <div key={workspace.key} className="col-md-6 col-lg-4">
//                     <div
//                       className="card h-100 border-1 shadow-sm position-relative"
//                       style={{ cursor: "pointer", transition: "all 0.2s ease" }}
//                       onClick={() =>
//                         history.push(
//                           `/${orgName}/dashboard/workspace/about-workspace/${workspace._id}`
//                         )
//                       }
//                       onMouseEnter={(e) => {
//                         e.currentTarget.style.boxShadow =
//                           "0 4px 12px rgba(0,0,0,0.1)";
//                       }}
//                       onMouseLeave={(e) => {
//                         e.currentTarget.style.boxShadow =
//                           "0 1px 3px rgba(0,0,0,0.1)";
//                       }}
//                     >
//                       {/* 🛠 Top-right Action Buttons */}
//                       <div className="position-absolute top-0 end-0 mt-2 me-2 d-flex gap-1 z-3">
//                         {/* Edit */}
//                         <button
//                           className="btn btn-sm btn-light border"
//                           title="Edit Workspace"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleOpenEditModal(workspace);
//                           }}
//                         >
//                           <MdOutlineEdit size={16} />
//                         </button>

//                         {/* Delete */}
//                         <button
//                           className="btn btn-sm btn-light border text-danger"
//                           title="Delete Workspace"
//                           onClick={(e) => {
//                             e.stopPropagation();
//                             handleOpenDeletePopup(workspace);
//                           }}
//                         >
//                           <MdDeleteOutline size={16} />
//                         </button>
//                       </div>

//                       {/* 📦 Card Content */}
//                       <div className="card-body p-4">
//                         <div className="d-flex align-items-center justify-content-between">
//                           <div className="d-flex align-items-center">
//                             <div
//                               className="d-flex align-items-center justify-content-center rounded-3 fw-bold text-white me-3 position-relative"
//                               style={{
//                                 width: "48px",
//                                 height: "48px",
//                                 backgroundColor: workspace.color,
//                                 fontSize: "20px",
//                               }}
//                             >
//                               {workspace.initial}
//                               {workspace.isMain && (
//                                 <div
//                                   className="position-absolute d-flex align-items-center justify-content-center bg-dark rounded-circle"
//                                   style={{
//                                     width: "20px",
//                                     height: "20px",
//                                     bottom: "-2px",
//                                     right: "-2px",
//                                     fontSize: "10px",
//                                   }}
//                                 >
//                                   <svg
//                                     width="12"
//                                     height="12"
//                                     viewBox="0 0 24 24"
//                                     fill="none"
//                                     stroke="white"
//                                     strokeWidth="2"
//                                   >
//                                     <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
//                                     <polyline points="9,22 9,12 15,12 15,22"></polyline>
//                                   </svg>
//                                 </div>
//                               )}
//                             </div>
//                             <div>
//                               <h6 className="mb-0 fw-semibold text-dark">
//                                 {workspace.name}
//                               </h6>
//                             </div>
//                           </div>
//                           <span
//                             className="badge rounded-pill px-3 py-2"
//                             style={{
//                               backgroundColor: "#e3f2fd",
//                               color: "#1976d2",
//                               fontSize: "12px",
//                             }}
//                           >
//                             {workspace.role}
//                           </span>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//             </div>
//           </div>
//         </Container>
//       </div>
//       <UpdateWorkspaceModal
//         show={showEditModal}
//         onClose={handleCloseEditModal}
//         workspace={selectedWorkspace}
//         onUpdateSuccess={handleUpdateSuccess}
//       />
//       <ConfirmDeleteModal
//         show={showDeleteModal}
//         onHide={() => setShowDeleteModal(false)}
//         onConfirm={handleConfirmDelete}
//         workspace={workspaceToDelete}
//       />

//       {loader}
//     </div>
//   );
// };

// export default WorkspaceBrowserUI;
// import React, { useState, useEffect } from "react";
// import { Container } from "react-bootstrap";
// import useFullPageLoader from "../../Hook/useFullPageLoader";
// import { getAllWorkspaces, deleteWorkspace } from "../../Hook/workspaceHooks";
// import { ErrorToast, SuccessToast } from "../../../components/toast";
// import { useHistory } from "react-router-dom";
// import UpdateWorkspaceModal from "./UpdateWorkspaceModal";
// import { MdOutlineEdit, MdDeleteOutline } from "react-icons/md";
// import ConfirmDeleteModal from "./DeleteWorkspaceModal";
// import { useWorkspace } from "./WorkSpaceContext.js";
// import WorkspaceSetupScreen from "./WorkSpaceSetupScreen";
// import IndustryWorkspaceDashboard from "./WorkSpaceDashboard.jsx";

// const WorkspaceBrowserUI = () => {
//   // console.log(useWorkspace,"ws data")
//   const { hasWorkspace, setHasWorkspace } = useWorkspace(); // you can default this to true/false}
//   console.log(hasWorkspace, "hws")
//    const { workspaceData, setWorkspaceData, loading, setLoading } =
//    useWorkspace();

//   const [searchTerm, setSearchTerm] = useState("");
//   const [loader, showLoader, hideLoader] = useFullPageLoader();
//   const history = useHistory();
//   const orgName = localStorage.getItem("orgName");

//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedWorkspace, setSelectedWorkspace] = useState(null);
//   const [showDeleteModal, setShowDeleteModal] = useState(false);
//   const [workspaceToDelete, setWorkspaceToDelete] = useState(null);
//   const [hasFetched, setHasFetched] = useState(false);

//   const handleOpenEditModal = (workspace) => {
//     setSelectedWorkspace(workspace);
//     setShowEditModal(true);
//   };

//   const handleCloseEditModal = () => {
//     setShowEditModal(false);
//     setSelectedWorkspace(null);
//   };

//   const handleUpdateSuccess = (updatedData) => {
//     // setWorkspaceData((prev) =>
//     //   prev.map((ws) =>
//     //     ws._id === updatedData._id ? { ...ws, ...updatedData } : ws
//     //   )
//     // );
//   };

//   const handleOpenDeletePopup = (workspace) => {
//     setWorkspaceToDelete(workspace);
//     setShowDeleteModal(true);
//   };

//   const handleConfirmDelete = async (workspaceId) => {
//     try {
//       await deleteWorkspace(workspaceId);
//       SuccessToast("Workspace deleted");
//       setShowDeleteModal(false);
//       // fetchWorkspaces(); // re-fetch list
//     } catch (error) {
//       ErrorToast("Failed to delete workspace");
//     }
//   };

//   // const fetchWorkspaces = async () => {
//   //   try {
//   //     showLoader();
//   //     // setLoading(true);
//   //     const response = await getAllWorkspaces();

//   //     const workspaces = response?.data?.workspaces || [];

//   //     const updatedWorkspaces = workspaces.map((workspace, index) => ({
//   //       ...workspace,
//   //       key: workspace._id || `workspace-${index}`,
//   //       initial: workspace.name?.charAt(0).toUpperCase() || "W",
//   //       color: `hsl(${(index * 50) % 360}, 70%, 70%)`,
//   //       role: "Owner",
//   //       isMain: index === 0,
//   //     }));

//   //     setWorkspaceData(updatedWorkspaces);
//   //   } catch (error) {
//   //     console.error("Failed to fetch workspaces:", error);
//   //     ErrorToast("Failed to fetch workspaces.");
//   //   } finally {
//   //     hideLoader();
//   //     setLoading(false);
//   //     setHasFetched(true); // ✅ Mark fetch complete
//   //   }
//   // };

//   // useEffect(() => {
//   //   fetchWorkspaces();
//   // }, []);

//   const filteredWorkspaces =
//     workspaceData?.filter((workspace) =>
//       workspace.name?.toLowerCase().includes(searchTerm.toLowerCase())
//     ) || [];

//   return (
//     <div className="d-flex min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
//       <div className="flex-fill">
//         <Container fluid className="px-4">
//           {/* Search and Filter Header */}
//           <div className="bg-white border-bottom py-4">
//             <div className="row align-items-center">
//               <div className="col-md-6">
//                 <div className="position-relative">
//                   <svg
//                     width="16"
//                     height="16"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     className="position-absolute text-muted"
//                     style={{
//                       left: "12px",
//                       top: "50%",
//                       transform: "translateY(-50%)",
//                     }}
//                   >
//                     <circle cx="11" cy="11" r="8"></circle>
//                     <path d="m21 21-4.35-4.35"></path>
//                   </svg>
//                   <input
//                     type="text"
//                     className="form-control ps-5"
//                     placeholder="Search for a workspace"
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     style={{
//                       backgroundColor: "#f8f9fa",
//                       border: "1px solid #dee2e6",
//                     }}
//                   />
//                 </div>
//               </div>
//               <div className="col-md-6 text-end">
//                 <button className="btn btn-outline-secondary d-flex align-items-center ms-auto">
//                   <svg
//                     width="16"
//                     height="16"
//                     viewBox="0 0 24 24"
//                     fill="none"
//                     stroke="currentColor"
//                     strokeWidth="2"
//                     className="me-2"
//                   >
//                     <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"></polygon>
//                   </svg>
//                   Filter
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* Content Area */}
//           <div className="pt-4">
           
//             {console.log(hasWorkspace)}
//             {hasWorkspace ? (
//                <>
//               <h4 className="mb-4 fw-semibold text-dark">Recent workspaces</h4>
//               <IndustryWorkspaceDashboard/>
//               {/* <div className="row g-3">
//                  {loading ? (
//                   <p>Loading workspaces...</p>
//                 ) : filteredWorkspaces.length === 0 ? (
//                   <p>No workspaces found.</p>
//                 ) : (
//                   filteredWorkspaces.map((workspace) => (
//                     <div key={workspace.key} className="col-md-6 col-lg-4">
//                       <div
//                         className="card h-100 border-1 shadow-sm position-relative"
//                         style={{
//                           cursor: "pointer",
//                           transition: "all 0.2s ease",
//                         }}
//                         onClick={() =>
//                           history.push(
//                             `/${orgName}/dashboard/workspace/about-workspace/${workspace._id}`
//                           )
//                         }
//                         onMouseEnter={(e) => {
//                           e.currentTarget.style.boxShadow =
//                             "0 4px 12px rgba(0,0,0,0.1)";
//                         }}
//                         onMouseLeave={(e) => {
//                           e.currentTarget.style.boxShadow =
//                             "0 1px 3px rgba(0,0,0,0.1)";
//                         }}
//                       >
//                         <div className="position-absolute top-0 end-0 mt-2 me-2 d-flex gap-1 z-3">
//                           <button
//                             className="btn btn-sm btn-light border"
//                             title="Edit Workspace"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleOpenEditModal(workspace);
//                             }}
//                           >
//                             <MdOutlineEdit size={16} />
//                           </button>
//                           <button
//                             className="btn btn-sm btn-light border text-danger"
//                             title="Delete Workspace"
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               handleOpenDeletePopup(workspace);
//                             }}
//                           >
//                             <MdDeleteOutline size={16} />
//                           </button>
//                         </div>

//                         <div className="card-body p-4">
//                           <div className="d-flex align-items-center justify-content-between">
//                             <div className="d-flex align-items-center">
//                               <div
//                                 className="d-flex align-items-center justify-content-center rounded-3 fw-bold text-white me-3 position-relative"
//                                 style={{
//                                   width: "48px",
//                                   height: "48px",
//                                   backgroundColor: workspace.color,
//                                   fontSize: "20px",
//                                 }}
//                               >
//                                 {workspace.initial}
//                                 {workspace.isMain && (
//                                   <div
//                                     className="position-absolute d-flex align-items-center justify-content-center bg-dark rounded-circle"
//                                     style={{
//                                       width: "20px",
//                                       height: "20px",
//                                       bottom: "-2px",
//                                       right: "-2px",
//                                       fontSize: "10px",
//                                     }}
//                                   >
//                                     <svg
//                                       width="12"
//                                       height="12"
//                                       viewBox="0 0 24 24"
//                                       fill="none"
//                                       stroke="white"
//                                       strokeWidth="2"
//                                     >
//                                       <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
//                                       <polyline points="9,22 9,12 15,12 15,22"></polyline>
//                                     </svg>
//                                   </div>
//                                 )}
//                               </div>
//                               <div>
//                                 <h6 className="mb-0 fw-semibold text-dark">
//                                   {workspace.name}
//                                 </h6>
//                               </div>
//                             </div>
//                             <span
//                               className="badge rounded-pill px-3 py-2"
//                               style={{
//                                 backgroundColor: "#e3f2fd",
//                                 color: "#1976d2",
//                                 fontSize: "12px",
//                               }}
//                             >
//                               {workspace.role}
//                             </span>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   ))
//                 )} 
//               </div> */}
//             </>
//             ):(
//               <WorkspaceSetupScreen/>
//             )
            
//         }

          
//           </div>
//         </Container>
//       </div>

//       <UpdateWorkspaceModal
//         show={showEditModal}
//         onClose={handleCloseEditModal}
//         workspace={selectedWorkspace}
//         onUpdateSuccess={handleUpdateSuccess}
//       />
//       <ConfirmDeleteModal
//         show={showDeleteModal}
//         onHide={() => setShowDeleteModal(false)}
//         onConfirm={handleConfirmDelete}
//         workspace={workspaceToDelete}
//       />
//       {loader}
//     </div>
//   );
// };

// export default WorkspaceBrowserUI;
import React, { useState, useEffect } from "react";
import { Container } from "react-bootstrap";
import useFullPageLoader from "../../Hook/useFullPageLoader";
import { getAllWorkspaces, deleteWorkspace } from "../../Hook/workspaceHooks";
import { ErrorToast, SuccessToast } from "../../../components/toast";
import { useHistory } from "react-router-dom";
import UpdateWorkspaceModal from "./UpdateWorkspaceModal";
import { MdOutlineEdit, MdDeleteOutline } from "react-icons/md";
import ConfirmDeleteModal from "./DeleteWorkspaceModal";
import { useWorkspace } from "./WorkSpaceContext.js";
import WorkspaceSetupScreen from "./WorkSpaceSetupScreen";
import IndustryWorkspaceDashboard from "./WorkSpaceDashboard.jsx";

const WorkspaceBrowserUI = () => {
  const { hasWorkspace, setHasWorkspace } = useWorkspace();
  const [workspaceData, setWorkspaceData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [loader, showLoader, hideLoader] = useFullPageLoader();
  const history = useHistory();
  const orgName = localStorage.getItem("orgName");

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedWorkspace, setSelectedWorkspace] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [workspaceToDelete, setWorkspaceToDelete] = useState(null);

  const handleOpenEditModal = (workspace) => {
    setSelectedWorkspace(workspace);
    setShowEditModal(true);
  };

  const handleCloseEditModal = () => {
    setShowEditModal(false);
    setSelectedWorkspace(null);
  };

  const handleOpenDeletePopup = (workspace) => {
    setWorkspaceToDelete(workspace);
    setShowDeleteModal(true);
  };

  const handleConfirmDelete = async (workspaceId) => {
    try {
      await deleteWorkspace(workspaceId);
      SuccessToast("Workspace deleted");
      setShowDeleteModal(false);
      fetchWorkspaces(); // Refresh after deletion
    } catch (error) {
      ErrorToast("Failed to delete workspace");
    }
  };

  const fetchWorkspaces = async () => {
    try {
      showLoader();
      const response = await getAllWorkspaces();
      const workspaces = response?.data?.workspaces || [];

      if (workspaces.length > 0) {
        setHasWorkspace(true);
        const updatedWorkspaces = workspaces.map((workspace, index) => ({
          ...workspace,
          key: workspace._id || `workspace-${index}`,
          initial: workspace.name?.charAt(0).toUpperCase() || "W",
          color: `hsl(${(index * 50) % 360}, 70%, 70%)`,
          role: "Owner",
          isMain: index === 0,
        }));
        setWorkspaceData(updatedWorkspaces);
      } else {
        setHasWorkspace(false);
        setWorkspaceData([]);
      }
    } catch (error) {
      console.error("Failed to fetch workspaces:", error);
      ErrorToast("Failed to fetch workspaces.");
    } finally {
      hideLoader();
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const filteredWorkspaces =
    workspaceData?.filter((workspace) =>
      workspace.name?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  return (
    <div className="d-flex min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      {/* <div className="flex-fill">
        <Container fluid className="px-4">
          {/* Search and Filter Header */}
          {/* <div className="bg-white border-bottom py-4">
            <div className="row align-items-center">
              <div className="col-md-6">
                <div className="position-relative">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="position-absolute text-muted"
                    style={{
                      left: "12px",
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                  <input
                    type="text"
                    className="form-control ps-5"
                    placeholder="Search for a workspace"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    style={{
                      backgroundColor: "#f8f9fa",
                      border: "1px solid #dee2e6",
                    }}
                  />
                </div>
              </div>
              <div className="col-md-6 text-end">
                <button className="btn btn-outline-secondary d-flex align-items-center ms-auto">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="me-2"
                  >
                    <polygon points="22,3 2,3 10,12.46 10,19 14,21 14,12.46"></polygon>
                  </svg>
                  Filter
                </button>
              </div>
            </div>
          </div> */}

          {/* Content Area */}
          <div >
            {console.log(hasWorkspace)}
            {hasWorkspace ? (
              <>
                {/* <h4 className="mb-4 fw-semibold text-dark">Recent workspaces</h4> */}
                <IndustryWorkspaceDashboard /> {/*user gets redirected here if he has workspace*/}
              </>
            ) : (
              <WorkspaceSetupScreen /> /*user gets redirected here if he does not  have workspace*/
            )}
          </div>
        {/* </Container> */}
      {/* </div>  */}

      {/* Modals */}
      <UpdateWorkspaceModal
        show={showEditModal}
        onClose={handleCloseEditModal}
        workspace={selectedWorkspace}
        onUpdateSuccess={() => fetchWorkspaces()}
      />

      <ConfirmDeleteModal
        show={showDeleteModal}
        onHide={() => setShowDeleteModal(false)}
        onConfirm={handleConfirmDelete}
        workspace={workspaceToDelete}
      />

      {loader}
    </div>
  );
};

export default WorkspaceBrowserUI;
