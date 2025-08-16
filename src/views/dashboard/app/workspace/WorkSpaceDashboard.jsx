// import React, { useState, useEffect } from "react";
// import { Col, Row, Modal, Form } from "react-bootstrap";
// // import { API } from "../../../../backend";
// import { Link } from "react-router-dom";
// import Pagination from "../../pagination/pagination";
// import { BsChevronDown, BsChevronUp } from "react-icons/bs";
// import { IoRadioButtonOn } from "react-icons/io5";
// import { FiEye } from "react-icons/fi";
// import { MdDeleteOutline } from "react-icons/md";
// import { HiOutlinePencilAlt } from "react-icons/hi";
// import { Tooltip } from "@mui/material";
// import About from "../../client/about";
// import SubHeader from "../../../../../components/partials/dashboard/HeaderStyle/sub-header";
// import { getAllFirms, deleteFirm, getFirmById } from "../../Hook/firmHooks";
// import { getAllWorkspaces } from "../../Hook/workspaceHooks";
// import ActivityBar from "../../../../../components/partials/components/activitybar";
// // import { getAllTaxes } from "../Hook/taxHooks";
// import { CgProfile } from "react-icons/cg";
// import { toast } from "react-hot-toast";
// // import CreateProducts from "../products/create-products";
// import {
//   ErrorToast,
//   SuccessToast,
//   WarningToast,
// } from "../../../components/toast";
// import {
//   addRecentActivity,
//   getRecentActivities,
// } from "../../Hook/recentActivityHooks";
// // import AboutFirm from "../components/AboutFirm";
// import FirmListTable from "../../firm/components/FirmListTable";
// import { useHistory } from "react-router-dom";
// import useFullPageLoader from "../../Hook/useFullPageLoader";
// import UpdateWorkspaceModal from "./UpdateWorkspaceModal";
// import { deleteWorkspace } from "../../Hook/workspaceHooks";
// import { useWorkspace } from "./WorkSpaceContext";

// const WorkSpaceList = () => {
//   const history = useHistory();
//   const [details, setDetails] = useState([]);
//   const [loader, showLoader, hideLoader] = useFullPageLoader(); //loader on page
//   const [allRecentActivities, setAllRecetActivities] = useState([]);
//   const [singleFirm, setSingleFirm] = useState([]);
//   const [firmDetails, setFirmDetails] = useState({});
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   const [firmAdd, setFirmAdd] = useState({});
//   const [firmTaxes, setFirmTaxes] = useState([]);
//   const [showCreateProducts, setShowCreateProducts] = useState(false);
//   const [showAbout, setShowAbout] = useState(false);
//   const [firmid, setFirmId] = useState("");
//   const [showDelete, setShowDelete] = useState(false);
//   const [showCreateOptions, setShowCreateOptions] = useState(false);
//   const [allFirms, setAllFirms] = useState([]);
//   // const [showFirm, setShowFirm] = useState(false); //state to toggle view of add firm modal
//   const [selectedWorkspace, setSelectedWorkspace] = useState(""); //new state for workspace
//   const [showEditModal, setShowEditModal] = useState(false); //state for managing modal
//   const showFirm = true;
//   const breakPoint = 970;
//   const orgId = localStorage.getItem("orgID");
//   const orgName = localStorage.getItem("orgName");
//   const {hasWorkspace,setHasWorkspace}= useWorkspace();

//   const [showPerPage, setShowPerPage] = useState(10);
//   const [pagination, setPagination] = useState({
//     start: 0,
//     end: showPerPage,
//   });

//   const datetimeString = new Date();
//   const dateObject = new Date(datetimeString);

//   const formattedDate = `${dateObject.getDate()}/${
//     dateObject.getMonth() + 1
//   }/${dateObject.getFullYear()}`;
//   const formattedTime = dateObject.toLocaleTimeString();
//   const getDetails = async () => {
//     showLoader();

//     try {
//       const response = await getAllWorkspaces();
//       console.log("Workspaces fetched:", response);

//       const workspaces = response?.data?.workspaces || [];

//       if (workspaces.length > 0) {
//         const updatedWorkspaces = workspaces.map((workspace, index) => ({
//           ...workspace,
//           key: workspace._id || `workspace-${index}`,
//         }));

//         setDetails(updatedWorkspaces); // Set list for rendering

//         setSelectedWorkspace(updatedWorkspaces[0]); // ✅ Select first workspace by default
//         console.log("Default selected workspace:", updatedWorkspaces[0]);
//         setHasWorkspace(true);
//       } else {
//         console.warn("No workspaces found.");
//         setDetails([]); // Clear list if no workspaces
//         setSelectedWorkspace(null); // Clear selection
//       }
//     } catch (err) {
//       console.error("Failed to fetch workspaces:", err);
//       setDetails([]);
//       setSelectedWorkspace(null);
//       // optionally show error toast or message
//     } finally {
//       hideLoader();
//     }
//   };// set the first workspace by default in about card
//   //changed the get details to fetch workspace details
//   useEffect(() => {
//     getDetails();
//   }, []);

//   const getAllRecentActivities = () => {
//     showLoader();
//     getRecentActivities("firm")
//       .then((response) => {
//         response.status === 200
//           ? setAllRecetActivities(response?.data?.data)
//           : setAllRecetActivities([]);
//       })
//       .catch(() => setAllRecetActivities([]));
//     hideLoader();
//   };

//   useEffect(() => {
//     getAllRecentActivities();
//   }, []);
//   const handleEditWorkspace = (wsData) => {
//     setSelectedWorkspace(wsData);
//     setShowEditModal(true);
//   };
//   // const getFirmTaxes = (id) => {
//   //   showLoader();
//   //   getAllTaxes(id)
//   //     .then((response) => {
//   //       if (response.status === 200) {
//   //         response.data.data.length > 0
//   //           ? setFirmTaxes(response.data.data[0].taxRates)
//   //           : setFirmTaxes([]);
//   //           hideLoader();
//   //       } else {
//   //         setFirmTaxes([]);
//   //           hideLoader();

//   //       }
//   //     })
//   //     .catch(() => {
//   //       setFirmTaxes([]);
//   //         hideLoader();
//   //     });
//   // };

//   const handleDeleteClient = (e) => {
//     showLoader();
//     setFirmId(e);
//     setShowDelete(true);
//     hideLoader();
//   };

//   // const getSingleFirmDetails = (firmId) => {
//   //   getFirmById(firmId).then((response) => {

//   //   });
//   // };

//   const [firmName, setFirmName] = useState("");

//   useEffect(() => {
//     showLoader();
//     getFirmById(firmid)
//       .then((response) => {
//         response.status === 200
//           ? response?.data?.data[0]?.registeredFirmName
//             ? setFirmName(response?.data?.data[0]?.registeredFirmName)
//             : setFirmName(response?.data?.data[0]?.name)
//           : setFirmName("");
//         hideLoader();
//       })
//       .catch(() => setFirmName(""));
//   }, [firmid]);

//   // let firmName = '';
//   const handleDelete = () => {
//     console.log(selectedWorkspace?._id, "workspace id");
//     if (!selectedWorkspace?._id) {
//       WarningToast("No workspace selected for deletion.");
//       return;
//     }

//     showLoader();
//     deleteWorkspace(selectedWorkspace._id)
//       .then((response) => {
//         if (response.status === 200) {
//           const activityForm = {
//             module: ["workspace"],
//             activity: "Workspace Deleted",
//             activityDesc: `Workspace ${selectedWorkspace.name} Deleted Successfully`,
//             createdDate: formattedDate,
//             createdTime: formattedTime,
//           };

//           addRecentActivity(activityForm).then((res) => {
//             if (res.status === 201) getAllRecentActivities();
//           });

//           SuccessToast("Workspace deleted");
//           setShowDelete(false);
//           getDetails(); // refresh workspace list
//           hideLoader();
//         } else {
//           ErrorToast("Unable to delete the workspace");
//           hideLoader();
//         }
//       })
//       .catch((err) => {
//         err?.response?.data?.message
//           ? WarningToast(err?.response?.data?.message)
//           : ErrorToast("Something went wrong");
//         setShowDelete(false);
//         hideLoader();
//       });
//   };

