// // import React, { useState, useContext, useEffect } from "react";
// // import { Link, useLocation, useHistory, useParams } from "react-router-dom";

// // import {
// //   Accordion,
// //   useAccordionButton,
// //   AccordionContext,
// // } from "react-bootstrap";
// // // import {Store} from 'react-icons/'
// // import { MdSell, MdSpaceDashboard } from "react-icons/md";
// // import {
// //   FaUser,
// //   FaFileInvoice,
// //   FaStoreAlt,
// //   FaInvision,
// //   FaMoneyBillAlt,
// //   FaShoppingCart,
// // } from "react-icons/fa";
// // import { HiOutlineLogout, HiReceiptTax } from "react-icons/hi";
// // import { GoChecklist } from "react-icons/go";
// // import ListIcon from "@mui/icons-material/List";

// // import SupervisorAccountIcon from "@mui/icons-material/SupervisorAccount";
// // import AddIcon from "@mui/icons-material/Add";
// // import useOrgStore from "../../../../views/dashboard/app/store/orgStore/orgStore";
// // // import Tooltip from "react-bootstrap/Tooltip";
// // import OverlayTrigger from "react-bootstrap/OverlayTrigger";
// // import { Tooltip } from "@mui/material";
// // // import {DashboardIcon} from '@mui/icons-material';
// // // import {PeopleIcon} from '@mui/icons-material/People';
// // // import {StoreIcon} from '@mui/icons-material/Store';
// // // import {DescriptionIcon} from '@mui/icons-material/Description';
// // import {
// //   PeopleAlt,
// //   Description,
// //   Dashboard,
// //   Store,
// //   Leaderboard,
// //   AccountCircle,
// //   Schema,
// //   Settings,
// //   LocationSearching,
// //   VerifiedUserOutlined,
// //   CorporateFare,
// // } from "@mui/icons-material";
// // // import { toast } from "react-hot-toast";
// // import { ErrorToast } from "../../../../views/dashboard/components/toast";
// // // import { ToastContainer } from "react-toastify";

// // function CustomToggle({ children, eventKey, onClick }) {
// //   const { activeEventKey } = useContext(AccordionContext);

// //   const decoratedOnClick = useAccordionButton(eventKey, (active) =>
// //     onClick({ state: !active, eventKey: eventKey })
// //   );

// //   const isCurrentEventKey = activeEventKey === eventKey;
// //   return (
// //     <Link
// //       to="#"
// //       aria-expanded={isCurrentEventKey ? "true" : "false"}
// //       className="nav-link"
// //       role="button"
// //       onClick={(e) => {
// //         decoratedOnClick(isCurrentEventKey);
// //       }}
// //     >
// //       {children}
// //     </Link>
// //   );
// // }

// // const VerticalNav = () => {
// //   const [activeMenu, setActiveMenu] = useState(false);
// //   let location = useLocation();
// //   const orgID = localStorage.getItem("orgID");
// //   const userId = localStorage.getItem("userId");
// //   const orgName = localStorage.getItem("orgName");
// //   const name = useOrgStore((state) => state.form.name);

// //   const history = useHistory();

// //   const handleLogOut = () => {
// //     // setTimeout(() => {
// //     ErrorToast("You have been logged out ! ! ! !");
// //     // }, 500);
// //     setTimeout(() => {
// //       localStorage.clear();
// //       history.push("/");
// //     }, 1000);
// //   };

// //   const sideNavItems = [
// //     {
// //       title: "Dashboard",
// //       classPath: `dashboard`,
// //       path: `dashboard`,
// //       icon: (
// //         <svg
// //           width="15"
// //           viewBox="0 0 24 24"
// //           fill="none"
// //           xmlns="http://www.w3.org/2000/svg"
// //         >
// //           <path
// //             opacity="0.4"
// //             d="M16.0756 2H19.4616C20.8639 2 22.0001 3.14585 22.0001 4.55996V7.97452C22.0001 9.38864 20.8639 10.5345 19.4616 10.5345H16.0756C14.6734 10.5345 13.5371 9.38864 13.5371 7.97452V4.55996C13.5371 3.14585 14.6734 2 16.0756 2Z"
// //             fill="currentColor"
// //           ></path>
// //           <path
// //             fillRule="evenodd"
// //             clipRule="evenodd"
// //             d="M4.53852 2H7.92449C9.32676 2 10.463 3.14585 10.463 4.55996V7.97452C10.463 9.38864 9.32676 10.5345 7.92449 10.5345H4.53852C3.13626 10.5345 2 9.38864 2 7.97452V4.55996C2 3.14585 3.13626 2 4.53852 2ZM4.53852 13.4655H7.92449C9.32676 13.4655 10.463 14.6114 10.463 16.0255V19.44C10.463 20.8532 9.32676 22 7.92449 22H4.53852C3.13626 22 2 20.8532 2 19.44V16.0255C2 14.6114 3.13626 13.4655 4.53852 13.4655ZM19.4615 13.4655H16.0755C14.6732 13.4655 13.537 14.6114 13.537 16.0255V19.44C13.537 20.8532 14.6732 22 16.0755 22H19.4615C20.8637 22 22 20.8532 22 19.44V16.0255C22 14.6114 20.8637 13.4655 19.4615 13.4655Z"
// //             fill="currentColor"
// //           ></path>
// //         </svg>
// //       ),
// //     },
// //     {
// //       title: "Invoices",
// //       classPath: `dashboard/invoice/`,
// //       path: `dashboard/invoice/invoice-list`,
// //       icon: <Description className="fs-4" />,
// //     },
// //     {
// //       title: "Firms",
// //       classPath: `dashboard/firm/`,
// //       path: `dashboard/firm/firm-list`,
// //       icon: <Store width="15" className="fs-4" />,
// //     },
// //     {
// //       title: "Clients",
// //       classPath: `dashboard/client/`,
// //       path: `dashboard/client/client-list`,
// //       icon: <PeopleAlt className="fs-4" />,
// //     },
// //     {
// //       title: "Leads",
// //       classPath: `dashboard/lead/`,
// //       path: `dashboard/lead/lead-list`,
// //       icon: <Leaderboard className="fs-4" />,
// //     },
// //     {
// //       title: "Tax",
// //       classPath: `dashboard/tax/`,
// //       path: `dashboard/tax/add-tax`,
// //       icon: <HiReceiptTax className="fs-4" />,
// //     },
// //     // {
// //     //   title: "Vendors",
// //     //   classPath: `dashboard/vendor/`,
// //     //   path: `dashboard/vendor/all-vendors`,
// //     //   icon: <MdSell className="fs-4" />
// //     // },
// //     // {
// //     //   title: "Purchase",
// //     //   classPath: `dashboard/purchase/`,
// //     //   path: `dashboard/purchase/all-purchase`,
// //     //   icon: <FaShoppingCart className="fs-4" />
// //     // },
// //     {
// //       title: "Users",
// //       classPath: `user`,
// //       path: `dashboard/user/all-users`,
// //       icon: <AccountCircle className="fs-4" />,
// //     },

// //     //  {
// //     //   title: "Create Firm",
// //     //   classPath: `dashboard/firm/`,
// //     //   path: `dashboard/firm/add-firm`,
// //     //   icon: <AccountCircle className="fs-4" />
// //     // },
// //     // {
// //     //   title: "User Profile",
// //     //   classPath: `user`,
// //     //   path: `dashboard/user/profile`,
// //     //   icon: <AccountCircle className="fs-4" />
// //     // },// added user profile
// //   ];

// //   const accordionItems = [
// //     {
// //       title: "Settings",
// //       eventKey: "settings",
// //       icon: <Settings className="fs-4" />,
// //       collapse: [
// //         // {
// //         //   title: 'Update Organization',
// //         //   path: `settings/organization/update-org/${orgID}`,
// //         //   icon: <CorporateFare className="fs-4" />

