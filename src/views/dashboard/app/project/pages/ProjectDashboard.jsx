// import React, { useState } from "react";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";
// import TaskModal from "./components/CreateTaskForm";

// const ProjectDashboard = () => {
//   const [activeTab, setActiveTab] = useState("summary");
//   const [filterOpen, setFilterOpen] = useState(false);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const priorityData = [
//     { name: "Highest", value: 0, color: "#dc3545" },
//     { name: "High", value: 0, color: "#fd7e14" },
//     { name: "Medium", value: 0, color: "#ffc107" },
//     { name: "Low", value: 0, color: "#20c997" },
//     { name: "Lowest", value: 0, color: "#6f42c1" },
//   ];

//   const statusData = [
//     { name: "To Do", value: 0, color: "#007bff" },
//     { name: "In Progress", value: 0, color: "#e91e63" },
//     { name: "Done", value: 0, color: "#28a745" },
//   ];

//   const statusCards = [
//     {
//       icon: "✓",
//       count: 0,
//       label: "completed",
//       sublabel: "in the last 7 days",
//       bgColor: "bg-success",
//     },
//     {
//       icon: "✎",
//       count: 0,
//       label: "updated",
//       sublabel: "in the last 7 days",
//       bgColor: "bg-info",
//     },
//     {
//       icon: "+",
//       count: 0,
//       label: "created",
//       sublabel: "in the last 7 days",
//       bgColor: "bg-primary",
//     },
//     {
//       icon: "📅",
//       count: 0,
//       label: "due soon",
//       sublabel: "in the next 7 days",
//       bgColor: "bg-warning",
//     },
//   ];

//   const navigationTabs = [
//     { id: "summary", label: "Summary", icon: "📊" },
//     { id: "list", label: "List", icon: "📋" },
//     { id: "board", label: "Board", icon: "🏗️" },
//     { id: "code", label: "Code", icon: "💻" },
//     { id: "forms", label: "Forms", icon: "📝" },
//     { id: "timeline", label: "Timeline", icon: "⏰" },
//     { id: "pages", label: "Pages", icon: "📄" },
//   ];

//   const kanbanColumns = [
//     { id: "todo", title: "TO DO", items: [] },
//     { id: "progress", title: "IN PROGRESS", items: [] },
//     { id: "done", title: "DONE", items: [] },
//     { id: "rth", title: "RTH", items: [] },
//   ];

//   const renderSummaryView = () => (
//     <div className="container-fluid py-4">
//       <div className="row mb-4">
//         {statusCards.map((card, index) => (
//           <div key={index} className="col-md-6 col-lg-3 mb-3">
//             <div className="card h-100 shadow-sm border-0">
//               <div className="card-body d-flex align-items-center gap-3">
//                 <div
//                   className={`rounded-circle ${card.bgColor} text-white d-flex align-items-center justify-content-center`}
//                   style={{ width: "44px", height: "44px", fontSize: "18px" }}
//                 >
//                   <span>{card.icon}</span>
//                 </div>
//                 <div>
//                   <h2 className="mb-0 fw-bold">{card.count}</h2>
//                   <p className="text-muted mb-0">{card.label}</p>
//                   <small className="text-muted">{card.sublabel}</small>
//                 </div>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="row">
//         <div className="col-md-8">
//           <div className="card shadow-sm border-0">
//             <div className="card-body">
//               <div className="d-flex justify-content-between align-items-center mb-3">
//                 <h6 className="mb-0 fw-bold">Status overview</h6>
//               </div>
//               <p className="text-muted small mb-4">
//                 The status overview for this project will display here after you{" "}
//                 <a href="#" className="text-decoration-none">
//                   create some work items
//                 </a>
//               </p>

//               <div className="text-center mb-4">
//                 <div
//                   className="display-1 text-muted fw-light mb-2"
//                   style={{ fontSize: "120px", lineHeight: "1" }}
//                 >
//                   0
//                 </div>
//                 <p className="text-muted mb-0">Total work items</p>
//               </div>