//   const handleDeletedFirms = () => {
//     history.push(`/${orgName}/dashboard/firm/deletedFirms`);
//   };
//  const handleUpdateSuccess = (updatedWorkspace) => {
//   console.log("handleUpdateSuccess called with:", updatedWorkspace);
//   showLoader(); // 👈 Start loader

//   try {
//     setDetails((prev) =>
//       prev.map((ws) =>
//         ws._id === updatedWorkspace._id ? { ...ws, ...updatedWorkspace } : ws
//       )
//     );

//     setSelectedWorkspace((prev) =>
//       prev && prev._id === updatedWorkspace._id
//         ? { ...prev, ...updatedWorkspace }
//         : prev
//     );

//     setShowEditModal(false);
//   } catch (error) {
//     console.error("Error while updating local state:", error);
//   } finally {
//     hideLoader(); // 👈 Stop loader after all updates
//   }
// };

//   // const handleCreateFirm = () => {
//   //   setShowFirm(true); // Set the state to true
//   // };
//   {
//     /*navigating to deleted firm*/
//   }

//   //  useEffect(() => {
//   //   const handleResize = () => setScreenWidth(window.innerWidth);

//   //   // Add event listener for window resize
//   //   window.addEventListener("resize", handleResize);

//   //   // Call handleRadio with the default firm ID if allFirms has data
//   //   if (allFirms?.length > 0) {
//   //     console.log("Default firm ID on page load:", allFirms[0]._id);
//   //     handleRadio(allFirms[0]._id); // Set data for the first firm by default
//   //   } else {
//   //     console.warn("No firms available to fetch data!");
//   //   }

//   //   // Cleanup on component unmount
//   //   return () => {
//   //     window.removeEventListener("resize", handleResize);
//   //   };
//   // }, []); // No change in the dependency array
//   useEffect(() => {
//     const handleResize = () => setScreenWidth(window.innerWidth);

//     // Add event listener for window resize
//     window.addEventListener("resize", handleResize);

//     // // Fetch firms and then call handleRadio
//     // getAllFirms((firms) => {
//     //   console.log("Firms fetched:", firms);

//     //   if (firms?.length > 0) {
//     //     const updatedFirms = firms.map((firm, index) => ({
//     //       ...firm,
//     //       key: firm._id || `firm-${index}`,
//     //     }));
//     //     console.log("Updated firms:", updatedFirms);

//     //     setDetails(updatedFirms); // Update the details with fetched firms

//     //     // Set data for the first firm by default
//     //     console.log("Default firm ID on page load:", updatedFirms[0]._id);
//     //     handleRadio(updatedFirms[0]._id);
//     //   } else {
//     //     console.log("No firms available.");
//     //     setDetails([]); // Fallback to an empty array
//     //   }
//     // });

//     // Cleanup on component unmount
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   }, []); // No change in the dependency array

//   const onPaginationChange = (start, end) => {
//     setPagination({ start: start, end: end });
//   };

//   const handleRadio = async (firmId) => {
//     try {
//       const response = await getFirmById(firmId); // API call
//       if (response.status === 200 && response.data.data) {
//         const firmData = response.data.data;
//         console.log("Firm data fetched successfully:", firmData);
//         setSingleFirm({
//           phone: firmData.phone,
//           email: firmData.email,
//           address1: firmData.add?.address1 || "",
//           address2: firmData.add?.address2 || "",
//           city: firmData.add?.city || "",
//           state: firmData.add?.state || "",
//           country: firmData.add?.country || "",
//           pinCode: firmData.add?.pinCode || "",
//         });
//       }
//     } catch (error) {
//       console.error("Error fetching firm details:", error);
//     }
//   };
//   //fetched single firm data in handle radio

//   const handleShowAbout = (firmId) => {
//     setShowAbout(true);
//     handleRadio(firmId);
//   };
//   console.log("Debug in SourceComponent:", {
//     showFirm,
//     orgName,
//     destinationPath: `/${orgName}/dashboard/firm/add-firm`,
//   });

//   const firmOptions = () => {
//     console.log("firmOptions rendered");
//     console.log("Current State of showCreateOptions:", showCreateOptions);
//     console.log("orgName:", orgName);

//     return (
//       <div className="m-0 p-0" style={{ position: "relative" }}>
//         <Row
//           className="text-dark mx-3 py-2 ps-2 pe-3 my-2"
//           onClick={() => {
//             console.log("Before toggle, showCreateOptions:", showCreateOptions);
//             setShowCreateOptions(!showCreateOptions);
//             console.log("Toggled showCreateOptions to:", !showCreateOptions);
//           }}
//           style={{
//             cursor: "pointer",
//             border: "1px solid #c8c9ca",
//             borderRadius: "5px",
//           }}
//         >
//           <Col sm={10}>Create New</Col>
//           <Col sm={1} className="text-end">
//             {showCreateOptions ? (
//               <BsChevronUp
//                 className="fs-4 text-dark"
//                 style={{ cursor: "pointer" }}
//                 onClick={() =>
//                   console.log("Chevron Up Clicked: showCreateOptions is true")
//                 }
//               />
//             ) : (
//               <BsChevronDown
//                 className="fs-4 text-dark"
//                 style={{ cursor: "pointer" }}
//                 onClick={() =>
//                   console.log(
//                     "Chevron Down Clicked: showCreateOptions is false"
//                   )
//                 }
//               />
//             )}
//           </Col>
//         </Row>
//         {showCreateOptions ? (
//           <ul
//             className="m-0 ms-3 p-0 bg-white rounded"
//             style={{
//               width: "91%",
//               zIndex: 9,
//               listStyle: "none",
//               position: "absolute",
//               boxShadow: "0px 0px 10px #c8c9ca",
//             }}
//           >
//             <Link
//               to={`/${orgName}/dashboard/settings/workspace/create-workspace`}
//             >
//               <li
//                 className="py-2 px-3 text-dark"
//                 style={{ cursor: "pointer" }}
//                 onClick={() => console.log("Create Firm option clicked")}
//               >
//                 {/* <Link */}
//                 {/* //               to={{
// //                 pathname: `/${orgName}/dashboard/firm/add-firm`,
// //                 state: { showFirm, orgName },
// //               }}
// //             >
// //               <li className="py-2 px-3 text-dark" style={{ cursor: "pointer" }}> */}
//                 Create Workspace
//               </li>
//             </Link>
//             {/* <Link to={`/${orgName}/dashboard/firm/deletedFirms`}>
//               <li
//                 className="py-2 px-3 text-dark"
//                 style={{ cursor: "pointer" }}
//                 onClick={() => console.log("Create Firm option clicked")}
//               > */}
//             {/* <Link */}
//             {/* //               to={{
// //                 pathname: `/${orgName}/dashboard/firm/add-firm`,
// //                 state: { showFirm, orgName },
// //               }}
// //             >
// //               <li className="py-2 px-3 text-dark" style={{ cursor: "pointer" }}> */}
//             {/* View deleted Firms
//               </li>
//             </Link> */}
//             {/* <Link to="#">
//               <li
//                 className="py-2 px-3 text-dark"
//                 onClick={() => {
//                   setShowCreateProducts(true);
//                   console.log("Create New Product option clicked");
//                   console.log("Set showCreateProducts to true");
//                 }}
//                 style={{ cursor: "pointer" }}
//               >
//                 Create New Product
//               </li>
//             </Link> */}
//           </ul>
//         ) : (
//           console.log("Dropdown menu is hidden: showCreateOptions is false")
//         )}
//       </div>
//     );
//   };