// //         // },
// //         {
// //           title: "Create Organization",
// //           path: `settings/organization/add-org/`,
// //           icon: <CorporateFare className="fs-4" />,
// //         },
// //         //        {
// //         // title: 'Organization Profile',
// //         // path: `settings/organization/organization-profile`,
// //         // icon: <CorporateFare className="fs-4" />,
// //         //        },
// //         {
// //           title: "Your Organizations",
// //           path: `settings/organizations/yourOrganisations`,
// //           icon: <CorporateFare className="fs-4" />,
// //         },
// //         {
// //           title: "Workspaces",
// //           classPath: `workspace`,
// //           path: `settings/workspace/workspace-list`,
// //           icon: <AccountCircle className="fs-4" />,
// //         },
// //         //      {
// //         //   title: 'Add User',
// //         //   path: `settings/organization/organization-profile/${name}/add-user`,
// //         //   icon: <AddIcon className="fs-4" />,
// //         // },

// //          {
// //            title: 'Roles & permissions',
// //            path: `settings/roles/roles`,
// //            icon: <CorporateFare className="fs-4" />
// //          },
// //            {
// //            title: 'View All roles',
// //            path: `settings/roles/view-roles`,
// //            icon: <CorporateFare className="fs-4" />
// //          }
// //       ]
// //     },
// //   ];
// //   const workspaceNavItems = [
// //   {
// //     title: "Create Workspace",
// //     path: "dashboard/settings/workspace/create-workspace",
// //     icon: <AddIcon />,
// //   },
// //   {
// //     title: "Your Projects",
// //     eventKey: "projects", // Needed for accordion
// //     icon: <ListIcon />,
// //     collapse: [
// //       {
// //         title: "Project Alpha",
// //         path: "dashboard/settings/workspace/projects/alpha",
// //         icon: <ListIcon />,
// //       },
// //       {
// //         title: "Project Beta",
// //         path: "dashboard/settings/workspace/projects/beta",
// //         icon: <ListIcon />,
// //       },
// //       {
// //         title: "Project Gamma",
// //         path: "dashboard/settings/workspace/projects/gamma",
// //         icon: <ListIcon />,
// //       },
// //     ],
// //   },
// // ];

// //   const [activeSidebarMode, setActiveSidebarMode] = useState(() => {
// //     return localStorage.getItem("sidebarMode") || "main";
// //   });

// //   const changeSidebarMode = (mode) => {
// //     console.log("Changing sidebar mode to:", mode);
// //     localStorage.setItem("sidebarMode", mode);
// //     setActiveSidebarMode(mode);
// //   };

// //   useEffect(() => {
// //     console.log("Sidebar Mode:", activeSidebarMode);
// //   }, [activeSidebarMode]);

// //   return (
// //     <>
// //       <div
// //         className="m-0 p-0 d-flex justify-content-between flex-column"
// //         style={{ height: "87vh", overflowY: "scroll", overflowX: "hidden" }}
// //       >
// //         <Accordion as="ul" className="w-100 navbar-nav iq-main-menu">
// //           {/* MAIN SIDEBAR */}
// //           {activeSidebarMode === "main" && (
// //             <>
// //               {sideNavItems.map((data, index) => (
// //                 <li className="rounded nav-item" key={index}>
// //                   <Link
// //                     className={`${
// //                       location.pathname === `/${orgName}/${data.classPath}`
// //                         ? "active"
// //                         : ""
// //                     } nav-link rounded`}
// //                     to={`/${orgName}/${data.path}`}
// //                     onClick={() => {
// //                       console.log(
// //                         "Clicked:",
// //                         data.title,
// //                         "ClassPath:",
// //                         data.classPath
// //                       );
// //                       if (data.classPath === "workspace") {
// //                         changeSidebarMode("workspace");
// //                       } else {
// //                         changeSidebarMode("main");
// //                       }
// //                     }}
// //                   >
// //                     <i className="icon">{data.icon}</i>
// //                     <span className="item-name">{data.title}</span>
// //                   </Link>
// //                 </li>
// //               ))}

// //               {accordionItems.map((data, index) => (
// //                 <Accordion.Item
// //                   as="li"
// //                   eventKey={data.eventKey}
// //                   bsPrefix="nav-item"
// //                   key={index}
// //                 >
// //                   <CustomToggle
// //                     eventKey={data.eventKey}
// //                     onClick={(activeKey) => {
// //                       console.log("Accordion clicked:", data.title);
// //                       setActiveMenu(activeKey);
// //                     }}
// //                   >
// //                     <i className="icon">{data.icon}</i>
// //                     <span className="item-name">{data.title}</span>
// //                     <i className="right-icon">
// //                       <svg
// //                         xmlns="http://www.w3.org/2000/svg"
// //                         width="18"
// //                         fill="none"
// //                         viewBox="0 0 24 24"
// //                         stroke="currentColor"
// //                       >
// //                         <path
// //                           strokeLinecap="round"
// //                           strokeLinejoin="round"
// //                           strokeWidth="2"
// //                           d="M9 5l7 7-7 7"
// //                         />
// //                       </svg>
// //                     </i>
// //                   </CustomToggle>
// //                   <Accordion.Collapse eventKey={data.eventKey}>
// //                     <ul className="sub-nav">
// //                       {data.collapse.map((item, i) => (
// //                         <li className="nav-item" key={i}>
// //                           <Link
// //                             className={`${
// //                               location.pathname ===
// //                               `/${orgName}/dashboard/${item.path}`
// //                                 ? "active"
// //                                 : ""
// //                             } nav-link rounded`}
// //                             to={`/${orgName}/dashboard/${item.path}`}
// //                             onClick={() => {
// //                               console.log(
// //                                 "Accordion Item Clicked:",
// //                                 item.title,
// //                                 item.classPath
// //                               );
// //                               if (item.classPath === "workspace") {
// //                                 setActiveSidebarMode("workspace");
// //                               } else {
// //                                 setActiveSidebarMode("main");
// //                               }
// //                             }}
// //                           >
// //                             <i className="icons">{item.icon}</i>
// //                             <span className="item-name"> {item.title} </span>
// //                           </Link>
// //                         </li>
// //                       ))}
// //                     </ul>
// //                   </Accordion.Collapse>
// //                 </Accordion.Item>
// //               ))}
// //             </>
// //           )}

// //           {/* WORKSPACE SIDEBAR */}
// //           {activeSidebarMode === "workspace" && (
// //             <>
// //               {workspaceNavItems.map((item, index) => (
// //                 <li className="rounded nav-item" key={index}>
// //                   <Link
// //                     className={`nav-link rounded ${
// //                       location.pathname === `/${orgName}/${item.path}`
// //                         ? "active"
// //                         : ""
// //                     }`}
// //                     to={`/${orgName}/${item.path}`}
// //                   >
// //                     <i className="icon">{item.icon}</i>
// //                     <span className="item-name">{item.title}</span>
// //                   </Link>
// //                 </li>
// //               ))}

// //               <li className="nav-item mt-3 px-3">
// //                 <button
// //                   className="btn btn-outline-secondary d-flex align-items-center"
// //                   onClick={() => {
// //                     console.log("Switching back to main menu");
// //                     setActiveSidebarMode("main");
// //                   }}
// //                   style={{
// //                     fontSize: "14px",
// //                     padding: "0.5rem 1rem",
// //                     whiteSpace: "nowrap",
// //                   }}
// //                 >
// //                   ←
// //                 </button>
// //               </li>
// //             </>
// //           )}
// //         </Accordion>
// //       </div>
// //     </>
// //   );
// // };