//               <div className="space-y-3">
//                 <div className="d-flex align-items-center gap-3 mb-3">
//                   <div
//                     className="d-flex align-items-center gap-2"
//                     style={{ minWidth: "100px" }}
//                   >
//                     <div
//                       className="bg-primary rounded"
//                       style={{ width: "12px", height: "12px" }}
//                     ></div>
//                     <span className="small">To Do:</span>
//                     <span className="fw-bold">0</span>
//                   </div>
//                   <div className="flex-grow-1">
//                     <div className="progress" style={{ height: "8px" }}>
//                       <div
//                         className="progress-bar bg-primary"
//                         style={{ width: "0%" }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="d-flex align-items-center gap-3 mb-3">
//                   <div
//                     className="d-flex align-items-center gap-2"
//                     style={{ minWidth: "100px" }}
//                   >
//                     <div
//                       className="bg-warning rounded"
//                       style={{ width: "12px", height: "12px" }}
//                     ></div>
//                     <span className="small">In Progress:</span>
//                     <span className="fw-bold">0</span>
//                   </div>
//                   <div className="flex-grow-1">
//                     <div className="progress" style={{ height: "8px" }}>
//                       <div
//                         className="progress-bar bg-warning"
//                         style={{ width: "0%" }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>

//                 <div className="d-flex align-items-center gap-3 mb-3">
//                   <div
//                     className="d-flex align-items-center gap-2"
//                     style={{ minWidth: "100px" }}
//                   >
//                     <div
//                       className="bg-success rounded"
//                       style={{ width: "12px", height: "12px" }}
//                     ></div>
//                     <span className="small">Done:</span>
//                     <span className="fw-bold">0</span>
//                   </div>
//                   <div className="flex-grow-1">
//                     <div className="progress" style={{ height: "8px" }}>
//                       <div
//                         className="progress-bar bg-success"
//                         style={{ width: "0%" }}
//                       ></div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="col-md-4">
//           <div className="card shadow-sm border-0">
//             <div className="card-body text-center">
//               <div
//                 className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
//                 style={{ width: "80px", height: "80px", fontSize: "32px" }}
//               >
//                 ✓
//               </div>
//               <h6 className="fw-bold mb-2">No activity yet</h6>
//               <p className="text-muted small">
//                 Create a few work items and invite some teammates to your
//                 project to see your project activity.
//               </p>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <div className="min-vh-100 bg-light d-flex justify-content-center py-4 form-wrapper">
//       <div
//         className="w-100 bg-white border rounded shadow-sm form-css"
//         style={{ maxWidth: "1440px" }}
//       >
//         <header className="bg-white border-bottom">
//           <div className="container-fluid py-3 d-flex justify-content-between align-items-center">
//             <div className="d-flex align-items-center gap-2">
//               <div
//                 className="bg-warning rounded d-flex align-items-center justify-content-center"
//                 style={{ width: "36px", height: "36px", fontSize: "18px" }}
//               >
//                 📁
//               </div>
//               <h5 className="mb-0">project 1</h5>
//               <button className="btn btn-sm btn-outline-secondary">⋯</button>
//             </div>
//             {/* Buttons */}
//             <div className="d-flex align-items-center gap-2">
//               <button
//                 className="btn btn-sm btn-outline-secondary"
//                 onClick={() => setIsModalOpen(true)}
//               >
//                 Create Task
//               </button>

//               <button className="btn btn-sm btn-outline-secondary">⚡</button>
//               <button className="btn btn-sm btn-primary">⚙️</button>
//             </div>

//             {/* Modal rendered below the button */}
//             {isModalOpen && (
//               <TaskModal
//                 isOpen={isModalOpen}
//                 onClose={() => setIsModalOpen(false)}
//               />
//             )}
//           </div>
//         </header>

//         <nav className="bg-white border-bottom">
//           <div className="container-fluid">
//             <ul className="nav nav-tabs border-0">
//               {navigationTabs.map((tab) => (
//                 <li key={tab.id} className="nav-item">
//                   <button
//                     className={`nav-link border-0 d-flex align-items-center gap-2 ${
//                       activeTab === tab.id
//                         ? "active text-primary border-bottom border-primary border-2"
//                         : "text-muted"
//                     }`}
//                     onClick={() => setActiveTab(tab.id)}
//                   >
//                     <span style={{ fontSize: "16px" }}>{tab.icon}</span>
//                     {tab.label}
//                   </button>
//                 </li>
//               ))}
//               <li className="nav-item">
//                 <button className="nav-link border-0 text-muted">+</button>
//               </li>
//             </ul>
//           </div>
//         </nav>

//         {activeTab === "summary" && (
//           <div className="bg-white border-bottom py-2 px-3">
//             <button
//               className="btn btn-sm btn-outline-secondary"
//               onClick={() => setFilterOpen(!filterOpen)}
//             >
//               <span className="me-1">🔧</span> Filter
//             </button>
//           </div>
//         )}

//         <main>
//           {activeTab === "summary" && renderSummaryView()}
//           {activeTab !== "summary" && (
//             <div className="container-fluid p-4">
//               <div className="text-center py-5">
//                 <h5>{navigationTabs.find((t) => t.id === activeTab)?.label}</h5>
//                 <p className="text-muted">This section is under development</p>
//               </div>
//             </div>
//           )}
//         </main>
//       </div>
//     </div>
//   );
// };