//   return (
//     <>
//       <SubHeader title="Workspaces" />
//       <div className="">
//         <div
//           className="d-flex text-dark"
//           style={{
//             marginTop: screenWidth >= 1200 ? "-2%" : "-3%",
//             flexDirection: "row",
//             overflowY: "hidden",
//           }}
//         >
//           {/* <Row
//             className="w-25 rounded mx-2"
//             style={{ height: "100%", marginRight: "10%", fontSize: "0.8rem" }}
//           >
//             <Col sm={12} className="bg-white rounded">
//               <Row className="py-2">
//                 <h5 className="text-primary" style={{ fontWeight: "550" }}>
//                   {" "}
//                   About{" "}
//                 </h5>
//               </Row>
//               <Row>
//                 <Col sm={12} style={{ textAlign: "center", height: "100%" }}>
//                   {singleFirm.logo ? (
//                     <img
//                       src={singleFirm.logo}
//                       alt="firm"
//                       height="70rem"
//                       width="70rem"
//                       style={{ borderRadius: "50%" }}
//                     />
//                   ) : (
//                     <CgProfile
//                       className="text-secondary"
//                       style={{ height: "25%", width: "25%" }}
//                     />
//                   )}
//                 </Col>
//                 <Col
//                   className="my-2 text-dark text-center"
//                   style={{
//                     fontWeight: "550",
//                     fontSize: "1rem",
//                     textTransform: "uppercase",
//                   }}
//                 >
//                   {singleFirm === undefined || singleFirm.name === undefined
//                     ? ""
//                     : singleFirm.name}
//                 </Col>
//               </Row>
//             </Col>

//             {/*single workspacedata card*/}
//           {console.log("Selected Workspace Data:", selectedWorkspace)};
//           <Row
//             className="w-25 rounded mx-2"
//             style={{ height: "100%", marginRight: "10%", fontSize: "0.8rem" }}
//           >
//             <Col sm={12} className="mt-2 rounded bg-white">
//               <Row className="py-2">
//                 <h5 className="text-primary" style={{ fontWeight: "550" }}>
//                   About Workspace
//                 </h5>
//               </Row>

//               {!selectedWorkspace ? (
//                 <div className="text-danger p-2">No workspace selected</div>
//               ) : (
//                 <>
//                   {/* Name */}
//                   <Row className="py-1">
//                     <Col md={4} sm={12}>
//                       <div style={{ fontWeight: "550" }}>Name:</div>
//                     </Col>
//                     <Col>{selectedWorkspace.name || "N/A"}</Col>
//                   </Row>

//                   {/* Description */}
//                   <Row className="py-1">
//                     <Col md={4} sm={12}>
//                       <div style={{ fontWeight: "550" }}>Description:</div>
//                     </Col>
//                     <Col>{selectedWorkspace.description || "N/A"}</Col>
//                   </Row>

//                   {/* Visibility */}
//                   <Row className="py-1">
//                     <Col md={4} sm={12}>
//                       <div style={{ fontWeight: "550" }}>Visibility:</div>
//                     </Col>
//                     <Col>{selectedWorkspace.visibility || "N/A"}</Col>
//                   </Row>

//                   {/* Type */}
//                   <Row className="py-1">
//                     <Col md={4} sm={12}>
//                       <div style={{ fontWeight: "550" }}>Type:</div>
//                     </Col>
//                     <Col>{selectedWorkspace.type || "N/A"}</Col>
//                   </Row>

//                   {/* Invite Code */}
//                   <Row className="py-1">
//                     <Col md={4} sm={12}>
//                       <div style={{ fontWeight: "550" }}>Invite Code:</div>
//                     </Col>
//                     <Col>{selectedWorkspace.inviteCode || "N/A"}</Col>
//                   </Row>

//                   {/* Created At */}
//                   <Row className="py-1">
//                     <Col md={4} sm={12}>
//                       <div style={{ fontWeight: "550" }}>Created At:</div>
//                     </Col>
//                     <Col>
//                       {selectedWorkspace.createdAt
//                         ? new Date(selectedWorkspace.createdAt).toLocaleString()
//                         : "N/A"}
//                     </Col>
//                   </Row>
//                 </>
//               )}
//             </Col>
//           </Row>
//           <Row
//             sm={7}
//             className={`h-100 bg-white rounded mx-2 mb-5`}
//             style={{
//               minWidth: screenWidth >= breakPoint ? "50%" : "50%",
//               width: "70%",
//               maxWidth: "80%",
//             }}
//           >
//             <div
//               className="table-responsive mt-2"
//               style={{ minHeight: "50vh" }}
//             >
//               <table className="" style={{ width: "100%" }}>
//                 <thead>
//                   <tr
//                     className="h-20 text-primary fw-bold"
//                     style={{ borderBottom: "1px solid #a09fa3" }}
//                   >
//                     <th
//                       className="fw-bold"
//                       style={{ fontSize: "0.9rem", cursor: "pointer" }}
//                     >
//                       <IoRadioButtonOn style={{ color: "blue" }} />
//                     </th>

//                     <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
//                       Name
//                     </th>
//                     <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
//                       Description
//                     </th>
//                     <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
//                       Visibility
//                     </th>
//                     <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
//                       Created At
//                     </th>
//                     <th
//                       className="fw-bold text-end"
//                       style={{ fontSize: "0.9rem" }}
//                     >
//                       Actions
//                     </th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {details
//                     .slice(pagination.start, pagination.end)
//                     .map((data, index) => (
//                       <tr
//                         key={index}
//                         style={{ borderBottom: "1px solid rgb(227 227 227)" }}
//                       >
//                         <td className="py-3">
//                           <Form.Check.Input
//                             type="radio"
//                             name="radiobtn"
//                             value={data._id}
//                             onChange={() => {
//                               console.log(
//                                 "Radio clicked. Workspace ID:",
//                                 data._id
//                               );
//                               console.log("Full workspace data:", data);
//                               console.log("Setting selected workspace");

//                               handleRadio(data._id); // your existing logic
//                               setSelectedWorkspace(data); // sets workspace for 'About Workspace'
//                             }}
//                             defaultChecked={index === 0}
//                             style={{ cursor: "pointer" }}
//                           />
//                         </td>

//                         <td
//                           className="py-3 text-dark"
//                           onClick={() => getDetails(data._id)}
//                         >
//                           {data.name}
//                         </td>
//                         <td className="py-3 text-muted">
//                           {data.description || "—"}
//                         </td>
//                         <td className="py-3 text-muted">{data.visibility}</td>
//                         <td className="py-3 text-muted">
//                           {new Date(data.createdAt).toLocaleDateString()}
//                         </td>
//                         <td className="py-3 text-end">
//                           <div className="flex align-items-end list-user-action">
//                             <Tooltip title="Edit" key="edit">
//                               <span
//                                 onClick={() => handleEditWorkspace(data)}
//                                 style={{ cursor: "pointer" }}
//                               >
//                                 <HiOutlinePencilAlt
//                                   className="text-success"
//                                   style={{ fontSize: "0.9rem" }}
//                                 />
//                               </span>
//                             </Tooltip>

//                             {/* <Tooltip title="View" key={`view-${data._id}`}>
//                               <Link
//                                 to={`/${orgName}/dashboard/workspace/about-workspace/${data._id}`}
//                               >
//                                 <FiEye
//                                   id="viewWorkSpace"
//                                   className="text-primary mx-2"
//                                   style={{
//                                     fontSize: "1.1rem",
//                                     cursor: "pointer",
//                                   }}
//                                 />
//                               </Link>
//                             </Tooltip> */} {/*view ws not visible for now*/}
//                             {/*changed key for delete and view*/}
//                             <Tooltip title="Delete" key={`delete-${data._id}`}>
//                               <Link to="#">
//                                 <MdDeleteOutline
//                                   id="delete"
//                                   className="text-danger"
//                                   onClick={() => {
//                                     setSelectedWorkspace(data); // <- store workspace info
//                                     setShowDelete(true); // <- open modal
//                                   }}
//                                   style={{
//                                     fontSize: "1.1rem",
//                                     cursor: "pointer",
//                                   }}
//                                 />
//                               </Link>
//                             </Tooltip>
//                           </div>
//                         </td>
//                       </tr>
//                     ))}
//                 </tbody>
//               </table>
//               {/*change table to fetch data of workspaces}