// // export default VerticalNav;
// import React, { useState, useContext, useEffect } from "react";
// import { Link, useLocation, useHistory, useParams } from "react-router-dom";

// import {
//   Accordion,
//   useAccordionButton,
//   AccordionContext,
// } from "react-bootstrap";
// import {
//   PeopleAlt,
//   Description,
//   Store,
//   Leaderboard,
//   AccountCircle,
//   Settings,
//   CorporateFare,
// } from "@mui/icons-material";
// import { HiReceiptTax } from "react-icons/hi";
// import ListIcon from "@mui/icons-material/List";
// import AddIcon from "@mui/icons-material/Add";
// import useOrgStore from "../../../../views/dashboard/app/store/orgStore/orgStore";
// import { ErrorToast } from "../../../../views/dashboard/components/toast";
// import {
//   MyProject,
//   getProjectById,
// } from "../../../../views/dashboard/app/Hook/projectHooks";
// import { useModule } from "./ModuleContext";

// function CustomToggle({ children, eventKey, onClick }) {
//   const { activeEventKey } = useContext(AccordionContext);
//   const decoratedOnClick = useAccordionButton(eventKey, (active) =>
//     onClick({ state: !active, eventKey })
//   );
//   const isCurrentEventKey = activeEventKey === eventKey;
//   const module = useModule();
//   return (
//     <Link
//       to="#"
//       aria-expanded={isCurrentEventKey ? "true" : "false"}
//       className="nav-link"
//       role="button"
//       onClick={(e) => decoratedOnClick(isCurrentEventKey)}
//     >
//       {children}
//     </Link>
//   );
// }

// // ...imports remain the same

// const VerticalNav = () => {
//   const [activeMenu, setActiveMenu] = useState(false);
//   const [activeSidebarMode, setActiveSidebarMode] = useState(() => {
//     return localStorage.getItem("sidebarMode") || "main";
//   });

//   const location = useLocation();
//   const history = useHistory();
//   const orgName = localStorage.getItem("orgName");
//   const { wsId } = useParams();
//   const { selectedModule } = useModule();
//   console.log("🔍 Current selected module from context:", selectedModule);

//   const changeSidebarMode = (mode) => {
//     localStorage.setItem("sidebarMode", mode);
//     setActiveSidebarMode(mode);
//   };

//   const handleLogOut = () => {
//     ErrorToast("You have been logged out!");
//     setTimeout(() => {
//       localStorage.clear();
//       history.push("/");
//     }, 1000);
//   };

//   const handleFetchProjects = async () => {
//     try {
//       const wsId = localStorage.getItem("wsId");
//       const response = await MyProject(wsId);
//       const projects = response?.data?.projects || [];

//       const mappedProjects = projects.map((proj) => ({
//         title: proj.name,
//         projectId: proj._id,
//         path: `dashboard/settings/workspace/${wsId}/projects/${proj._id}`,
//         boardsPath: `dashboard/settings/workspace/${wsId}/projects/${proj._id}/all-boards`,
//       }));

//       setWorkspaceNavItems((prev) =>
//         prev.map((item) => {
//           if (item.title === "Your Projects") {
//             return {
//               ...item,
//               collapse: mappedProjects.map((p) => ({
//                 title: p.title,
//                 path: p.path,
//                 projectId: p.projectId,
//               })),
//             };
//           }
//           // if (item.title === "Your Boards") {
//           //   return {
//           //     ...item,
//           //     collapse: mappedProjects.map((p) => ({
//           //       title: p.title,
//           //       path: p.boardsPath,
//           //       projectId: p.projectId,
//           //     })),
//           //   };
//           // }
//           return item;
//         })
//       );
//     } catch (error) {
//       console.error("Error fetching projects:", error);
//     }
//   };
//   const sideNavItems = [
//     {
//       title: "Dashboard",
//       classPath: `dashboard`,
//       path: `dashboard`,
//       icon: (
//         <svg
//           width="15"
//           viewBox="0 0 24 24"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             opacity="0.4"
//             d="M16.0756 2H19.4616C20.8639 2 22.0001 3.14585 22.0001 4.55996V7.97452C22.0001 9.38864 20.8639 10.5345 19.4616 10.5345H16.0756C14.6734 10.5345 13.5371 9.38864 13.5371 7.97452V4.55996C13.5371 3.14585 14.6734 2 16.0756 2Z"
//             fill="currentColor"
//           ></path>
//           <path
//             fillRule="evenodd"
//             clipRule="evenodd"
//             d="M4.53852 2H7.92449C9.32676 2 10.463 3.14585 10.463 4.55996V7.97452C10.463 9.38864 9.32676 10.5345 7.92449 10.5345H4.53852C3.13626 10.5345 2 9.38864 2 7.97452V4.55996C2 3.14585 3.13626 2 4.53852 2ZM4.53852 13.4655H7.92449C9.32676 13.4655 10.463 14.6114 10.463 16.0255V19.44C10.463 20.8532 9.32676 22 7.92449 22H4.53852C3.13626 22 2 20.8532 2 19.44V16.0255C2 14.6114 3.13626 13.4655 4.53852 13.4655ZM19.4615 13.4655H16.0755C14.6732 13.4655 13.537 14.6114 13.537 16.0255V19.44C13.537 20.8532 14.6732 22 16.0755 22H19.4615C20.8637 22 22 20.8532 22 19.44V16.0255C22 14.6114 20.8637 13.4655 19.4615 13.4655Z"
//             fill="currentColor"
//           ></path>
//         </svg>
//       ),
//       icon: (
//         <svg
//           width="15"
//           viewBox="0 0 24 24"
//           fill="none"
//           xmlns="http://www.w3.org/2000/svg"
//         >
//           <path
//             opacity="0.4"
//             d="M16.0756 2H19.4616C20.8639 2 22.0001 3.14585 22.0001 4.55996V7.97452C22.0001 9.38864 20.8639 10.5345 19.4616 10.5345H16.0756C14.6734 10.5345 13.5371 9.38864 13.5371 7.97452V4.55996C13.5371 3.14585 14.6734 2 16.0756 2Z"
//             fill="currentColor"
//           ></path>
//           <path
//             fillRule="evenodd"
//             clipRule="evenodd"
//             d="M4.53852 2H7.92449C9.32676 2 10.463 3.14585 10.463 4.55996V7.97452C10.463 9.38864 9.32676 10.5345 7.92449 10.5345H4.53852C3.13626 10.5345 2 9.38864 2 7.97452V4.55996C2 3.14585 3.13626 2 4.53852 2ZM4.53852 13.4655H7.92449C9.32676 13.4655 10.463 14.6114 10.463 16.0255V19.44C10.463 20.8532 9.32676 22 7.92449 22H4.53852C3.13626 22 2 20.8532 2 19.44V16.0255C2 14.6114 3.13626 13.4655 4.53852 13.4655ZM19.4615 13.4655H16.0755C14.6732 13.4655 13.537 14.6114 13.537 16.0255V19.44C13.537 20.8532 14.6732 22 16.0755 22H19.4615C20.8637 22 22 20.8532 22 19.44V16.0255C22 14.6114 20.8637 13.4655 19.4615 13.4655Z"
//             fill="currentColor"
//           ></path>
//         </svg>
//       ),
//       moduleGroup: "Dashboard",
//     },

//     // {
//     //   title: "Invoices",
//     //   classPath: `dashboard/invoice/`,
//     //   path: `dashboard/invoice/invoice-list`,
//     //   icon: <Description className="fs-4" />,
//     // },