// export default ProjectDashboard;
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import TaskModal from "../components/CreateTaskForm";
import KanbanBoard from "../components/boards/KanbanBoard";
import {
  getProjectAnalytics,
  getProjectById,
  getProjectMembers,
} from "../../Hook/projectHooks";
import BoardContainer from "./BoardContainer";
import { Link } from "react-router-dom";
import { useHistory } from "react-router-dom";
import BoardUsersList from "../components/BoardUsersList";

const ProjectDashboard = () => {
  const [activeTab, setActiveTab] = useState("summary");
  const [filterOpen, setFilterOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadingCards, setLoadingCards] = useState(true);
  const [analytics, setAnalytics] = useState(null);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [selectedProject, setSelectedProject] = useState("");
  const wsId = localStorage.getItem("wsId");
  const { projectId } = useParams();
  const orgName = localStorage.getItem("orgName");
  const history = useHistory();
  useEffect(() => {
    const timer = setTimeout(() => setLoadingCards(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const res = await getProjectAnalytics(projectId);
        setAnalytics(res.data);
      } catch (err) {
        console.error("Failed to fetch analytics:", err);
      } finally {
        setIsLoadingAnalytics(false);
      }
    };
    fetchAnalytics();
  }, [projectId]);
  console.log(analytics, "analytics");
  useEffect(() => {
    const ProjectById = async () => {
      try {
        const res = await getProjectById(wsId, projectId);
        setSelectedProject(res.data);
      } catch (err) {
        console.error("Failed to fetch project:", err);
      } finally {
        setIsLoadingAnalytics(false);
      }
    };
    ProjectById();
  }, [projectId]);

  const navigationTabs = [
    { id: "summary", label: "Summary", icon: "📊" },
    { id: "list", label: "List", icon: "📋" },
    { id: "board", label: "Board", icon: "🏗️" },
    { id: "code", label: "Code", icon: "💻" },
    { id: "forms", label: "Forms", icon: "📝" },
    { id: "timeline", label: "Timeline", icon: "⏰" },
    { id: "pages", label: "Pages", icon: "📄" },
    { id: "users", label: "Users", icon: "📄" },
  ];

  const renderSummaryView = () => (
    <div className="container-fluid py-4">
      <div className="row mb-4">
        {loadingCards
          ? Array(4)
              .fill(0)
              .map((_, i) => (
                <div key={i} className="col-md-6 col-lg-3 mb-3">
                  <div className="card h-100 shadow-sm border-0 glass-skeleton">
                    <div className="card-body d-flex align-items-center gap-3">
                      <div className="skeleton-circle shimmer"></div>
                      <div className="w-100">
                        <div
                          className="skeleton-text shimmer"
                          style={{ width: "60%" }}
                        />
                        <div
                          className="skeleton-text shimmer"
                          style={{ width: "40%" }}
                        />
                        <div
                          className="skeleton-text shimmer"
                          style={{ width: "30%" }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))
          : analytics?.data?.tasksPerState?.map((stateData, index) => {
              const stateKey = stateData.state?.toLowerCase();
              const taskCount = stateData.taskCount;

              // Customize color and icon per state
              const stateInfo = {
                todo: {
                  icon: "📝",
                  bgColor: "bg-info",
                  label: "To Do",
                },
                in_progress: {
                  icon: "⚙️",
                  bgColor: "bg-warning",
                  label: "In Progress",
                },
                in_review: {
                  icon: "🔍",
                  bgColor: "bg-secondary",
                  label: "In Review",
                },
                done: {
                  icon: "✅",
                  bgColor: "bg-success",
                  label: "Done",
                },
              };

              const card = stateInfo[stateKey] || {
                icon: "📌",
                bgColor: "bg-dark",
                label: stateKey,
              };

              return (
                <div key={index} className="col-md-6 col-lg-3 mb-3">
                  <div className="card h-100 shadow-sm border-0">
                    <div className="card-body d-flex align-items-center gap-3">
                      <div
                        className={`rounded-circle ${card.bgColor} text-white d-flex align-items-center justify-content-center`}
                        style={{
                          width: "44px",
                          height: "44px",
                          fontSize: "18px",
                        }}
                      >
                        <span>{card.icon}</span>
                      </div>
                      <div>
                        <h2 className="mb-0 fw-bold">{taskCount}</h2>
                        <p className="text-muted mb-0">{card.label}</p>
                        <small className="text-muted">task(s)</small>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
      </div>

      <div className="row">
        {loadingCards || isLoadingAnalytics ? (
          <div className="col-12">
            <div className="card h-100 glass-skeleton p-4 text-center">
              <div className="skeleton-circle shimmer mx-auto mb-3"></div>
              <div
                className="skeleton-text shimmer mx-auto"
                style={{ width: "60%" }}
              ></div>
              <div
                className="skeleton-text shimmer mx-auto"
                style={{ width: "40%" }}
              ></div>
              <div
                className="skeleton-text shimmer mx-auto"
                style={{ width: "70%" }}
              ></div>
            </div>
          </div>
        ) : (
          <>
            <div
              className="col-md-8"
              onClick={handleMembersCardClick}
              style={{ cursor: "pointer" }}
            >
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h6 className="fw-bold">Total Members</h6>
                  <div className="text-center mb-4">
                    <div
                      className="display-1 text-muted fw-light mb-2"
                      style={{ fontSize: "120px", lineHeight: "1" }}
                    >
                      {selectedProject?.project?.projectMembers?.length ?? 0}
                    </div>
                    <p className="text-muted mb-0">Total members</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body text-center">
                  <div
                    className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center mx-auto mb-3"
                    style={{ width: "80px", height: "80px", fontSize: "32px" }}
                  >
                    ✓
                  </div>
                  <h6 className="fw-bold mb-2">Assigned members</h6>
                  <p className="text-muted small">View assigned members</p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  const handleMembersCardClick = () => {
    history.push(
      `/${orgName}/dashboard/settings/workspace/${wsId}/projects/${projectId}/members-list`,
      {}
    );
  };

  return (
    <div className="min-vh-100 bg-light d-flex justify-content-center py-4 ">

      <div className="w-100 bg-white border rounded shadow-sm " >

        <header className="bg-white border-bottom">
          <div className="container-fluid py-3 d-flex justify-content-between align-items-center position-relative">
            <div className="d-flex align-items-center gap-2">
              <div
                className="bg-warning rounded d-flex align-items-center justify-content-center"
                style={{ width: "36px", height: "36px", fontSize: "18px" }}
              >
                📁
              </div>
              <h3 className="mb-0">{selectedProject?.project?.name}</h3>
              <button className="btn btn-sm btn-outline-secondary">⋯</button>
            </div>

            <div className="d-flex align-items-center gap-2">
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={() => setIsModalOpen(true)}
              >
                Create Task
              </button>
              <button className="btn btn-sm btn-outline-secondary">⚡</button>
              <button className="btn btn-sm btn-primary">⚙️</button>
            </div>

            {isModalOpen && (
              <TaskModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                columns={selectedProject?.project?.boardId?.columns || []} // Pass column list
              />
            )}
          </div>
          <h5 className="mb-0 px-5">{selectedProject?.project?.description}</h5>
        </header>

        <nav className="bg-white border-bottom">
          <div className="container-fluid">
            <ul className="nav nav-tabs border-0">
              {navigationTabs.map((tab) => (
                <li key={tab.id} className="nav-item">
                  <button
                    className={`nav-link border-0 d-flex align-items-center gap-2 ${
                      activeTab === tab.id
                        ? "active text-white border-bottom border-primary border-2"
                        : "text-muted"
                    }`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <span style={{ fontSize: "16px" }}>{tab.icon}</span>
                    {tab.label}
                  </button>
                </li>
              ))}
              <li className="nav-item">
                <button className="nav-link border-0 text-muted">+</button>
              </li>
            </ul>
          </div>
        </nav>

        {activeTab === "summary" && (
          <div className="bg-white border-bottom py-2 px-3">
            <button
              className="btn btn-sm btn-outline-secondary"
              onClick={() => setFilterOpen(!filterOpen)}
            >
              <span className="me-1">🔧</span> Filter
            </button>
          </div>
        )}

        <main>
          {activeTab === "summary" && renderSummaryView()}
          {activeTab === "board" && (
            <div className="container-fluid p-4">
              <BoardContainer selectedProject={selectedProject} />
            </div>
          )}
          {activeTab === "users" ? (
            <div className="container-fluid p-4">
              <BoardUsersList />
            </div>
          ) : activeTab !== "summary" && activeTab !== "board" ? (
            <div className="container-fluid p-4">
              <div className="text-center py-5">
                <h5>{navigationTabs.find((t) => t.id === activeTab)?.label}</h5>
                <p className="text-muted">This section is under development</p>
              </div>
            </div>
          ) : null}
        </main>
      </div>
    </div>
  );
};

export default ProjectDashboard;