//               {/* Show message if no data */}
//               {details.length === 0 && (
//                 <div className="mt-5 fs-4 text-center text-secondary">
//                   No Workspaces To Show
//                 </div>
//               )}
//             </div>
//             <div className="my-5">
//               <Pagination
//                 showPerPage={showPerPage}
//                 onPaginationChange={onPaginationChange}
//                 total={details.length}
//               />
//             </div>
//           </Row>
//           <ActivityBar
//             options={firmOptions}
//             allRecentActivities={allRecentActivities}
//           />
//         </div>
//         {/* <CreateProducts
//           allFirms={details}
//           showCreateProducts={showCreateProducts}
//           setShowCreateProducts={setShowCreateProducts}
//           firmTaxes={firmTaxes}
//           firmId={firmid}
//         /> */}
//         <About
//           taxes={firmTaxes}
//           title="About Firm"
//           name={singleFirm.name}
//           phone={singleFirm.phone}
//           email={singleFirm.email}
//           address={firmAdd}
//           showAbout={showAbout}
//           setShowAbout={setShowAbout}
//         />
//         <Modal centered show={showDelete} onHide={() => setShowDelete(false)}>
//           <Modal.Body className="my-2">
//             <Row className="mb-2 ms-1">
//               <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
//                 Delete Workspace
//               </Col>
//               <Col sm={12} className="text-secondary text-center px-2 m-0 p-0">
//                 You want to delete the workspace ?
//               </Col>
//             </Row>
//             <div
//               className="ms-2 w-100"
//               style={{
//                 display: "flex",
//                 flexDirection: "row",
//                 justifyContent: "center",
//                 alignItems: "center",
//               }}
//             >
//               <div
//                 className="py-1 px-5 me-2 bg-danger text-white text-center text-p border border-danger"
//                 onClick={() => handleDelete()}
//                 style={{ borderRadius: "4px", cursor: "pointer" }}
//               >
//                 Yes
//               </div>
//               <div
//                 className="bg-white text-primary py-1 px-5 border border-primary text-center"
//                 onClick={() => setShowDelete(false)}
//                 style={{ borderRadius: "5px", cursor: "pointer" }}
//               >
//                 No
//               </div>
//             </div>
//           </Modal.Body>
//         </Modal>
//         {showEditModal && selectedWorkspace && (
//           <UpdateWorkspaceModal
//             show={showEditModal}
//             workspace={selectedWorkspace}
//             onClose={() => setShowEditModal(false)}
//             onUpdateSuccess={handleUpdateSuccess}
//           />
//         )}
//       </div>
//       {loader}
//     </>
//   );
// };

// export default WorkSpaceList;
// // import React, { useState, useEffect } from "react";
// // import { useHistory } from "react-router-dom";
// // import { Table, Spinner, Alert, Button } from "react-bootstrap";
// // import { getAllFirms } from "../Hook/firmHooks";

// // const FirmList = () => {
// //   const history = useHistory();
// //   const [allFirms, setAllFirms] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState("");
// //   const [orgName, setOrgName] = useState(null);

// //   useEffect(() => {
// //     const orgNameFromStorage = localStorage.getItem("orgName");
// //     if (!orgNameFromStorage) {
// //       setError("Organization name is not available in local storage.");
// //       setLoading(false);
// //       return;
// //     }

// //     setOrgName(orgNameFromStorage);
// //     console.log("Type of setAllFirms before API call:", typeof setAllFirms); // Should log "function"

// //     getAllFirms(setAllFirms)
// //       .then(() => setLoading(false))
// //       .catch((err) => {
// //         console.error("Error fetching firms:", err);
// //         setError(err.message || "Failed to fetch firms.");
// //         setLoading(false);
// //       });
// //   }, []);

// //   const handleViewDetails = (firmId) => {
// //     if (!orgName) {
// //       console.error("orgName is not available.");
// //       return;
// //     }
// //     history.push(`/${orgName}/dashboard/firm/about-firm/${firmId}`);
// //   };

// //   return (
// //     <div>
// //       <h2>Firm List</h2>
// //       {loading && (
// //         <div className="text-center">
// //           <Spinner animation="border" />
// //           <p>Loading firms...</p>
// //         </div>
// //       )}
// //       {error && <Alert variant="danger">{typeof error === "string" ? error : JSON.stringify(error)}</Alert>}
// //       {!loading && !error && allFirms.length === 0 && (
// //         <p>No firms found. Add a new firm to get started.</p>
// //       )}
// //       {!loading && !error && allFirms.length > 0 && (
// //         <Table striped bordered hover>
// //           <thead>
// //             <tr>
// //               <th>#</th>
// //               <th>Firm Name</th>
// //               <th>Email</th>
// //               <th>Phone</th>
// //               <th>Invoice Prefix</th>
// //               <th>State</th>
// //               <th>Country</th>
// //               <th>Actions</th>
// //             </tr>
// //           </thead>
// //           <tbody>
// //             {allFirms.map((firm, index) => (
// //               <tr key={firm._id}>
// //                 <td>{index + 1}</td>
// //                 <td>{firm.FirmName}</td> {/*FirmName in response instead of name*/}
// //                 <td>{firm.email}</td>
// //                 <td>{firm.phone}</td>
// //                 <td>{firm.invoicePrefix}</td>
// //                 <td>{firm.add?.state || "N/A"}</td>
// //                 <td>{firm.add?.country || "N/A"}</td>
// //                 <td>
// //                   <Button
// //                     variant="info"
// //                     onClick={() => handleViewDetails(firm._id)}
// //                   >
// //                     View Details
// //                   </Button>
// //                 </td>
// //               </tr>
// //             ))}
// //           </tbody>
// //         </Table>
// //       )}
// //     </div>
// //   );
// // };

// // export default FirmList;
// import React, { useState, useEffect } from 'react';
// import { getAllWorkspaces } from '../../Hook/workspaceHooks';
// import { useHistory } from 'react-router-dom';

// const IndustryWorkspaceDashboard = () => {
//   const [searchTerm, setSearchTerm] = useState('');
//   const [workspaceItems, setWorkspaceItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const history= useHistory();
//   const orgName= localStorage.getItem("orgName")

//   const tags = [
//     'Partner Space',
//     'Fintech Space',
//     'Automotive Space',
//     'Automotive Space',
//     'Automotive Space',
//     'Automotive Space',
//     'Automotive Space',
//     'Automotive Space'
//   ];

//   const getIconBg = (type) => {
//     switch (type) {
//       case 'production': return 'bg-primary';
//       case 'corporation': return 'bg-danger';
//       case 'department': return 'bg-info';
//       case 'budget': return 'bg-primary';
//       case 'company': return 'bg-secondary';
//       default: return 'bg-info';
//     }
//   };

//   useEffect(() => {
//     const fetchWorkspaces = async () => {
//       try {
//         const response = await getAllWorkspaces();
//         if (response?.data?.workspaces) {
//           setWorkspaceItems(response.data.workspaces);
//         }
//       } catch (error) {
//         console.error("Failed to fetch workspaces", error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchWorkspaces();
//   }, []);

//   return (
//     <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
//       {/* Header */}
//       <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm px-4">
//         <div className="container-fluid">
//           <div className="d-flex align-items-center">
//             <div className="me-3">
//               <div className="bg-primary rounded-circle d-flex align-items-center justify-content-center" style={{ width: '32px', height: '32px' }}>
//                 <span className="text-white fw-bold">C</span>
//               </div>
//             </div>
//             <h5 className="mb-0 fw-bold text-dark">Your Workspace</h5>
//           </div>

//           <div className="d-flex align-items-center">
//             <div className="me-3">
//               <span className="badge bg-light text-primary fw-normal px-3 py-2">C</span>
//               <span className="ms-2 text-muted">Cubicle CRM</span>
//             </div>
//             <i className="bi bi-search text-muted me-3" style={{ fontSize: '18px' }}></i>
//             <div className="position-relative me-3">
//               <i className="bi bi-bell text-muted" style={{ fontSize: '18px' }}></i>
//               <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '8px', width: '8px', height: '8px' }}></span>
//             </div>
//             <div className="d-flex align-items-center">
//               <img
//                 src="https://images.unsplash.com/photo-1494790108755-2616b9da5d1d?w=40&h=40&fit=crop&crop=face&q=80"
//                 alt="Aya Nakamura"
//                 className="rounded-circle me-2"
//                 style={{ width: '32px', height: '32px' }}
//               />
//               <div>
//                 <div className="text-dark fw-medium" style={{ fontSize: '14px' }}>Aya Nakamura</div>
//                 <div className="text-muted" style={{ fontSize: '12px' }}>Cloud Banking Acc...</div>
//               </div>
//               <i className="bi bi-chevron-down ms-2 text-muted" style={{ fontSize: '12px' }}></i>
//             </div>
//           </div>
//         </div>
//       </nav>