//     {
//       title: "Firms",
//       classPath: `dashboard/firm/`,
//       path: `dashboard/firm/firm-list`,
//       icon: <Store className="fs-4" />,
//       moduleGroup: "Accounting",
//     },
//     {
//       title: "Clients",
//       classPath: `dashboard/client/`,
//       path: `dashboard/client/client-list`,
//       icon: <PeopleAlt className="fs-4" />,
//       moduleGroup: "Client Management",
//     },
//     {
//       title: "Leads",
//       classPath: `dashboard/lead/`,
//       path: `dashboard/lead/lead-list`,
//       icon: <Leaderboard className="fs-4" />,
//       moduleGroup: "Client Management",
//     },
//     {
//       title: "Tax",
//       classPath: `dashboard/tax/`,
//       path: `dashboard/tax/add-tax`,
//       icon: <HiReceiptTax className="fs-4" />,
//       moduleGroup: "Accounting",
//     },
//     {
//       title: "Users",
//       classPath: `user`,
//       path: `dashboard/user/all-users`,
//       icon: <AccountCircle className="fs-4" />,
//       moduleGroup: "Admin",
//     },

//     // {
//     //   title: "Create Workspace",
//     //   path: "dashboard/settings/workspace/create-workspace",
//     //   icon: <AddIcon />,
//     //   moduleGroup: "Project Management",
//     // },
//     // {
//     //   title: "Your Projects",
//     //   eventKey: "projects",
//     //   icon: <ListIcon />,

//     //   collapse: [],
//     //   moduleGroup: "Organization",
//     // },
//     // {
//     //   title: "Your Boards",
//     //   eventKey: "boards", // 🔑 Unique key
//     //   icon: <ListIcon />,
//     //   collapse: [],
//     //   moduleGroup: "Organization",
//     // },
//     // {
//     // title: "Settings",
//     // eventKey: "settings",
//     // icon: <Settings className="fs-4" />,
//     // moduleGroup: "Organization",
//     // collapse: [
//     //   // {
//     //   //   title: 'Update Organization',
//     //   //   path: `settings/organization/update-org/${orgID}`,
//     //   //   icon: <CorporateFare className="fs-4" />

//     //   // },
//     //   {
//     //     title: "Create Organization",
//     //     path: `settings/organization/add-org/`,
//     //     icon: <CorporateFare className="fs-4" />,
//     //       moduleGroup: "Organization",
//     //   },
//     //   //        {
//     //   // title: 'Organization Profile',
//     //   // path: `settings/organization/organization-profile`,
//     //   // icon: <CorporateFare className="fs-4" />,
//     //   //        },
//     //   {
//     //     title: "Your Organizations",
//     //     path: `settings/organizations/yourOrganisations`,
//     //     icon: <CorporateFare className="fs-4" />,
//     //       moduleGroup: "Organization",
//     //   },
//     //   {
//     //     title: "Workspaces",
//     //     classPath: `workspace`,
//     //     path: `settings/workspace/workspace-list`,
//     //     icon: <AccountCircle className="fs-4" />,
//     //      moduleGroup: "Organization",
//     //   },
//     //   //      {
//     //   //   title: 'Add User',
//     //   //   path: `settings/organization/organization-profile/${name}/add-user`,
//     //   //   icon: <AddIcon className="fs-4" />,
//     //   // },

//     //    {
//     //      title: 'Roles & permissions',
//     //      path: `settings/roles/roles`,
//     //      icon: <CorporateFare className="fs-4" />,
//     //       moduleGroup: "Admin",
//     //    },
//     //      {
//     //      title: 'View All roles',
//     //      path: `settings/roles/view-roles`,
//     //      icon: <CorporateFare className="fs-4" />,
//     //         moduleGroup: "Admin",
//     //    }]},

//     // Top-level Organization group
//     {
//       title: "Create Organization",
//       classPath: "settings/organization/add-org",
//       path: "settings/organization/add-org",
//       icon: <CorporateFare className="fs-4" />,
//       moduleGroup: "Organization",
//     },
//     {
//       title: "Your Organizations",
//       classPath: "settings/organizations/yourOrganisations",
//       path: "settings/organizations/yourOrganisations",
//       icon: <CorporateFare className="fs-4" />,
//       moduleGroup: "Organization",
//     },
//     //   {
//     //     title: "Workspaces",
//     //     classPath: "workspace", // unique path trigger
//     //     path: "settings/workspace/workspace-list",
//     //     icon: <AccountCircle className="fs-4" />,
//     //     moduleGroup: "Project Management",
//     //   },
//     //    {
//     //   title: "Your Projects",
//     //   eventKey: "projects",
//     //   icon: <ListIcon />,
//     //   collapse: [], // will be filled dynamically
//     //   moduleGroup: "Project Management",
//     // },
//     // {
//     //   title: "Your Boards",
//     //   eventKey: "boards",
//     //   icon: <ListIcon />,
//     //   collapse: [], // will be filled dynamically
//     //   moduleGroup: "Project Management",
//     // }
//   ];

//   const accordionItems = [
//     {
//       title: "Workspaces",
//       eventKey: "workspaces", // unique key
//       icon: <AccountCircle className="fs-4" />,
//       moduleGroup: "Project Management",
//       collapse: [
//         {
//           title: "Create Workspace",
//           path: "dashboard/settings/workspace/create-workspace",
//           icon: <AddIcon />,
//         },
//         {
//           title: "Your Projects",
//           eventKey: "projects",
//           path: "dashboard/settings/workspace/projects",
//           icon: <ListIcon />,
//         },

//         // {
//         //   title: "Roles & permissions",
//         //   path: `settings/roles/roles`,
//         //   icon: <CorporateFare className="fs-4" />,
//         // },
//         // {
//         //   title: "View All roles",
//         //   path: `settings/roles/view-roles`,
//         //   icon: <CorporateFare className="fs-4" />,
//         // },
//       ],
//     },
//   ];

//   const [workspaceNavItems, setWorkspaceNavItems] = useState([
//     {
//       title: "Create Workspace",
//       path: "dashboard/settings/workspace/create-workspace",
//       icon: <AddIcon />,
//     },
//     {
//       title: "Your Projects",
//       eventKey: "projects",
//       icon: <ListIcon />,
//       collapse: [],
//     },
//     // {
//     //   title: "Your Boards",
//     //   eventKey: "boards", // 🔑 Unique key
//     //   icon: <ListIcon />,
//     //   collapse: [],
//     // },
//   ]);

//   return (
//     <div
//       className="m-0 p-0 d-flex justify-content-between flex-column"
//       style={{ height: "87vh", overflowY: "scroll" }}
//     >
//       <Accordion as="ul" className="w-100 navbar-nav iq-main-menu">
//         {/* {activeSidebarMode === "main" && (
//           <>
//             {sideNavItems.map((data, index) => (
//               <li className="rounded nav-item" key={index}>
//                 <Link
//                   className={`${
//                     location.pathname === `/${orgName}/${data.classPath}`
//                       ? "active"
//                       : ""
//                   } nav-link rounded`}
//                   to={`/${orgName}/${data.path}`}
//                   onClick={() => {
//                     if (data.classPath === "workspace") {
//                       changeSidebarMode("workspace");
//                     } else {
//                       changeSidebarMode("main");
//                     }
//                   }}
//                 >
//                   <i className="icon">{data.icon}</i>
//                   <span className="item-name">{data.title}</span>
//                 </Link>
//               </li>
//             ))}
//             {accordionItems.map((data, index) => (
//               <Accordion.Item
//                 as="li"
//                 eventKey={data.eventKey}
//                 bsPrefix="nav-item"
//                 key={index}
//               >
//                 <CustomToggle
//                   eventKey={data.eventKey}
//                   onClick={(activeKey) => setActiveMenu(activeKey)}
//                 >
//                   <i className="icon">{data.icon}</i>
//                   <span className="item-name">{data.title}</span>
//                 </CustomToggle>
//                 <Accordion.Collapse eventKey={data.eventKey}>
//                   <ul className="sub-nav">
//                     {data.collapse.map((item, i) => (
//                       <li className="nav-item" key={i}>
//                         <Link
//                           className={`${
//                             location.pathname ===
//                             `/${orgName}/dashboard/${item.path}`
//                               ? "active"
//                               : ""
//                           } nav-link rounded`}
//                           to={`/${orgName}/dashboard/${item.path}`}
//                           onClick={() => {
//                             if (item.classPath === "workspace") {
//                               changeSidebarMode("workspace");
//                             } else {
//                               changeSidebarMode("main");
//                             }
//                           }}
//                         >
//                           <i className="icons">{item.icon}</i>
//                           <span className="item-name">{item.title}</span>
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </Accordion.Collapse>
//               </Accordion.Item>
//             ))}
//           </>
//         )}
//         {activeSidebarMode === "workspace" && (
//           <>
//             {workspaceNavItems.map((item, index) => {
//               if (item.collapse) {
//                 return (
//                   <Accordion.Item
//                     as="li"
//                     eventKey={item.eventKey}
//                     bsPrefix="nav-item"
//                     key={index}
//                   >
//                     <CustomToggle
//                       eventKey={item.eventKey}
//                       onClick={(activeKey) => {
//                         setActiveMenu(activeKey);
//                         handleFetchProjects(); // Fetch both Projects & Boards
//                       }}
//                     >
//                       <i className="icon">{item.icon}</i>
//                       <span className="item-name">{item.title}</span>
//                     </CustomToggle>
//                     <Accordion.Collapse eventKey={item.eventKey}>
//                       <ul className="sub-nav">
//                         {item.collapse.map((subItem, subIndex) => (
//                           <li className="nav-item" key={subIndex}>
//                             <Link
//                               className={`nav-link rounded ${
//                                 location.pathname ===
//                                 `/${orgName}/${subItem.path}`
//                                   ? "active"
//                                   : ""
//                               }`}
//                               to={`/${orgName}/${subItem.path}`}
//                               onClick={async () => {
//                                 localStorage.setItem(
//                                   "activeProjectId",
//                                   subItem.projectId
//                                 );
//                                 try {
//                                   const wsId = localStorage.getItem("wsId");
//                                   const projectResponse = await getProjectById(
//                                     wsId,
//                                     subItem.projectId
//                                   );
//                                   console.log(
//                                     "Selected Project:",
//                                     projectResponse.data
//                                   );
//                                 } catch (error) {
//                                   console.error(
//                                     "Error loading project:",
//                                     error
//                                   );
//                                 }
//                               }}
//                             >
//                               <i className="icons">{subItem.icon}</i>
//                               <span className="item-name">{subItem.title}</span>
//                             </Link>
//                           </li>
//                         ))}
//                       </ul>
//                     </Accordion.Collapse>
//                   </Accordion.Item>
//                 );
//               }
//               return (
//                 <li className="rounded nav-item" key={index}>
//                   <Link
//                     className={`nav-link rounded ${
//                       location.pathname === `/${orgName}/${item.path}`
//                         ? "active"
//                         : ""
//                     }`}
//                     to={`/${orgName}/${item.path}`}
//                   >
//                     <i className="icon">{item.icon}</i>
//                     <span className="item-name">{item.title}</span>
//                   </Link>
//                 </li>
//               );
//             })}

//             <li className="nav-item mt-3 px-3">
//               <button
//                 className="btn btn-outline-secondary d-flex align-items-center"
//                 onClick={() => setActiveSidebarMode("main")}
//                 style={{
//                   fontSize: "14px",
//                   padding: "0.5rem 1rem",
//                   whiteSpace: "nowrap",
//                 }}
//               >
//                 ← Back
//               </button>
//             </li>
//           </>
//         )} */}
//         {activeSidebarMode === "main" && (
//           <>
//             {/* Always show Dashboard */}
//             {sideNavItems
//               .filter((item) => item.moduleGroup === "Dashboard")
//               .map((data, index) => (
//                 <li className="rounded nav-item" key={`dashboard-${index}`}>
//                   <Link
//                     className={`${
//                       location.pathname === `/${orgName}/${data.classPath}`
//                         ? "active"
//                         : ""
//                     } nav-link rounded`}
//                     to={`/${orgName}/${data.path}`}
//                     onClick={() => {
//                       if (data.classPath === "workspace") {
//                         changeSidebarMode("workspace");
//                         handleFetchProjects(); // pre-load
//                       } else {
//                         changeSidebarMode("main");
//                       }
//                     }}
//                   >
//                     <i className="icon">{data.icon}</i>
//                     <span className="item-name">{data.title}</span>
//                   </Link>
//                 </li>
//               ))}

//             {/* Show items based on selectedModule */}
//             {sideNavItems
//               .filter(
//                 (item) =>
//                   item.moduleGroup &&
//                   item.moduleGroup !== "Dashboard" &&
//                   item.moduleGroup === selectedModule
//               )
//               .map((data, index) => (
//                 <li className="rounded nav-item" key={`module-${index}`}>
//                   <Link
//                     className={`${
//                       location.pathname === `/${orgName}/${data.classPath}`
//                         ? "active"
//                         : ""
//                     } nav-link rounded`}
//                     to={`/${orgName}/${data.path}`}
//                     onClick={() => changeSidebarMode("main")}
//                   >
//                     <i className="icon">{data.icon}</i>
//                     <span className="item-name">{data.title}</span>
//                   </Link>
//                 </li>
//               ))}

//             {/* Settings accordion stays untouched */}
//          {accordionItems
//   .filter((item) =>
//     selectedModule === "All" ||
//     item.moduleGroup === selectedModule ||
//     item.title === "Dashboard"
//   )
//   .map((data, index) => (

//               <Accordion.Item
//                 as="li"
//                 eventKey={data.eventKey}
//                 bsPrefix="nav-item"
//                 key={`accordion-${index}`}
//               >
//                 <CustomToggle
//                   eventKey={data.eventKey}
//                   onClick={(activeKey) => setActiveMenu(activeKey)}
//                 >
//                   <i className="icon">{data.icon}</i>
//                   <span className="item-name">{data.title}</span>
//                 </CustomToggle>
//                 <Accordion.Collapse eventKey={data.eventKey}>
//                   <ul className="sub-nav">
//                     {data.collapse.map((item, i) => (
//                       <li className="nav-item" key={`sub-${i}`}>
//                         <Link
//                           className={`${
//                             location.pathname === `/${orgName}/${item.path}`
//                               ? "active"
//                               : ""
//                           } nav-link rounded`}
//                           to={`/${orgName}/${item.path}`}
//                           onClick={() => {
//                             if (
//                               item.eventKey === "projects" ||
//                               item.eventKey === "boards"
//                             ) {
//                               handleFetchProjects();
//                             }
//                           }}
//                         >
//                           <i className="icons">{item.icon}</i>
//                           <span className="item-name">{item.title}</span>
//                         </Link>
//                       </li>
//                     ))}
//                   </ul>
//                 </Accordion.Collapse>
//               </Accordion.Item>
//             ))}
//           </>
//         )}
//       </Accordion>
//     </div>
//   );
// };