//       <div className="container-fluid p-4">
//         <div className="row">
//           {/* Sidebar */}
//           <div className="col-lg-3 col-md-4 mb-4">
//             <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
//               <div className="d-flex align-items-center mb-3">
//                 <i className="bi bi-calendar text-muted me-2" style={{ fontSize: '18px' }}></i>
//                 <i className="bi bi-people text-muted me-2" style={{ fontSize: '18px' }}></i>
//                 <i className="bi bi-building text-muted me-2" style={{ fontSize: '18px' }}></i>
//                 <i className="bi bi-currency-dollar text-muted" style={{ fontSize: '18px' }}></i>
//               </div>
//             </div>

//             <div className="bg-primary rounded-3 text-white p-4 mb-4 position-relative overflow-hidden">
//               <div className="position-absolute top-0 end-0 mt-3 me-3">
//                 <i className="bi bi-calendar3 text-white opacity-50" style={{ fontSize: '24px' }}></i>
//               </div>
//               <div className="text-center mb-4">
//                 <div className="bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3" style={{ width: '80px', height: '80px' }}>
//                   <span className="text-white fw-bold fs-3">IW</span>
//                 </div>
//                 <h5 className="fw-bold mb-1">Industry Workspace</h5>
//                 <div className="text-white-50 small">Last Modified | Today 13:15</div>
//               </div>

//               <div className="mb-4">
//                 <div className="text-white-50 small mb-2">Tags</div>
//                 <div className="d-flex flex-wrap gap-2">
//                   <span className="badge bg-white bg-opacity-20 text-white px-3 py-1 rounded-pill">× Partner Space</span>
//                   <span className="badge bg-white bg-opacity-20 text-white px-3 py-1 rounded-pill">× Fintech Space</span>
//                   <span className="badge bg-white bg-opacity-20 text-white px-3 py-1 rounded-pill">+3</span>
//                 </div>
//               </div>
//             </div>

//             <div className="bg-white rounded-3 shadow-sm p-4 mb-4">
//               <h6 className="fw-bold mb-3">Added Tags</h6>
//               <div className="text-muted small mb-3">27 Associated tags</div>
//               <div className="d-flex flex-wrap gap-2">
//                 {tags.map((tag, index) => (
//                   <span key={index} className="badge bg-light text-primary px-3 py-1 rounded-pill d-flex align-items-center">
//                     <span className="me-1">×</span> {tag}
//                   </span>
//                 ))}
//               </div>
//             </div>

//             <div className="bg-white rounded-3 shadow-sm p-4">
//               <h6 className="fw-bold mb-3">Similar Workspaces</h6>
//               <div className="text-muted small mb-3">3 Similar Workspaces</div>
//               <div className="d-flex align-items-center p-3 bg-light rounded-2">
//                 <div className="bg-danger rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '32px', height: '32px' }}>
//                   <span className="text-white fw-bold small">TW</span>
//                 </div>
//                 <div className="flex-grow-1">
//                   <div className="fw-medium">Tech Workspace</div>
//                   <div className="text-muted small">30 Total Items</div>
//                 </div>
//                 <i className="bi bi-chevron-right text-muted" style={{ fontSize: '14px' }}></i>
//               </div>
//             </div>
//           </div>

//           {/* Main Content */}
//           <div className="col-lg-9 col-md-8">
//             <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
//               <div className="dropdown">
//                 <button className="btn btn-outline-primary dropdown-toggle" type="button" data-bs-toggle="dropdown">
//                   Recently Added
//                 </button>
//               </div>
//               <div className="d-flex align-items-center gap-3">
//                 <div className="position-relative">
//                   <input
//                     type="text"
//                     className="form-control pe-5"
//                     placeholder="Search Workspace..."
//                     value={searchTerm}
//                     onChange={(e) => setSearchTerm(e.target.value)}
//                     style={{ width: '300px', minWidth: '200px' }}
//                   />
//                   <i className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-3 text-muted" style={{ fontSize: '14px' }}></i>
//                 </div>
//                <button
//   className="btn btn-primary d-flex align-items-center gap-2"
//   onClick={() => history.push(`/${orgName}/dashboard/settings/workspace/create-workspace`)}
// >
//   <span style={{ fontSize: '16px' }}>+</span>
//   Add Workspace
// </button>

//               </div>
//             </div>

//             {/* Loader */}
//             {loading ? (
//               <div className="text-center py-5">Loading workspaces...</div>
//             ) : (
//               <div className="row g-3">
//                 {workspaceItems
//                   .filter(item => item.name?.toLowerCase().includes(searchTerm.toLowerCase()))
//                   .map((item, index) => (
//                     <div key={index} className="col-12">
//                       <div className="bg-white rounded-3 shadow-sm p-4">
//                         <div className="d-flex align-items-center">
//                           <div className={`${getIconBg(item.type)} rounded-circle d-flex align-items-center justify-content-center me-3 flex-shrink-0`} style={{ width: '48px', height: '48px' }}>
//                             <span className="text-white fw-bold">{item.id || 'WS'}</span>
//                           </div>

//                           <div className="flex-grow-1">
//                             <div className="row align-items-center">
//                               <div className="col-lg-3 col-md-4 mb-2 mb-md-0">
//                                 <h6 className="fw-medium mb-1">{item.name}</h6>
//                                 <div className="text-muted small">{item.subtitle || '—'}</div>
//                               </div>

//                               <div className="col-lg-3 col-md-4 mb-2 mb-md-0">
//                                 <div className="fw-bold text-dark">{item.value || '-'}</div>
//                               </div>

//                               <div className="col-lg-3 col-md-4 mb-2 mb-md-0">
//                                 {item.totalValue && <div className="text-muted">{item.totalValue}</div>}
//                               </div>

//                               <div className="col-lg-3 col-md-12 d-flex justify-content-end">
//                                 <div className="d-flex align-items-center gap-3">
//                                   <button className="btn btn-link p-0 text-muted" style={{ fontSize: '16px' }}>
//                                     ⋯
//                                   </button>
//                                   <i className="bi bi-chevron-right text-muted" style={{ fontSize: '14px' }}></i>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                 ))}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default IndustryWorkspaceDashboard;
// import React, { useState, useEffect } from "react";
// import { getAllWorkspaces } from "../../Hook/workspaceHooks";
// import { useHistory } from "react-router-dom";

// const IndustryWorkspaceDashboard = () => {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [workspaceItems, setWorkspaceItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const history = useHistory();
//   const orgName = localStorage.getItem("orgName");

//   const tags = [
//     "Partner Space",
//     "Fintech Space",
//     "Automotive Space",
//     "Healthcare Space",
//     "Retail Space",
//     "Manufacturing Space",
//     "Education Space",
//     "Banking Space",
//   ];

//   const getIconBg = (type) => {
//     const typeColors = {
//       production: "bg-primary",
//       corporation: "bg-danger",
//       department: "bg-info",
//       budget: "bg-warning",
//       company: "bg-secondary",
//       default: "bg-success",
//     };
//     return typeColors[type] || typeColors.default;
//   };

//   useEffect(() => {
//     const fetchWorkspaces = async () => {
//       try {
//         const response = await getAllWorkspaces();
//         if (response?.data?.workspaces) {
//           setWorkspaceItems(response.data.workspaces);
//         }
//       } catch (error) {
//         console.error("Failed to fetch workspaces", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchWorkspaces();
//   }, []);

//   const filteredWorkspaces = workspaceItems.filter((item) =>
//     item.name?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const handleCreateWorkspace = () => {
//     history.push(`/${orgName}/dashboard/settings/workspace/create-workspace`);
//   };

//   return (
//     <div className="form-wrapper">
//       <div className="min-vh-100 bg-light form-css">
//         {/* Header Navigation */}
//         <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
//           <div className="container-fluid px-4 py-3">
//             <div className="d-flex align-items-center">
//               <div className="me-3">
//                 <div
//                   className="bg-primary rounded-circle d-flex align-items-center justify-content-center"
//                   style={{ width: "40px", height: "40px" }}
//                 >
//                   <span className="text-white fw-bold fs-6">C</span>
//                 </div>
//               </div>
//               <h4 className="mb-0 fw-bold text-dark">Your Workspace</h4>
//             </div>