// export default VerticalNav;
import React, { useState, useContext, useEffect } from "react";
import { Link, useLocation, useHistory, useParams } from "react-router-dom";
import {
  Accordion,
  useAccordionButton,
  AccordionContext,
} from "react-bootstrap";
import {
  PeopleAlt,
  Description,
  Store,
  Leaderboard,
  AccountCircle,
  Settings,
  CorporateFare,
  Add,
  Dashboard,
  Monitor,
  PieChartOutline
} from "@mui/icons-material";
import { HiReceiptTax } from "react-icons/hi";
import ListIcon from "@mui/icons-material/List";
import AddIcon from "@mui/icons-material/Add";
import useOrgStore from "../../../../views/dashboard/app/store/orgStore/orgStore";
import { ErrorToast } from "../../../../views/dashboard/components/toast";
import {
  MyProject,
  getProjectById,
} from "../../../../views/dashboard/app/Hook/projectHooks";
import { useModule } from "./ModuleContext";
// import { useModule } from "./ModuleContext";

function CustomToggle({ children, eventKey, onClick }) {
  const { activeEventKey } = useContext(AccordionContext);
  const decoratedOnClick = useAccordionButton(eventKey, (active) =>
    onClick({ state: !active, eventKey })
  );
  const isCurrentEventKey = activeEventKey === eventKey;
  const module = useModule();

  console.log("🧩 CustomToggle render:", { eventKey, isCurrentEventKey });

  return (
    <Link
      to="#"
      aria-expanded={isCurrentEventKey ? "true" : "false"}
      className="nav-link"
      role="button"
      onClick={(e) => decoratedOnClick(isCurrentEventKey)}
    >
      {children}
    </Link>
  );
}

const VerticalNav = () => {
  const [activeMenu, setActiveMenu] = useState(false);
  // const [activeSidebarMode, setActiveSidebarMode] = useState(() => {
  //   // const mode = localStorage.getItem("sidebarMode") || "main";
  //   // console.log("📦 Initial Sidebar Mode:", mode);
  //   // return mode;
  // });
  const [activeSidebarMode, setActiveSidebarMode] = useState("main");

  const location = useLocation();
  const history = useHistory();
  const orgName = localStorage.getItem("orgName");
  const { wsId } = useParams();
  const { selectedModule = "All" } = useModule();

  console.log("📍 Location:", location.pathname);
  console.log("🏢 Org Name:", orgName);
  console.log("🔧 Selected Module:", selectedModule);
  console.log("📦 Sidebar Mode:", activeSidebarMode);
  localStorage.setItem("selectedModule",selectedModule)

  const changeSidebarMode = (mode) => {
    console.log("🔁 Changing Sidebar Mode to:", mode);
    localStorage.setItem("sidebarMode", mode);
    setActiveSidebarMode(mode);
  };

  const handleLogOut = () => {
    ErrorToast("You have been logged out!");
    setTimeout(() => {
      localStorage.clear();
      history.push("/");
    }, 1000);
  };
  const sideNavItems = [
    {
      title: "Dashboard",
      classPath: `dashboard`,
      path: `dashboard`,
      icon: (
        <svg
          width="15"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            opacity="0.4"
            d="M16.0756 2H19.4616C20.8639 2 22.0001 3.14585 22.0001 4.55996V7.97452C22.0001 9.38864 20.8639 10.5345 19.4616 10.5345H16.0756C14.6734 10.5345 13.5371 9.38864 13.5371 7.97452V4.55996C13.5371 3.14585 14.6734 2 16.0756 2Z"
            fill="currentColor"
          ></path>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M4.53852 2H7.92449C9.32676 2 10.463 3.14585 10.463 4.55996V7.97452C10.463 9.38864 9.32676 10.5345 7.92449 10.5345H4.53852C3.13626 10.5345 2 9.38864 2 7.97452V4.55996C2 3.14585 3.13626 2 4.53852 2ZM4.53852 13.4655H7.92449C9.32676 13.4655 10.463 14.6114 10.463 16.0255V19.44C10.463 20.8532 9.32676 22 7.92449 22H4.53852C3.13626 22 2 20.8532 2 19.44V16.0255C2 14.6114 3.13626 13.4655 4.53852 13.4655ZM19.4615 13.4655H16.0755C14.6732 13.4655 13.537 14.6114 13.537 16.0255V19.44C13.537 20.8532 14.6732 22 16.0755 22H19.4615C20.8637 22 22 20.8532 22 19.44V16.0255C22 14.6114 20.8637 13.4655 19.4615 13.4655Z"
            fill="currentColor"
          ></path>
        </svg>
      ),
      icon:    <PieChartOutline className="fs-4" />,
      moduleGroup: "Dashboard",
      moduleGroup: "Dashboard",
    },


    {
      title: "Invoices",
      classPath: `dashboard/invoice/`,
      path: `dashboard/invoice/invoice-list`,
      icon: <Description className="fs-4" />,
       moduleGroup: "Accounting",
        moduleGroup: "Accounting",
    },


    {
      title: "Firms",
      classPath: `dashboard/firm/`,
      path: `dashboard/firm/firm-list`,
      icon: <Store className="fs-4" />,
      moduleGroup: "Accounting",
      moduleGroup: "Accounting",
    },
      // {
      //      title: 'Roles & permissions',
      //      classPath: "dashboard/settings/roles",
      //      path: `dashboard/settings/roles/roles`,
      //      icon: <CorporateFare className="fs-4" />,
      //        moduleGroup: "Accounting",
      //    },
      //      {
      //      title: 'View All roles',
      //       classPath: "dashboard/settings/roles",
      //      path: `dashboard/settings/roles/view-roles`,
      //      icon: <CorporateFare className="fs-4" />,
      //        moduleGroup: "Accounting",
      //    },
    {
      title: "Clients",
      classPath: `dashboard/client/`,
      path: `dashboard/client/client-list`,
      icon: <PeopleAlt className="fs-4" />,
      moduleGroup: "Client Management",
      moduleGroup: "Client Management",
    },
    // {
    //   title: "Leads",
    //   classPath: `dashboard/lead/`,
    //   path: `dashboard/lead/lead-list`,
    //   icon: <Leaderboard className="fs-4" />,
    //   moduleGroup: "Client Management",
    //   moduleGroup: "Client Management",
    // },
    {
      title: "Tax",
      classPath: `dashboard/tax/`,
      path: `dashboard/tax/add-tax`,
      icon: <HiReceiptTax className="fs-4" />,
      moduleGroup: "Accounting",
      moduleGroup: "Accounting",
    },
    {
      title: "Users",
      classPath: `user`,
      path: `dashboard/user/all-users`,
      icon: <AccountCircle className="fs-4" />,
      moduleGroup: "Admin",
    },

    // {
    //   title: "Create Workspace",
    //   path: "dashboard/settings/workspace/create-workspace",
    //   icon: <AddIcon />,
    //   moduleGroup: "Project Management",
    // },
    // {
    //   title: "Your Projects",
    //   eventKey: "projects",
    //   icon: <ListIcon />,

    //   collapse: [],
    //   moduleGroup: "Organization",
    // },
    // {
    //   title: "Your Boards",
    //   eventKey: "boards", // 🔑 Unique key
    //   icon: <ListIcon />,
    //   collapse: [],
    //   moduleGroup: "Organization",
    // },
    // {
    // title: "Settings",
    // eventKey: "settings",
    // icon: <Settings className="fs-4" />,
    // moduleGroup: "Organization",
    // collapse: [
    //   // {
    //   //   title: 'Update Organization',
    //   //   path: `settings/organization/update-org/${orgID}`,
    //   //   icon: <CorporateFare className="fs-4" />

    //   // },
    //   {
    //     title: "Create Organization",
    //     path: `settings/organization/add-org/`,
    //     icon: <CorporateFare className="fs-4" />,
    //       moduleGroup: "Organization",
    //   },
    //   //        {
    //   // title: 'Organization Profile',
    //   // path: `settings/organization/organization-profile`,
    //   // icon: <CorporateFare className="fs-4" />,
    //   //        },
    //   {
    //     title: "Your Organizations",
    //     path: `settings/organizations/yourOrganisations`,
    //     icon: <CorporateFare className="fs-4" />,
    //       moduleGroup: "Organization",
    //   },
    //   {
    //     title: "Workspaces",
    //     classPath: `workspace`,
    //     path: `settings/workspace/workspace-list`,
    //     icon: <AccountCircle className="fs-4" />,
    //      moduleGroup: "Organization",
    //   },
    //   //      {
    //   //   title: 'Add User',
    //   //   path: `settings/organization/organization-profile/${name}/add-user`,
    //   //   icon: <AddIcon className="fs-4" />,
    //   // },

    

    // Top-level Organization group
    {
      title: "Create Organization",
      classPath: "dashboard/settings/organization/add-org/",
      path: "dashboard/settings/organization/add-org/",
      icon: <Add className="fs-4" />,
      moduleGroup: "Organization",
    },
    {
      title: "Your Organizations",
      classPath: "dashboard/settings/organizations/yourOrganisations",
      path: "dashboard/settings/organizations/yourOrganisations",
      icon: <CorporateFare className="fs-4" />,
      moduleGroup: "Organization",
    },
    //   {
    //     title: "Workspaces",
    //     classPath: "workspace", // unique path trigger
    //     path: "settings/workspace/workspace-list",
    //     icon: <AccountCircle className="fs-4" />,
    //     moduleGroup: "Project Management",
    //   },
    //    {
    //   title: "Your Projects",
    //   eventKey: "projects",
    //   icon: <ListIcon />,
    //   collapse: [], // will be filled dynamically
    //   moduleGroup: "Project Management",
    // },
    // {
    //   title: "Your Boards",
    //   eventKey: "boards",
    //   icon: <ListIcon />,
    //   collapse: [], // will be filled dynamically
    //   moduleGroup: "Project Management",
    // }
  ];

  const accordionItems = [
    {
      title: "Workspaces",
      eventKey: "workspaces", // unique key
      icon: <AccountCircle className="fs-4" />,
      moduleGroup: "Project Management",
      collapse: [
        {
          title: "Create Workspace",
          path: "dashboard/settings/workspace/create-workspace",
          icon: <AddIcon />,
        },
        {
          title: "Your Projects",
          eventKey: "projects",
          path: "dashboard/settings/workspace/projects",
          icon: <ListIcon />,
        },


        // {
        //   title: "Roles & permissions",
        //   path: `settings/roles/roles`,
        //   icon: <CorporateFare className="fs-4" />,
        // },
        // {
        //   title: "View All roles",
        //   path: `settings/roles/view-roles`,
        //   icon: <CorporateFare className="fs-4" />,
        // },
      ],
    },
  ];
  const [workspaceNavItems, setWorkspaceNavItems] = useState(accordionItems);

  //   const handleFetchProjects = async () => {
  //     try {
  //       const wsId = localStorage.getItem("wsId");
  //       console.log("📥 Fetching projects for wsId:", wsId);
  //       const response = await MyProject(wsId);
  //       const projects = response?.data?.projects || [];

  //       console.log("📦 Projects Fetched:", projects);

  //       // const mappedProjects = projects.map((proj) => ({
  //       //   title: proj.name,
  //       //   projectId: proj._id,
  //       //   path: `dashboard/settings/workspace/${wsId}/projects/${proj._id}`,
  //       //   boardsPath: `dashboard/settings/workspace/${wsId}/projects/${proj._id}/all-boards`,
  //       // }));
  //       const mappedProjects = projects.map((proj) => ({
  //   title: proj.name,
  //   projectId: proj._id,
  //   path: `dashboard/settings/workspace/${wsId}/projects/${proj._id}`,
  //   boardsPath: `dashboard/settings/workspace/${wsId}/projects/${proj._id}/all-boards`,
  // }));

  //       console.log(mappedProjects)

  //       setWorkspaceNavItems((prev) =>
  //         prev.map((item) => {
  //           if (item.title === "Your Projects") {
  //             console.log("🔁 Updating Your Projects");
  //             return {
  //               ...item,
  //               collapse: mappedProjects.map((p) => ({
  //                 title: p.title,
  //                 path: p.path,
  //                 projectId: p.projectId,
  //               })),
  //             };
  //           }
  //           return item;
  //         })
  //       );
  //     } catch (error) {
  //       console.error("❌ Error fetching projects:", error);
  //     }
  //   };

  // const [workspaceNavItems, setWorkspaceNavItems] = useState([
  //   {
  //     title: "Create Workspace",
  //     path: "dashboard/settings/workspace/create-workspace",
  //     icon: <AddIcon />,
  //   },
  //   {
  //     title: "Your Projects",
  //     eventKey: "projects",
  //     icon: <ListIcon />,
  //     collapse: [],
  //   },
  // ]);
  const handleFetchProjects = async () => {
    try {
      const wsId = localStorage.getItem("wsId");
      console.log("📥 Fetching projects for wsId:", wsId);
      const response = await MyProject(wsId);
      const projects = response?.data?.projects || [];

      console.log("📦 Projects Fetched:", projects);

      const mappedProjects = projects.map((proj) => ({
        title: proj.name,
        projectId: proj._id,
        path: `dashboard/settings/workspace/${wsId}/projects/${proj._id}`,
        icon: <ListIcon className="fs-6" />,
      }));

      console.log("🗂️ Mapped Projects:", mappedProjects);

      setWorkspaceNavItems((prev) =>
        prev.map((item) => {
          if (item.title === "Workspaces") {
            return {
              ...item,
              collapse: item.collapse.map((subItem) => {
                if (subItem.title === "Your Projects") {
                  console.log("🔁 Replacing 'Your Projects' with fetched list");
                  return {
                    ...subItem,
                    collapse: mappedProjects, // nested collapse
                    isDynamic: true, // optional flag
                  };
                }
                return subItem;
              }),
            };
          }
          return item;
        })
      );
    } catch (error) {
      console.error("❌ Error fetching projects:", error);
    }
  };

  return (
    <div
      className="m-0 p-0 d-flex justify-content-between flex-column"
      style={{ height: "87vh", overflowY: "scroll" }}
    >
      {/* <Accordion as="ul" className="w-100 navbar-nav iq-main-menu">
        {/* {activeSidebarMode === "main" && (
          <>
            {console.log("🧭 Rendering Main Sidebar")}

            {sideNavItems
              .filter((item) => item.moduleGroup === "Dashboard")
              .map((data, index) => {
                console.log("📌 Dashboard item rendered:", data.title);
                return (
                  <li className="rounded nav-item" key={`dashboard-${index}`}>
                    <Link
                      className={`${
                        location.pathname === `/${orgName}/${data.classPath}`
                          ? "active"
                          : ""
                      } nav-link rounded`}
                      to={`/${orgName}/${data.path}`}
                      onClick={() => {
                        if (data.classPath === "workspace") {
                          changeSidebarMode("workspace");
                          handleFetchProjects();
                        } else {
                          changeSidebarMode("main");
                        }
                      }}
                    >
                      <i className="icon">{data.icon}</i>
                      <span className="item-name">{data.title}</span>
                    </Link>
                  </li>
                );
              })}

            {sideNavItems
              .filter(
                (item) =>
                  item.moduleGroup &&
                  item.moduleGroup !== "Dashboard" &&
                  (item.moduleGroup === selectedModule ||
                    selectedModule === "All")
              )
              .map((data, index) => {
                console.log("📌 Module item rendered:", data.title);
                return (
                  <li className="rounded nav-item" key={`module-${index}`}>
                    <Link
                      className={`${
                        location.pathname === `/${orgName}/${data.classPath}`
                          ? "active"
                          : ""
                      } nav-link rounded`}
                      to={`/${orgName}/${data.path}`}
                      onClick={() => changeSidebarMode("main")}
                    >
                      <i className="icon">{data.icon}</i>
                      <span className="item-name">{data.title}</span>
                    </Link>
                  </li>
                );
              })}

            {workspaceNavItems
              .filter(
                (item) =>
                  selectedModule === "All" ||
                  item.moduleGroup === selectedModule
              )
              .map((data, index) => {
                console.log("📂 Accordion group rendered:", data.title);
                return (
                  <Accordion.Item
                    as="li"
                    eventKey={data.eventKey}
                    bsPrefix="nav-item"
                    key={`accordion-${index}`}
                  >
                    <CustomToggle
                      eventKey={data.eventKey}
                      onClick={(activeKey) => setActiveMenu(activeKey)}
                    >
                      <i className="icon">{data.icon}</i>
                      <span className="item-name">{data.title}</span>
                    </CustomToggle>
                    <Accordion.Collapse eventKey={data.eventKey}>
                      {/* <ul className="sub-nav">
                        {data.collapse.map((item, i) => {
                          console.log("📁 Sub-Nav Item:", item.title);
                          return (
                            <li className="nav-item" key={`sub-${i}`}>
                              <Link
                                className={`${
                                  location.pathname ===
                                  `/${orgName}/${item.path}`
                                    ? "active"
                                    : ""
                                } nav-link rounded`}
                                to={`/${orgName}/${item.path}`}
                                onClick={() => {
                                  if (
                                    item.eventKey === "projects" ||
                                    item.eventKey === "boards"
                                  ) {
                                    handleFetchProjects();
                                  }
                                }}
                              >
                                <i className="icons">{item.icon}</i>
                                <span className="item-name">
                                  {item.title}
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                      </ul> */}
                      {/* <ul className="sub-nav">
                        {data.collapse.map((item, i) => {
                          if (item.collapse) {
                            // This is a group with sub-items (like Your Projects → list of projects)
                            return (
                              <li className="nav-item" key={`sub-${i}`}>
                                <span className="nav-link rounded">
                                  {item.title}
                                </span>
                                <ul className="sub-nav ps-3">
                                  {item.collapse.map((subItem, j) => (
                                    <li
                                      className="nav-item"
                                      key={`sub-sub-${j}`}
                                    >
                                      <Link
                                        className={`${
                                          location.pathname ===
                                          `/${orgName}/${subItem.path}`
                                            ? "active"
                                            : ""
                                        } nav-link rounded`}
                                        to={`/${orgName}/${subItem.path}`}
                                      >
                                        <i className="icons">{subItem.icon}</i>
                                        <span className="item-name">
                                          {subItem.title}
                                        </span>
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </li>
                            );
                          } else {
                            // Regular item
                            return (
                              <li className="nav-item" key={`sub-${i}`}>
                                <Link
                                  className={`${
                                    location.pathname ===
                                    `/${orgName}/${item.path}`
                                      ? "active"
                                      : ""
                                  } nav-link rounded`}
                                  to={`/${orgName}/${item.path}`}
                                  onClick={() => {
                                    if (
                                      item.eventKey === "projects" ||
                                      item.eventKey === "boards"
                                    ) {
                                      handleFetchProjects();
                                    }
                                  }}
                                >
                                  <i className="icons">{item.icon}</i>
                                  <span className="item-name">
                                    {item.title}
                                  </span>
                                </Link>
                              </li>
                            );
                          }
                        })}
                      </ul> */}
                    {/* </Accordion.Collapse>
                  </Accordion.Item> */}
                {/* );
              })}
          </>
        )} */}

     
      {/* </Accordion> */} 
      <Accordion as="ul" className="w-100 navbar-nav iq-main-menu">
  {activeSidebarMode === "main" && (
    <>
      {/* Dashboard items */}
      {sideNavItems
        .filter((item) => item.moduleGroup === "Dashboard")
        .map((data, index) => (
          <li className="rounded nav-item" key={`dashboard-${index}`}>
            <Link
              className={`${
                location.pathname === `/${orgName}/${data.classPath}` ? "active" : ""
              } nav-link rounded`}
              to={`/${orgName}/${data.path}`}
              onClick={() => {
                if (data.classPath === "workspace") {
                  changeSidebarMode("workspace");
                  handleFetchProjects();
                } else {
                  changeSidebarMode("main");
                }
              }}
            >
              <i className="icon">{data.icon}</i>
              <span className="item-name">{data.title}</span>
            </Link>
          </li>
        ))}

      {/* Module items */}
      {sideNavItems
        .filter(
          (item) =>
            item.moduleGroup &&
            item.moduleGroup !== "Dashboard" &&
            (item.moduleGroup === selectedModule || selectedModule === "All")
        )
        .map((data, index) => (
          <li className="rounded nav-item" key={`module-${index}`}>
            <Link
              className={`${
                location.pathname === `/${orgName}/${data.classPath}` ? "active" : ""
              } nav-link rounded`}
              to={`/${orgName}/${data.path}`}
              onClick={() => changeSidebarMode("main")}
            >
              <i className="icon">{data.icon}</i>
              <span className="item-name">{data.title}</span>
            </Link>
          </li>
        ))}

      {/* Workspace Accordion Items */}
      {workspaceNavItems
        .filter(
          (item) =>
            selectedModule === "All" || item.moduleGroup === selectedModule
        )
        .map((data, index) => (
          <Accordion.Item
            as="li"
            eventKey={data.eventKey}
            bsPrefix="nav-item"
            key={`accordion-${index}`}
          >
            <CustomToggle
              eventKey={data.eventKey}
              onClick={(activeKey) => setActiveMenu(activeKey)}
            >
              <i className="icon">{data.icon}</i>
              <span className="item-name">{data.title}</span>
            </CustomToggle>

            <Accordion.Collapse eventKey={data.eventKey}>
              <ul className="sub-nav">
                {data.collapse.map((item, i) => {
                  if (item.collapse) {
                    // Nested Sub Items (e.g., Your Projects → list of projects)
                    return (
                      <li className="nav-item" key={`sub-${i}`}>
                        <span className="nav-link rounded">{item.title}</span>
                        <ul className="sub-nav ps-3">
                          {item.collapse.map((subItem, j) => (
                            <li className="nav-item" key={`sub-sub-${j}`}>
                              <Link
                                className={`${
                                  location.pathname ===
                                  `/${orgName}/${subItem.path}`
                                    ? "active"
                                    : ""
                                } nav-link rounded`}
                                to={`/${orgName}/${subItem.path}`}
                              >
                                <i className="icons">{subItem.icon}</i>
                                <span className="item-name">
                                  {subItem.title}
                                </span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </li>
                    );
                  } else {
                    // Regular Sub Item
                    return (
                      <li className="nav-item" key={`sub-${i}`}>
                        <Link
                          className={`${
                            location.pathname === `/${orgName}/${item.path}`
                              ? "active"
                              : ""
                          } nav-link rounded`}
                          to={`/${orgName}/${item.path}`}
                          onClick={() => {
                            if (
                              item.eventKey === "projects" ||
                              item.eventKey === "boards"
                            ) {
                              handleFetchProjects();
                            }
                          }}
                        >
                          <i className="icons">{item.icon}</i>
                          <span className="item-name">{item.title}</span>
                        </Link>
                      </li>
                    );
                  }
                })}
              </ul>
            </Accordion.Collapse>
          </Accordion.Item>
        ))}
    </>
  )}
</Accordion>

    </div>
  );
};

export default VerticalNav;