//             <div className="d-flex align-items-center gap-4">
//               <div className="d-flex align-items-center">
//                 <span className="badge bg-light text-primary fw-normal px-3 py-2 rounded-pill">
//                   C
//                 </span>
//                 <span className="ms-2 text-muted fw-medium">Cubicle CRM</span>
//               </div>

//               <i className="bi bi-search text-muted fs-5 cursor-pointer"></i>

//               <div className="position-relative">
//                 <i className="bi bi-bell text-muted fs-5 cursor-pointer"></i>
//                 <span
//                   className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
//                   style={{ fontSize: "8px", width: "8px", height: "8px" }}
//                 ></span>
//               </div>

//               <div className="d-flex align-items-center cursor-pointer">
//                 <img
//                   src="https://images.unsplash.com/photo-1494790108755-2616b9da5d1d?w=40&h=40&fit=crop&crop=face&q=80"
//                   alt="Aya Nakamura"
//                   className="rounded-circle me-3"
//                   style={{ width: "40px", height: "40px" }}
//                 />
//                 <div className="me-2">
//                   <div className="text-dark fw-medium fs-6">Aya Nakamura</div>
//                   <div className="text-muted small">Cloud Banking Acc...</div>
//                 </div>
//                 <i className="bi bi-chevron-down text-muted small"></i>
//               </div>
//             </div>
//           </div>
//         </nav>

//         <div className="container-fluid p-4">
//           <div className="row g-4">
//             {/* Sidebar */}
//             <div className="col-lg-3 col-md-4">
//               {/* Quick Actions */}
//               <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
//                 <div className="d-flex justify-content-between align-items-center">
//                   <i className="bi bi-calendar3 text-primary fs-4"></i>
//                   <i className="bi bi-people text-success fs-4"></i>
//                   <i className="bi bi-building text-info fs-4"></i>
//                   <i className="bi bi-currency-dollar text-warning fs-4"></i>
//                 </div>
//               </div>

//               {/* Industry Workspace Card */}
//               <div className="bg-white rounded-4 shadow-sm p-4 mb-4 position-relative overflow-hidden">
//                 <div className="position-absolute top-0 end-0 p-3">
//                   <i className="bi bi-calendar3 text-primary opacity-25 fs-2"></i>
//                 </div>

//                 <div className="text-center mb-4">
//                   <div
//                     className="bg-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
//                     style={{ width: "80px", height: "80px" }}
//                   >
//                     <span className="text-white fw-bold fs-2">IW</span>
//                   </div>
//                   <h5 className="fw-bold mb-2 text-dark">Industry Workspace</h5>
//                   <div className="text-muted small">
//                     Last Modified | Today 13:15
//                   </div>
//                 </div>

//                 <div className="mb-4">
//                   <div className="text-muted small mb-3">Tags</div>
//                   <div className="d-flex flex-wrap gap-2">
//                     <span className="badge bg-primary text-white px-3 py-2 rounded-pill">
//                       × Partner Space
//                     </span>
//                     <span className="badge bg-primary text-white px-3 py-2 rounded-pill">
//                       × Fintech Space
//                     </span>
//                     <span className="badge bg-primary text-white px-3 py-2 rounded-pill">
//                       +3
//                     </span>
//                   </div>
//                 </div>
//               </div>

//               {/* Added Tags */}
//               <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
//                 <h6 className="fw-bold mb-3">Added Tags</h6>
//                 <div className="text-muted small mb-3">
//                   {tags.length} Associated tags
//                 </div>
//                 <div className="d-flex flex-wrap gap-2">
//                   {tags.map((tag, index) => (
//                     <span
//                       key={index}
//                       className="badge bg-light text-primary px-3 py-2 rounded-pill d-flex align-items-center cursor-pointer"
//                     >
//                       <span className="me-1">×</span>
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>

//               {/* Similar Workspaces */}
//               <div className="bg-white rounded-4 shadow-sm p-4">
//                 <h6 className="fw-bold mb-3">Similar Workspaces</h6>
//                 <div className="text-muted small mb-3">
//                   3 Similar Workspaces
//                 </div>
//                 <div className="bg-light rounded-3 p-3 cursor-pointer hover-shadow">
//                   <div className="d-flex align-items-center">
//                     <div
//                       className="bg-danger rounded-circle d-flex align-items-center justify-content-center me-3"
//                       style={{ width: "40px", height: "40px" }}
//                     >
//                       <span className="text-white fw-bold">TW</span>
//                     </div>
//                     <div className="flex-grow-1">
//                       <div className="fw-medium">Tech Workspace</div>
//                       <div className="text-muted small">30 Total Items</div>
//                     </div>
//                     <i className="bi bi-chevron-right text-muted"></i>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Main Content */}
//             <div className="col-lg-9 col-md-8">
//               {/* Header Controls */}
//               <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
//                 <div className="dropdown">
//                   <button
//                     className="btn btn-outline-primary dropdown-toggle px-4 py-2"
//                     type="button"
//                     data-bs-toggle="dropdown"
//                   >
//                     Recently Added
//                   </button>
//                 </div>

//                 <div className="d-flex align-items-center gap-3">
//                   <div className="position-relative">
//                     <input
//                       type="text"
//                       className="form-control ps-4 pe-5 py-2"
//                       placeholder="Search Workspace..."
//                       value={searchTerm}
//                       onChange={(e) => setSearchTerm(e.target.value)}
//                       style={{ width: "300px", minWidth: "200px" }}
//                     />
//                     <i className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-3 text-muted"></i>
//                   </div>

//                   <button
//                     className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2"
//                     onClick={handleCreateWorkspace}
//                   >
//                     <span className="fs-5">+</span>
//                     Add Workspace
//                   </button>
//                 </div>
//               </div>

//               {/* Content Area */}
//               {loading ? (
//                 <div className="text-center py-5">
//                   <div className="spinner-border text-primary" role="status">
//                     <span className="visually-hidden">
//                       Loading workspaces...
//                     </span>
//                   </div>
//                   <p className="text-muted mt-3">Loading workspaces...</p>
//                 </div>
//               ) : (
//                 <div className="row g-3">
//                   {filteredWorkspaces.length > 0 ? (
//                     filteredWorkspaces.map((item, index) => (
//                       <div key={index} className="col-12">
//                         <div
//                           className="bg-white rounded-4 shadow-sm p-4 hover-shadow cursor-pointer"
//                           onClick={() =>
//                             history.push(
//                               `/${orgName}/dashboard/workspace/about-workspace/${item._id}`
//                             )
//                           }
//                         >
//                           <div className="d-flex align-items-center">
//                             <div
//                               className={`${getIconBg(
//                                 item.type
//                               )} rounded-circle d-flex align-items-center justify-content-center me-4 flex-shrink-0`}
//                               style={{ width: "56px", height: "56px" }}
//                             >
//                               <span className="text-white fw-bold fs-5">
//                                 {item.id || "WS"}
//                               </span>
//                             </div>

//                             <div className="flex-grow-1">
//                               <div className="row align-items-center">
//                                 <div className="col-lg-4 col-md-6 mb-3 mb-lg-0">
//                                   <h6 className="fw-bold mb-1 text-dark">
//                                     {item.name}
//                                   </h6>
//                                   <div className="text-muted small">
//                                     Invite Code
//                                     {item.inviteCode || "—"}
//                                   </div>
//                                 </div>

//                                 {/* <div className="col-lg-3 col-md-6 mb-3 mb-lg-0">
//                                   <div className="fw-bold text-dark fs-6">
//                                     {item.value || "-"}
//                                   </div>
//                                 </div> */}

//                                 {/* <div className="col-lg-3 col-md-6 mb-3 mb-lg-0">
//                                   {item.totalValue && (
//                                     <div className="text-muted">
//                                       {item.totalValue}
//                                     </div>
//                                   )}
//                                 </div> */}

//                                 <div className="col-lg-2 col-md-6 d-flex justify-content-end">
//                                   <div className="d-flex align-items-center gap-3">
//                                     <button className="btn btn-link p-0 text-muted fs-4">
//                                       ⋯
//                                     </button>
//                                     <i className="bi bi-chevron-right text-muted"></i>
//                                   </div>
//                                 </div>
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     ))
//                   ) : (
//                     <div className="col-12">
//                       <div className="text-center py-5">
//                         <i className="bi bi-folder-x text-muted fs-1 mb-3"></i>
//                         <h5 className="text-muted">No workspaces found</h5>
//                         <p className="text-muted">
//                           Try adjusting your search terms or create a new
//                           workspace.
//                         </p>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default IndustryWorkspaceDashboard;
import React, { useState, useEffect } from "react";

import { Container } from "react-bootstrap";
import useFullPageLoader from "../Hook/useFullPageLoader";
import { getAllWorkspaces } from "../Hook/workspaceHooks";
import { ErrorToast } from "../../components/toast";
import { useHistory } from "react-router-dom";
import UpdateWorkspaceModal from "./UpdateWorkspaceModal";
import { MdOutlineEdit, MdDeleteOutline } from "react-icons/md";
import ConfirmDeleteModal from "./DeleteWorkspaceModal";
import { SuccessToast } from "../../components/toast";
import { deleteWorkspace } from "../Hook/workspaceHooks";
const WorkspaceBrowserUI = () => {

  const [searchTerm, setSearchTerm] = useState("");
  const [workspaceItems, setWorkspaceItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState("grid"); // grid or table
  const history = useHistory();
  const orgName = localStorage.getItem("orgName");

  const tags = [
    "Partner Space",
    "Fintech Space",
    "Automotive Space",
    "Healthcare Space",
    "Retail Space",
    "Manufacturing Space",
    "Education Space",
    "Banking Space",
  ];

  const jiraColors = [
    { bg: "bg-primary", text: "text-white", border: "border-primary" },
    { bg: "bg-success", text: "text-white", border: "border-success" },
    { bg: "bg-warning", text: "text-dark", border: "border-warning" },
    { bg: "bg-danger", text: "text-white", border: "border-danger" },
    { bg: "bg-info", text: "text-white", border: "border-info" },
    { bg: "bg-secondary", text: "text-white", border: "border-secondary" },
    { bg: "bg-dark", text: "text-white", border: "border-dark" },
  ];

  const getWorkspaceInitials = (name) => {
    if (!name) return "WS";
    const words = name.split(" ");
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const getJiraColor = (index) => {
    return jiraColors[index % jiraColors.length];
  };

  const getIconBg = (type) => {
    const typeColors = {
      production: "bg-primary",
      corporation: "bg-danger",
      department: "bg-info",
      budget: "bg-warning",
      company: "bg-secondary",
      default: "bg-success",
    };
    return typeColors[type] || typeColors.default;
  };

  useEffect(() => {
    const fetchWorkspaces = async () => {
      try {
        const response = await getAllWorkspaces();
        if (response?.data?.workspaces) {
          setWorkspaceItems(response.data.workspaces);
        }
      } catch (error) {
        console.error("Failed to fetch workspaces", error);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkspaces();
  }, []);

  const filteredWorkspaces = workspaceItems.filter((item) =>
    item.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateWorkspace = () => {
    history.push(`/${orgName}/dashboard/settings/workspace/create-workspace`);
  };

  const renderGridView = () => (
    <div className="row g-4">
      {filteredWorkspaces.map((item, index) => {
        const colorScheme = getJiraColor(index);
        return (
          <div key={index} className="col-xl-4 col-lg-6 col-md-6">
            <div
              className={`bg-white rounded-4 shadow-sm border-2 ${colorScheme.border} border-opacity-25 hover-shadow cursor-pointer h-100 transition-all`}
              onClick={() =>
                history.push(
                  `/${orgName}/dashboard/workspace/about-workspace/${item._id}`
                )
              }
              style={{ transition: "all 0.3s ease" }}
            >
              <div className="p-4">
                <div className="d-flex align-items-start justify-content-between mb-3">
                  <div
                    className={`${colorScheme.bg} rounded-3 d-flex align-items-center justify-content-center flex-shrink-0`}
                    style={{ width: "48px", height: "48px" }}
                  >
                    <span className={`${colorScheme.text} fw-bold fs-5`}>
                      {getWorkspaceInitials(item.name)}
                    </span>
                  </div>
                  <div className="dropdown">
                    <button
                      className="btn btn-link p-0 text-muted fs-4"
                      data-bs-toggle="dropdown"
                      onClick={(e) => e.stopPropagation()}
                    >
                      ⋯
                    </button>
                    <ul className="dropdown-menu dropdown-menu-end">
                      <li>
                        <button
                          type="button"
                          className="dropdown-item"
                          onClick={(e) => {
                            e.stopPropagation(); /* your edit logic */
                          }}
                        >
                          Edit
                        </button>
                      </li>
                      <li>
                        <button
                          type="button"
                          className="dropdown-item"
                          onClick={(e) => {
                            e.stopPropagation(); /* your share logic */
                          }}
                        >
                          Share
                        </button>
                      </li>
                      <li>
                        <hr className="dropdown-divider" />
                      </li>
                      <li>
                        <button
                          type="button"
                          className="dropdown-item text-danger"
                          onClick={(e) => {
                            e.stopPropagation(); /* your delete logic */
                          }}
                        >
                          Delete
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="mb-3">
                  <h6 className="fw-bold mb-2 text-dark">{item.name}</h6>
                  <p className="text-muted small mb-0 line-clamp-2">
                    {item.description || "No description available"}
                  </p>
                </div>

                <div className="d-flex align-items-center justify-content-between">
                  {item.inviteCode && (
                    <span
                      className={`badge ${colorScheme.bg} ${colorScheme.text} px-3 py-2 rounded-pill`}
                    >
                      #{item.inviteCode}
                    </span>
                  )}
                  <div className="d-flex align-items-center text-muted small">
                    <i className="bi bi-people me-1"></i>
                    <span>{item.memberCount || 0}</span>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-top border-light">
                  <div className="d-flex align-items-center justify-content-between">
                    <span className="text-muted small">
                      Updated {item.updatedAt || "recently"}
                    </span>
                    <i className="bi bi-arrow-right text-muted"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  const renderTableView = () => (
    <div className="bg-white rounded-4 shadow-sm overflow-hidden">
      <div className="table-responsive">
        <table className="table table-hover mb-0">
          <thead className="bg-light">
            <tr>
              <th className="border-0 px-4 py-3 fw-bold text-dark">
                Workspace
              </th>
              <th className="border-0 px-4 py-3 fw-bold text-dark">
                Invite Code
              </th>
              <th className="border-0 px-4 py-3 fw-bold text-dark">Members</th>
              <th className="border-0 px-4 py-3 fw-bold text-dark">Updated</th>
              <th className="border-0 px-4 py-3 fw-bold text-dark">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredWorkspaces.map((item, index) => {
              const colorScheme = getJiraColor(index);
              return (
                <tr
                  key={index}
                  className="cursor-pointer"
                  onClick={() =>
                    history.push(
                      `/${orgName}/dashboard/workspace/about-workspace/${item._id}`
                    )
                  }
                >
                  <td className="px-4 py-3 border-0">
                    <div className="d-flex align-items-center">
                      <div
                        className={`${colorScheme.bg} rounded-3 d-flex align-items-center justify-content-center me-3 flex-shrink-0`}
                        style={{ width: "40px", height: "40px" }}
                      >
                        <span className={`${colorScheme.text} fw-bold`}>
                          {getWorkspaceInitials(item.name)}
                        </span>
                      </div>
                      <div>
                        <div className="fw-bold text-dark">{item.name}</div>
                        <div className="text-muted small">
                          {item.description || "No description"}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 border-0">
                    {item.inviteCode && (
                      <span
                        className={`badge ${colorScheme.bg} ${colorScheme.text} px-3 py-2 rounded-pill`}
                      >
                        #{item.inviteCode}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 border-0">
                    <div className="d-flex align-items-center text-muted">
                      <i className="bi bi-people me-1"></i>
                      <span>{item.memberCount || 0}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 border-0">
                    <span className="text-muted small">
                      {item.updatedAt || "Recently"}
                    </span>
                  </td>
                  <td className="px-4 py-3 border-0">
                    <div className="dropdown">
                      <button
                        className="btn btn-link p-0 text-muted"
                        data-bs-toggle="dropdown"
                        onClick={(e) => e.stopPropagation()}
                      >
                        ⋯
                      </button>
                      <ul className="dropdown-menu dropdown-menu-end">
                        <li>
                          <button
                            type="button"
                            className="dropdown-item"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Edit
                          </button>
                        </li>
                        <li>
                          <button
                            type="button"
                            className="dropdown-item"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Share
                          </button>
                        </li>
                        {/* <li>
                          <hr className="dropdown-divider" />
                        </li> */}
                        <li>
                          <button
                            type="button"
                            className="dropdown-item text-danger"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Delete
                          </button>
                        </li>
                      </ul>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="form-wrapper">
      <div className="min-vh-100 bg-light form-css">
        {/* Header Navigation */}
        <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
          <div className="container-fluid px-4 py-3">
            <div className="d-flex align-items-center">
              <div className="me-3">
                <div
                  className="bg-primary rounded-circle d-flex align-items-center justify-content-center"
                  style={{ width: "40px", height: "40px" }}
                >
                  <span className="text-white fw-bold fs-6">C</span>
                </div>
              </div>
              <h4 className="mb-0 fw-bold text-dark">Your Workspace</h4>
            </div>

            <div className="d-flex align-items-center gap-4">
              <div className="d-flex align-items-center">
                <span className="badge bg-light text-primary fw-normal px-3 py-2 rounded-pill">
                  C
                </span>
                <span className="ms-2 text-muted fw-medium">Cubicle CRM</span>
              </div>

              <i className="bi bi-search text-muted fs-5 cursor-pointer"></i>

              <div className="position-relative">
                <i className="bi bi-bell text-muted fs-5 cursor-pointer"></i>
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: "8px", width: "8px", height: "8px" }}
                ></span>
              </div>

              <div className="d-flex align-items-center cursor-pointer">
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b9da5d1d?w=40&h=40&fit=crop&crop=face&q=80"
                  alt="Aya Nakamura"
                  className="rounded-circle me-3"
                  style={{ width: "40px", height: "40px" }}
                />
                <div className="me-2">
                  <div className="text-dark fw-medium fs-6">Aya Nakamura</div>
                  <div className="text-muted small">Cloud Banking Acc...</div>
                </div>
                <i className="bi bi-chevron-down text-muted small"></i>
              </div>
            </div>
          </div>
        </nav>

        <div className="container-fluid p-4">
          <div className="row g-4">
            {/* Sidebar */}
            <div className="col-lg-3 col-md-4">
              {/* Quick Actions */}
              <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
                <div className="d-flex justify-content-between align-items-center">
                  <i className="bi bi-calendar3 text-primary fs-4"></i>
                  <i className="bi bi-people text-success fs-4"></i>
                  <i className="bi bi-building text-info fs-4"></i>
                  <i className="bi bi-currency-dollar text-warning fs-4"></i>
                </div>
              </div>

              {/* Industry Workspace Card */}
              <div className="bg-white rounded-4 shadow-sm p-4 mb-4 position-relative overflow-hidden">
                <div className="position-absolute top-0 end-0 p-3">
                  <i className="bi bi-calendar3 text-primary opacity-25 fs-2"></i>
                </div>

                <div className="text-center mb-4">
                  <div
                    className="bg-primary rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: "80px", height: "80px" }}
                  >
                    <span className="text-white fw-bold fs-2">IW</span>
                  </div>
                  <h5 className="fw-bold mb-2 text-dark">Industry Workspace</h5>
                  <div className="text-muted small">
                    Last Modified | Today 13:15
                  </div>
                </div>

                <div className="mb-4">
                  <div className="text-muted small mb-3">Tags</div>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge bg-primary text-white px-3 py-2 rounded-pill">
                      × Partner Space
                    </span>
                    <span className="badge bg-primary text-white px-3 py-2 rounded-pill">
                      × Fintech Space
                    </span>
                    <span className="badge bg-primary text-white px-3 py-2 rounded-pill">
                      +3
                    </span>
                  </div>
                </div>
              </div>

              {/* Added Tags */}
              <div className="bg-white rounded-4 shadow-sm p-4 mb-4">
                <h6 className="fw-bold mb-3">Added Tags</h6>
                <div className="text-muted small mb-3">
                  {tags.length} Associated tags
                </div>
                <div className="d-flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <span
                      key={index}
                      className="badge bg-light text-primary px-3 py-2 rounded-pill d-flex align-items-center cursor-pointer"
                    >
                      <span className="me-1">×</span>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Similar Workspaces */}
              <div className="bg-white rounded-4 shadow-sm p-4">
                <h6 className="fw-bold mb-3">Similar Workspaces</h6>
                <div className="text-muted small mb-3">
                  3 Similar Workspaces
                </div>
                <div className="bg-light rounded-3 p-3 cursor-pointer hover-shadow">
                  <div className="d-flex align-items-center">
                    <div
                      className="bg-danger rounded-circle d-flex align-items-center justify-content-center me-3"
                      style={{ width: "40px", height: "40px" }}
                    >
                      <span className="text-white fw-bold">TW</span>
                    </div>
                    <div className="flex-grow-1">
                      <div className="fw-medium">Tech Workspace</div>
                      <div className="text-muted small">30 Total Items</div>
                    </div>
                    <i className="bi bi-chevron-right text-muted"></i>
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content */}
            <div className="col-lg-9 col-md-8">
              {/* Header Controls */}
              <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
                <div className="d-flex align-items-center gap-3">
                  <div className="dropdown">
                    <button
                      className="btn btn-outline-primary dropdown-toggle px-4 py-2"
                      type="button"
                      data-bs-toggle="dropdown"
                    >
                      Recently Added
                    </button>
                  </div>

                  {/* View Toggle */}
                  <div className="btn-group" role="group">
                    <button
                      type="button"
                      className={`btn ${
                        viewMode === "grid"
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => setViewMode("grid")}
                    >
                      <i className="bi bi-grid-3x3-gap me-1"></i>
                      Grid
                    </button>
                    <button
                      type="button"
                      className={`btn ${
                        viewMode === "table"
                          ? "btn-primary"
                          : "btn-outline-primary"
                      }`}
                      onClick={() => setViewMode("table")}
                    >
                      <i className="bi bi-list-ul me-1"></i>
                      Table
                    </button>
                  </div>
                </div>

                <div className="d-flex align-items-center gap-3">
                  <div className="position-relative">
                    <input
                      type="text"
                      className="form-control ps-4 pe-5 py-2"
                      placeholder="Search Workspace..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      style={{ width: "300px", minWidth: "200px" }}
                    />
                    <i className="bi bi-search position-absolute top-50 end-0 translate-middle-y me-3 text-muted"></i>
                  </div>

                  <button
                    className="btn btn-primary d-flex align-items-center gap-2 px-4 py-2"
                    onClick={handleCreateWorkspace}
                  >
                    <span className="fs-5">+</span>
                    Add Workspace
                  </button>
                </div>
              </div>

              {/* Content Area */}
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">
                      Loading workspaces...
                    </span>
                  </div>
                  <p className="text-muted mt-3">Loading workspaces...</p>
                </div>
              ) : (
                <>
                  {filteredWorkspaces.length > 0 ? (
                    viewMode === "grid" ? (
                      renderGridView()
                    ) : (
                      renderTableView()
                    )
                  ) : (
                    <div className="text-center py-5">
                      <i className="bi bi-folder-x text-muted fs-1 mb-3"></i>
                      <h5 className="text-muted">No workspaces found</h5>
                      <p className="text-muted">
                        Try adjusting your search terms or create a new
                        workspace.
                      </p>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .transition-all {
          transition: all 0.3s ease;
        }

        .hover-shadow:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15) !important;
        }

        .cursor-pointer {
          cursor: pointer;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .border-opacity-25 {
          border-color: rgba(var(--bs-border-color-rgb), 0.25) !important;
        }
      `}</style>
    </div>
  );
};

export default WorkspaceBrowserUI;

//changed workspace list dashboard
