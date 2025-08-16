// // import React, { useState, useEffect } from "react";
// // import "bootstrap/dist/css/bootstrap.min.css";
// // import "./Board.css";
// // import { getAllTasksByColumn } from "../../../Hook/taskHooks";
// // import JiraTaskModal from "../../../tasks/getTaskModal";
// // import TaskCard from "../../../tasks/components/TaskCard";
// // import { addNewColumn } from "../../../Hook/boardHooks";
// // import { ErrorToast } from "../../../../components/toast";
// // import { useParams } from "react-router-dom"; // If projectId is from URL
// // const KanbanBoard = ({ boardValues , boardId}) => {
// //   console.log("props", boardId);

// //   const [isLoading, setIsLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   const [tasks, setTasks] = useState({
// //     todo: [
// //       /* ... your tasks */
// //     ],
// //     inProgress: [
// //       /* ... your tasks */
// //     ],
// //     review: [
// //       /* ... your tasks */
// //     ],
// //     done: [
// //       /* ... your tasks */
// //     ],
// //   });
// //   const [tasksByStatus, setTasksByStatus] = useState({}); //task by status
// //   const [isAddingColumn, setIsAddingColumn] = useState(false);
// // const [newColumnName, setNewColumnName] = useState("");

// //   const getColumnColor = (key) => {
// //     const colorMap = {
// //       todo: "#2196f3",
// //       in_progress: "#ffc107",
// //       in_review: "#e91e63",
// //       done: "#28a745",
// //     };
// //     return colorMap[key] || "#999";
// //   };

// // const handleTaskStatusUpdate = (taskId, fromStatus, toStatus) => {
// //   setTasksByStatus((prev) => {
// //     const updated = { ...prev };

// //     // Remove task from old status column
// //     const taskToMove = updated[fromStatus]?.find((t) => t._id === taskId);
// //     if (!taskToMove) return prev;

// //     updated[fromStatus] = updated[fromStatus].filter((t) => t._id !== taskId);

// //     // Update the task's status before pushing to new column
// //     const updatedTask = { ...taskToMove, status: toStatus };

// //     // Add to new status column
// //     if (!updated[toStatus]) updated[toStatus] = [];
// //     updated[toStatus] = [updatedTask, ...updated[toStatus]];

// //     return updated;
// //   });
// // };
// // const handleAddColumn = async () => {
// //   if (!newColumnName.trim()) return;

// //   try {
// //     const form = {
// //       name: newColumnName,
// //       projectId, // from useParams()
// //     };

// //     const response = await addNewColumn(boardId, form);
// //     const createdColumn = response?.data?.column; // Adjust based on actual API response

// //     // Add new column to UI
// //     if (createdColumn) {
// //       setTasksByStatus((prev) => ({
// //         ...prev,
// //         [createdColumn.key]: [],
// //       }));

// //       if (boardValues?.columns) {
// //         boardValues.columns.push(createdColumn);
// //       }

// //       setIsAddingColumn(false);
// //       setNewColumnName("");
// //     } else {
// //       console.error("No column returned from API");
// //     }
// //   }catch (error) {
// //   console.log("🔴 Caught error:", error);

// //   const errorMessage = error?.error || error?.message || "Something went wrong";

// //   console.error("❌ Error adding column:", errorMessage);
// //   ErrorToast(errorMessage)
// //   // Optionally:
// //   // ErrorToast(errorMessage);
// // }

// // };
// // const handleEditColumn = (columnId) => {
// //   console.log("📝 Edit column clicked:", columnId);
// //   // You can open a modal or inline input to rename the column
// // };

// // const handleDeleteColumn = async (columnId) => {
// //   console.log("🗑️ Delete column clicked:", columnId);

// //   // Optional confirmation
// //   const confirmDelete = window.confirm("Are you sure you want to delete this column?");
// //   if (!confirmDelete) return;

// //   try {
// //     // If you have an API to delete the column, call it here
// //     // await deleteColumn(boardId, columnId);

// //     // Manually remove from tasksByStatus and boardValues.columns
// //     setTasksByStatus((prev) => {
// //       const updated = { ...prev };
// //       const columnKey = boardValues?.columns.find((col) => col._id === columnId)?.key;
// //       if (columnKey) delete updated[columnKey];
// //       return updated;
// //     });

// //     if (boardValues?.columns) {
// //       boardValues.columns = boardValues.columns.filter((col) => col._id !== columnId);
// //     }
// //   } catch (error) {
// //     console.error("Error deleting column:", error);
// //   }
// // };

// //   const { projectId } = useParams(); // or pass projId as prop if needed
// // useEffect(() => {
// //   const fetchTasks = async () => {
// //     console.log("🟡 fetchTasks triggered");
// //     console.log("📌 boardId:", boardId);
// //     console.log("📌 projectId:", projectId);

// //     try {
// //       const res = await getAllTasksByColumn(boardId);
// //       console.log("✅ API response received:", res);
// //       console.log("📦 res.data.columns:", res?.data?.columns);

// //       const columns = res?.data?.columns || [];

// //       // Flatten all tasks from columns
// //       const allTasks = columns.flatMap(col => col.tasks || []);
// //       console.log("📋 Flattened tasks from columns:", allTasks);

// //       // Group by status
// //       const groupedTasks = allTasks.reduce((acc, task) => {
// //         const key = task.status?.toLowerCase() || "unknown";
// //         if (!acc[key]) acc[key] = [];
// //         acc[key].push(task);
// //         return acc;
// //       }, {});

// //       console.log("🗂️ Grouped tasks by status:", groupedTasks);

// //       setTasksByStatus(groupedTasks);
// //     } catch (err) {
// //       console.error("❌ Failed to fetch tasks:", err);
// //       setError(err);
// //     } finally {
// //       console.log("⚪ Loading finished");
// //       setIsLoading(false);
// //     }
// //   };

// //   console.log("🔍 useEffect dependency check - projectId:", projectId, ", boardId:", boardId);

// //   if (projectId && boardId) {
// //     fetchTasks();
// //   } else {
// //     console.warn("⛔ projectId or boardId missing");
// //   }
// // }, [projectId, boardId]);

// // //   const TaskCard = ({ task }) => (
// // //     <div
// // //       className="card mb-3 shadow-sm border-0 "
// // //       style={{ borderRadius: "8px", backgroundColor: "white" }}
// // //     >
// // //    <div className="card-body p-3">
// // //   {/* Task Code at the top */}
// // //   {task.taskCode && (
// // //     <div className="fw-bold text-dark mb-2" style={{ fontSize: "0.85rem" }}>
// // //       {task.taskCode}
// // //     </div>
// // //   )}

// // //   {/* Task Name Badge */}
// // //   <div className="d-flex justify-content-between align-items-start mb-2 ">
// // //     <span
// // //       className="badge text-white px-2 py-1"
// // //       style={{
// // //         backgroundColor: getPriorityColor(task.priority),
// // //         fontSize: "0.75rem",
// // //         fontWeight: "600",
// // //         maxWidth: "100%",
// // //         wordWrap: "break-word",
// // //       }}
// // //     >
// // //       {task.name}
// // //     </span>
// // //   </div>

// // //   {/* Description */}
// // //   <p
// // //     className="card-text text-muted mb-3"
// // //     style={{ fontSize: "0.85rem", lineHeight: "1.4" }}
// // //   >
// // //     {task.description}
// // //   </p>

// // //   {/* Footer: Status + Assignees */}
// // //   <div className="d-flex justify-content-between align-items-center">
// // //     {/* Status dot and text */}
// // //     <div className="d-flex align-items-center">
// // //       <div
// // //         className="rounded-circle me-2"
// // //         style={{
// // //           width: "8px",
// // //           height: "8px",
// // //           backgroundColor: getStatusColor(task.status),
// // //         }}
// // //       ></div>
// // //       <small className="text-muted text-capitalize">{task.status}</small>
// // //     </div>

// // //     {/* Assignees */}
// // //     <div className="d-flex">
// // //       {(task.assignees || []).map((assignee, index) => (
// // //         <div
// // //           key={index}
// // //           className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white"
// // //           style={{
// // //             width: "24px",
// // //             height: "24px",
// // //             fontSize: "0.7rem",
// // //             marginLeft: index > 0 ? "-8px" : "0",
// // //             border: "2px solid white",
// // //             zIndex: (task.assignees?.length || 0) - index,
// // //           }}
// // //         >
// // //           {assignee?.charAt(0)?.toUpperCase() || "?"}
// // //         </div>
// // //       ))}
// // //     </div>
// // //   </div>
// // // </div>

// // //     </div>
// // //   );

// // // const Column = ({ title, count, tasks, bgColor, boardId, columnId }) => {
// // //   console.log("Column Props:", { title, count, tasks, bgColor, boardId, columnId });

// // //   return (
// // //     <div className="col-md-3">
// // //       <div className="p-3 rounded shadow-sm bg-white mb-4">
// // //         <div className="d-flex justify-content-between align-items-center mb-3">
// // //           <div className="d-flex align-items-center">
// // //             <div
// // //               className="rounded-circle me-2"
// // //               style={{ width: "8px", height: "8px", backgroundColor: bgColor }}
// // //             ></div>
// // //             <h6 className="mb-0 fw-bold">
// // //               {title} ({count})
// // //             </h6>
// // //           </div>
// // //         </div>

// // //         <button
// // //           className="btn btn-outline-primary btn-sm w-100 mb-3"
// // //           style={{
// // //             borderStyle: "dashed",
// // //             borderRadius: "6px",
// // //             padding: "8px",
// // //           }}
// // //         >
// // //           + Add Task
// // //         </button>

// // //         {tasks.map((task) => (
// // //           <TaskCard
// // //             key={task._id}
// // //             task={task}
// // //             boardId={boardId}      // ✅ pass boardId
// // //             columnId={columnId}    // ✅ pass columnId
// // //             onStatusChange={handleTaskStatusUpdate}
// // //           />
// // //         ))}
// // //       </div>
// // //     </div>
// // //   );
// // // };
// // const Column = ({ title, count, tasks, bgColor, boardId, columnId }) => {
// //   return (
// //     <div className="col-md-3">
// //       <div className="p-3 rounded shadow-sm bg-white mb-4">
// //         {/* Title + Menu */}
// //         <div className="d-flex justify-content-between align-items-center mb-3">
// //           <div className="d-flex align-items-center">
// //             <div
// //               className="rounded-circle me-2"
// //               style={{ width: "8px", height: "8px", backgroundColor: bgColor }}
// //             ></div>
// //             <h6 className="mb-0 fw-bold">{title} ({count})</h6>
// //           </div>

// //           {/* Three-dot dropdown */}
// //           <div className="dropdown">
// //           <button
// //   className="btn btn-sm btn-light"
// //   type="button"
// //   data-bs-toggle="dropdown"
// //   aria-expanded="false"
// // >
// //   <span style={{ fontSize: "1.3rem", lineHeight: "1" }}>⋮</span>
// // </button>

// //             <ul className="dropdown-menu dropdown-menu-end">
// //               <li>
// //                 <button className="dropdown-item" onClick={() => handleEditColumn(columnId)}>
// //                   Edit
// //                 </button>
// //               </li>
// //               <li>
// //                 <button className="dropdown-item text-danger" onClick={() => handleDeleteColumn(columnId)}>
// //                   Delete
// //                 </button>
// //               </li>
// //             </ul>
// //           </div>
// //         </div>

// //         {/* Add Task Button */}
// //         <button
// //           className="btn btn-outline-primary btn-sm w-100 mb-3"
// //           style={{ borderStyle: "dashed", borderRadius: "6px", padding: "8px" }}
// //         >
// //           + Add Task
// //         </button>

// //         {/* Task List */}
// //         {tasks.map((task) => (
// //           <TaskCard
// //             key={task._id}
// //             task={task}
// //             boardId={boardId}
// //             columnId={columnId}
// //             onStatusChange={handleTaskStatusUpdate}
// //           />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// //   return (
// //     <div
// //       className="container-fluid py-4 form"
// //       style={{ backgroundColor: "white" }}
// //     >
// //       {/* Header */}
// //       <div className="row mb-4 ">
// //         <div className="col-12">
// //           <div className="d-flex justify-content-between align-items-center mb-3">
// //             {/* <h4 className="fw-bold">Board {boardValues?._id}</h4> */}
// //             <div className="d-flex gap-2">
// //               <button className="btn btn-primary btn-sm">Release</button>
// //               <button className="btn btn-outline-secondary btn-sm">
// //                 <i className="bi bi-three-dots"></i>
// //               </button>
// //             </div>
// //           </div>

// //           {/* Timeline */}
// //           <div className="bg-white rounded p-3 mb-4 shadow-sm">
// //             <div className="d-flex justify-content-between align-items-center position-relative">
// //               {[
// //                 "28 Feb",
// //                 "7 Mar",
// //                 "14 Mar",
// //                 "21 Mar",
// //                 "28 Mar",
// //                 "4 Apr",
// //                 "11 Apr",
// //               ].map((date, index) => (
// //                 <div key={index} className="d-flex align-items-center">
// //                   <div
// //                     className="bg-primary rounded-circle me-2"
// //                     style={{ width: "12px", height: "12px" }}
// //                   ></div>
// //                   <small className="text-muted">{date}</small>
// //                 </div>
// //               ))}
// //               <div
// //                 className="position-absolute bg-secondary"
// //                 style={{
// //                   height: "2px",
// //                   width: "100%",
// //                   top: "50%",
// //                   left: "0",
// //                   transform: "translateY(-50%)",
// //                   zIndex: -1,
// //                 }}
// //               ></div>
// //             </div>
// //           </div>

// //           {/* Filters */}
// //           <div className="d-flex gap-3 mb-4">
// //             <div className="input-group" style={{ maxWidth: "300px" }}>
// //               <span className="input-group-text bg-white border-end-0">
// //                 <i className="bi bi-search"></i>
// //               </span>
// //               <input
// //                 type="text"
// //                 className="form-control border-start-0"
// //                 placeholder="Search"
// //               />
// //             </div>
// //             <button className="btn btn-outline-secondary">
// //               Quick Filters <i className="bi bi-chevron-down"></i>
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       <div className="kanban-scroll-area row">
// //         {console.log(boardValues)}
// //     {boardValues?.columns?.map((column) => (
// //   <Column
// //     key={column._id}
// //     columnId={column._id}
// //     boardId={boardValues._id}
// //     title={column.name}
// //     count={tasksByStatus[column.key]?.length || 0}
// //     tasks={tasksByStatus[column.key] || []}
// //     bgColor={getColumnColor(column.key)}
// //   />
// // ))}

// // {/* ➕ Add New Column Button */}
// // {/* ➕ Add New Column Section */}
// // <div className="col-md-3">
// //   <div className="bg-white border rounded shadow-sm p-3 mb-4">
// //     {isAddingColumn ? (
// //       <div>
// //         <input
// //           type="text"
// //           className="form-control mb-2"
// //           placeholder="Enter column name"
// //           value={newColumnName}
// //           onChange={(e) => setNewColumnName(e.target.value)}
// //           onKeyDown={(e) => {
// //             if (e.key === "Enter") handleAddColumn();
// //           }}
// //           autoFocus
// //         />
// //         <div className="d-flex gap-2">
// //           <button className="btn btn-sm btn-primary" onClick={handleAddColumn}>
// //             Add
// //           </button>
// //           <button
// //             className="btn btn-sm btn-secondary"
// //             onClick={() => {
// //               setIsAddingColumn(false);
// //               setNewColumnName("");
// //             }}
// //           >
// //             Cancel
// //           </button>
// //         </div>
// //       </div>
// //     ) : (
// //       <div
// //         className="d-flex flex-column align-items-center justify-content-center bg-light border rounded p-4"
// //         style={{ height: "100%", minHeight: "200px", cursor: "pointer" }}
// //         onClick={() => setIsAddingColumn(true)}
// //       >
// //         <div className="text-muted fw-semibold fs-5">+ Add Column</div>
// //       </div>
// //     )}
// //   </div>
// // </div>

// //       </div>
// //     </div>
// //   );
// // };

// // export default KanbanBoard;
// // //kanban board
// // Imports
// import React, { useState, useEffect } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Board.css";
// import { getAllTasksByColumn } from "../../../Hook/taskHooks";
// import TaskCard from "../../../tasks/components/TaskCard";
// import {
//   addNewColumn,
//   updateBoardCloumn,
//   deleteColumn,
// } from "../../../Hook/boardHooks";
// import { ErrorToast, SuccessToast } from "../../../../components/toast";
// import { useParams } from "react-router-dom";

// const KanbanBoard = ({ boardValues, boardId }) => {
//   const [isLoading, setIsLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [tasksByStatus, setTasksByStatus] = useState({});
//   const [isAddingColumn, setIsAddingColumn] = useState(false);
//   const [newColumnName, setNewColumnName] = useState("");

//   const [editingColumnId, setEditingColumnId] = useState(null);
//   const [editedColumnName, setEditedColumnName] = useState("");

//   const { projectId } = useParams();

//   const getColumnColor = (key) => {
//     const colorMap = {
//       todo: "#2196f3",
//       in_progress: "#ffc107",
//       in_review: "#e91e63",
//       done: "#28a745",
//     };
//     return colorMap[key] || "#999";
//   };

//   const handleTaskStatusUpdate = (taskId, fromStatus, toStatus) => {
//     setTasksByStatus((prev) => {
//       const updated = { ...prev };
//       const taskToMove = updated[fromStatus]?.find((t) => t._id === taskId);
//       if (!taskToMove) return prev;

//       updated[fromStatus] = updated[fromStatus].filter((t) => t._id !== taskId);
//       const updatedTask = { ...taskToMove, status: toStatus };

//       if (!updated[toStatus]) updated[toStatus] = [];
//       updated[toStatus] = [updatedTask, ...updated[toStatus]];

//       return updated;
//     });
//   };

//   const handleAddColumn = async () => {
//     if (!newColumnName.trim()) return;

//     try {
//       const form = {
//         name: newColumnName,
//         projectId,
//       };

//       const response = await addNewColumn(boardId, form);
//       const createdColumn = response?.data?.column;

//       if (createdColumn) {
//         setTasksByStatus((prev) => ({
//           ...prev,
//           [createdColumn.key]: [],
//         }));

//         if (boardValues?.columns) {
//           boardValues.columns.push(createdColumn);
//         }

//         setIsAddingColumn(false);
//         setNewColumnName("");
//       }
//     } catch (error) {
//       const errorMessage =
//         error?.error || error?.message || "Something went wrong";
//       console.error("❌ Error adding column:", errorMessage);
//       ErrorToast(errorMessage);
//     }
//   };

//   const handleEditColumn = (columnId, name) => {
//     setEditingColumnId(columnId);
//     setEditedColumnName(name);
//   };

// const handleUpdateBoardColumn = async (columnId) => {
//   try {
//     console.log("🔧 Starting column update for ID:", columnId);
//     console.log("📝 New column name:", editedColumnName);

//     const form = {
//       name: editedColumnName,
//       columnId,
//     };

//     const response = await updateBoardCloumn(boardId, form);
//     console.log("✅ Column update API response:", response);

//     setEditingColumnId(null);
//     setEditedColumnName("");

//     console.log("🔄 Fetching updated columns and tasks...");
//     const res = await getAllTasksByColumn(boardId);
//     console.log("📦 Fetched task data:", res?.data);

//     const columns = res?.data?.columns || [];

//     // Update boardValues.columns
//     if (boardValues?.columns) {
//       boardValues.columns = columns.map((col) => ({
//         _id: col.id,
//         name: col.name,
//         key: col.key,
//         order: col.order,
//       }));
//       console.log("📋 Updated boardValues.columns:", boardValues.columns);
//     }

//     // Group tasks by updated column key
//     const allTasks = columns.flatMap((col) => col.tasks || []);
//     console.log("🧮 All fetched tasks:", allTasks);

//     const groupedTasks = allTasks.reduce((acc, task) => {
//       const key = task.status?.toLowerCase() || "unknown";
//       if (!acc[key]) acc[key] = [];
//       acc[key].push(task);
//       return acc;
//     }, {});
//     console.log("📊 Grouped tasks by status:", groupedTasks);

//     setTasksByStatus(groupedTasks);
//     SuccessToast(response?.message || "Column updated successfully");
//   } catch (error) {
//     const errorMessage =
//       error?.response?.data?.error || error?.message || "Update failed";
//     console.error("❌ Error updating column:", errorMessage);
//     ErrorToast(errorMessage);
//   }
// };

//   const handleDeleteColumn = async (columnId) => {
//     console.log("🗑️ Delete column clicked:", columnId);

//     const confirmDelete = window.confirm(
//       "Are you sure you want to delete this column?"
//     );
//     if (!confirmDelete) return;

//     try {
//       const form = {
//         columnId,
//         projectId,
//       };

//       const response = await deleteColumn(boardId, form); // ✅ Capture response

//       // Update UI
//       const columnKey = boardValues?.columns.find(
//         (col) => col._id === columnId
//       )?.key;

//       setTasksByStatus((prev) => {
//         const updated = { ...prev };
//         if (columnKey) delete updated[columnKey];
//         return updated;
//       });

//       if (boardValues?.columns) {
//         boardValues.columns = boardValues.columns.filter(
//           (col) => col._id !== columnId
//         );
//       }

//       SuccessToast(
//         response?.message ||
//           response?.data?.message ||
//           "Column deleted successfully"
//       );
//     } catch (error) {
//       console.error("❌ Failed to delete column:", error);
//       ErrorToast(error?.error || error?.message || "Delete failed");
//     }
//   };

//   useEffect(() => {
//     const fetchTasks = async () => {
//       try {
//         const res = await getAllTasksByColumn(boardId);
//         const columns = res?.data?.columns || [];
//         const allTasks = columns.flatMap((col) => col.tasks || []);
//         const groupedTasks = allTasks.reduce((acc, task) => {
//           const key = task.status?.toLowerCase() || "unknown";
//           if (!acc[key]) acc[key] = [];
//           acc[key].push(task);
//           return acc;
//         }, {});
//         setTasksByStatus(groupedTasks);
//       } catch (err) {
//         setError(err);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     if (projectId && boardId) fetchTasks();
//   }, [projectId, boardId]);

//   const Column = ({ title, count, tasks, bgColor, boardId, columnId }) => {
//     const isEditing = editingColumnId === columnId;

//     return (
//       <div className="col-md-3">
//         <div className="p-3 rounded shadow-sm bg-white mb-4">
//           <div className="d-flex justify-content-between align-items-center mb-3">
//             <div className="d-flex align-items-center">
//               <div
//                 className="rounded-circle me-2"
//                 style={{
//                   width: "8px",
//                   height: "8px",
//                   backgroundColor: bgColor,
//                 }}
//               ></div>

//               {isEditing ? (
//                 <input
//                   type="text"
//                   className="form-control form-control-sm"
//                   value={editedColumnName}
//                   onChange={(e) => setEditedColumnName(e.target.value)}
//                   onKeyDown={(e) =>
//                     e.key === "Enter" && handleUpdateBoardColumn(columnId)
//                   }
//                   autoFocus
//                 />
//               ) : (
//                 <h6 className="mb-0 fw-bold">
//                   {title} ({count})
//                 </h6>
//               )}
//             </div>

//             <div className="dropdown">
//               <button
//                 className="btn btn-sm btn-light"
//                 type="button"
//                 data-bs-toggle="dropdown"
//               >
//                 <span style={{ fontSize: "1.3rem" }}>⋮</span>
//               </button>
//               <ul className="dropdown-menu dropdown-menu-end">
//                 {!isEditing ? (
//                   <li>
//                     <button
//                       className="dropdown-item"
//                       onClick={() => handleEditColumn(columnId, title)}
//                     >
//                       Edit
//                     </button>
//                   </li>
//                 ) : (
//                   <>
//                     <li>
//                       <button
//                         className="dropdown-item text-success"
//                         onClick={() => handleUpdateBoardColumn(columnId)}
//                       >
//                         ✓ Save
//                       </button>
//                     </li>
//                     <li>
//                       <button
//                         className="dropdown-item text-muted"
//                         onClick={() => setEditingColumnId(null)}
//                       >
//                         ✗ Cancel
//                       </button>
//                     </li>
//                   </>
//                 )}
//                 <li>
//                   <button
//                     className="dropdown-item text-danger"
//                     onClick={() => handleDeleteColumn(columnId)}
//                   >
//                     Delete
//                   </button>
//                 </li>
//               </ul>
//             </div>
//           </div>

//           <button
//             className="btn btn-outline-primary btn-sm w-100 mb-3"
//             style={{ borderStyle: "dashed" }}
//           >
//             + Add Task
//           </button>

//           {tasks.map((task) => (
//             <TaskCard
//               key={task._id}
//               task={task}
//               boardId={boardId}
//               columnId={columnId}
//               onStatusChange={handleTaskStatusUpdate}
//             />
//           ))}
//         </div>
//       </div>
//     );
//   };

//   return (
//     <div
//       className="container-fluid py-4 form"
//       style={{ backgroundColor: "white" }}
//     >
//       <div className="kanban-scroll-area row">
//         {boardValues?.columns?.map((column) => (
//           <Column
//             key={column._id}
//             columnId={column._id}
//             boardId={boardValues._id}
//             title={column.name}
//             count={tasksByStatus[column.key]?.length || 0}
//             tasks={tasksByStatus[column.key] || []}
//             bgColor={getColumnColor(column.key)}
//           />
//         ))}

//         <div className="col-md-3">
//           <div className="bg-white border rounded shadow-sm p-3 mb-4">
//             {isAddingColumn ? (
//               <div>
//                 <input
//                   type="text"
//                   className="form-control mb-2"
//                   placeholder="Enter column name"
//                   value={newColumnName}
//                   onChange={(e) => setNewColumnName(e.target.value)}
//                   onKeyDown={(e) => e.key === "Enter" && handleAddColumn()}
//                   autoFocus
//                 />
//                 <div className="d-flex gap-2">
//                   <button
//                     className="btn btn-sm btn-primary"
//                     onClick={handleAddColumn}
//                   >
//                     Add
//                   </button>
//                   <button
//                     className="btn btn-sm btn-secondary"
//                     onClick={() => {
//                       setIsAddingColumn(false);
//                       setNewColumnName("");
//                     }}
//                   >
//                     Cancel
//                   </button>
//                 </div>
//               </div>
//             ) : (
//               <div
//                 className="d-flex flex-column align-items-center justify-content-center bg-light border rounded p-4"
//                 style={{
//                   height: "100%",
//                   minHeight: "200px",
//                   cursor: "pointer",
//                 }}
//                 onClick={() => setIsAddingColumn(true)}
//               >
//                 <div className="text-muted fw-semibold fs-5">+ Add Column</div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default KanbanBoard;
import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Board.css";
import { getAllTasksByColumn } from "../../../Hook/taskHooks";
import TaskCard from "../../../tasks/components/TaskCard";
import {
  addNewColumn,
  updateBoardCloumn,
  deleteColumn,
} from "../../../Hook/boardHooks";
import { ErrorToast, SuccessToast } from "../../../../components/toast";
import { useParams } from "react-router-dom";

const KanbanBoard = ({ boardValues, boardId }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tasksByStatus, setTasksByStatus] = useState({});
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newColumnName, setNewColumnName] = useState("");

  const [editingColumnId, setEditingColumnId] = useState(null);
  const [editedColumnNames, setEditedColumnNames] = useState({});

  const { projectId } = useParams();

  const getColumnColor = (key) => {
    const colorMap = {
      todo: "#2196f3",
      in_progress: "#ffc107",
      in_review: "#e91e63",
      done: "#28a745",
    };
    return colorMap[key] || "#999";
  };

  const fetchAndGroupTasks = async () => {
    try {
      const res = await getAllTasksByColumn(boardId);
      const columns = res?.data?.columns || [];
      boardValues.columns = columns;

      const allTasks = columns.flatMap((col) => col.tasks || []);
      console.log("🧮 All fetched tasks:", allTasks);

      const groupedTasks = {};
      columns.forEach((col) => {
        groupedTasks[col.key] = [];
      });

      allTasks.forEach((task) => {
        const matchingColumn = columns.find(
          (col) => col.order === task.columnOrder
        );
        const key =
          matchingColumn?.key || task.status?.toLowerCase() || "unknown";
        if (!groupedTasks[key]) groupedTasks[key] = [];
        groupedTasks[key].push(task);
      });

      console.log("📊 Grouped tasks by key:", groupedTasks);
      setTasksByStatus(groupedTasks);
    } catch (err) {
      console.error("Error fetching tasks:", err);
      setError(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTaskStatusUpdate = (taskId, fromStatus, toStatus) => {
    setTasksByStatus((prev) => {
      const updated = { ...prev };
      const taskToMove = updated[fromStatus]?.find((t) => t._id === taskId);
      if (!taskToMove) return prev;

      updated[fromStatus] = updated[fromStatus].filter((t) => t._id !== taskId);
      const updatedTask = { ...taskToMove, status: toStatus };

      if (!updated[toStatus]) updated[toStatus] = [];
      updated[toStatus] = [updatedTask, ...updated[toStatus]];

      return updated;
    });
  };

  const handleAddColumn = async () => {
    if (!newColumnName.trim()) return;
    try {
      const form = { name: newColumnName, projectId };
      const response = await addNewColumn(boardId, form);
      const createdColumn = response?.data?.column;

      if (createdColumn) {
        await fetchAndGroupTasks();
        setIsAddingColumn(false);
        setNewColumnName("");
        SuccessToast(response?.data?.message)
      }
    } catch (error) {
      ErrorToast(error?.error || error?.message || "Something went wrong");
    }
  };

  const handleEditColumn = (columnId, name) => {
    console.log("✏️ Start editing column:", columnId, "with name:", name);
    setEditingColumnId(columnId);
    setEditedColumnNames((prev) => ({ ...prev, [columnId]: name }));
  };

  const handleUpdateBoardColumn = async (columnId) => {
    const name = editedColumnNames[columnId];
    console.log("📦 Updating column:", columnId, "with new name:", name);

    try {
      const form = { name, columnId };
      const res = await updateBoardCloumn(boardId, form);
      console.log("✅ Column update response:", res);

      setEditingColumnId(null);
      setEditedColumnNames((prev) => {
        const updated = { ...prev };
        delete updated[columnId];
        SuccessToast(res?.data?.message)
        return updated;
        
      });

      await fetchAndGroupTasks();
    } catch (error) {
      console.error("❌ Update failed for column:", columnId, error);
      ErrorToast(
        error?.response?.data?.error || error?.message || "Update failed"
      );
    }
  };

  const handleDeleteColumn = async (columnId) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this column?"
    );
    if (!confirmDelete) return;

    try {
      const form = { columnId, projectId };
      const response = await deleteColumn(boardId, form);
      await fetchAndGroupTasks();
      SuccessToast(response?.message || "Column deleted successfully");
    } catch (error) {
      ErrorToast(error?.error || error?.message || "Delete failed");
    }
  };

  useEffect(() => {
    if (projectId && boardId) fetchAndGroupTasks();
  }, [projectId, boardId]);

//  const Column = ({
//   title,
//   count,
//   tasks,
//   bgColor,
//   boardId,
//   columnId,
//   columnKey,
// }) => {
//   console.log("📦 Rendering Column", {
//     title,
//     columnId,
//     columnKey,
//     boardId,
//     count,
//     tasksLength: tasks.length,
//   });

//   const isEditing = editingColumnId === columnId;

//   return (
//     <div className="col-md-3">
//       <div className="p-3 rounded shadow-sm bg-white mb-4">
//         <div className="d-flex justify-content-between align-items-center mb-3">
//           <div className="d-flex align-items-center">
//             <div
//               className="rounded-circle me-2"
//               style={{
//                 width: "8px",
//                 height: "8px",
//                 backgroundColor: bgColor,
//               }}
//             ></div>

//             {isEditing ? (
//               <input
//                 type="text"
//                 className="form-control form-control-sm"
//                 value={editedColumnNames[columnId] || ""}
//                 onChange={(e) => {
//                   const newVal = e.target.value;
//                   console.log(`📝 Editing column ${columnId} =>`, newVal);
//                   setEditedColumnNames((prev) => ({
//                     ...prev,
//                     [columnId]: newVal,
//                   }));
//                 }}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter") {
//                     console.log("💾 Saving column update:", columnId);
//                     handleUpdateBoardColumn(columnId);
//                   }
//                 }}
//                 autoFocus
//               />
//             ) : (
//               <h6 className="mb-0 fw-bold">
//                 {title} ({count})
//               </h6>
//             )}
//           </div>

//           {/* Dropdown */}
//           <div className="dropdown">
//             <button
//               className="btn btn-sm btn-light"
//               type="button"
//               data-bs-toggle="dropdown"
//             >
//               <span style={{ fontSize: "1.3rem" }}>⋮</span>
//             </button>

//             <ul className="dropdown-menu dropdown-menu-end">
//               {!isEditing ? (
//                 <li>
//                   <button
//                     className="dropdown-item"
//                     onClick={() => {
//                       console.log("🛠 Trigger Edit Clicked", {
//                         columnId,
//                         title,
//                       });
//                       handleEditColumn(columnId, title);
//                     }}
//                   >
//                     Edit
//                   </button>
//                 </li>
//               ) : (
//                 <>
//                   <li>
//                     <button
//                       className="dropdown-item text-success"
//                       onClick={() => {
//                         console.log("✅ Save clicked for:", columnId);
//                         handleUpdateBoardColumn(columnId);
//                       }}
//                     >
//                       ✓ Save
//                     </button>
//                   </li>
//                   <li>
//                     <button
//                       className="dropdown-item text-muted"
//                       onClick={() => {
//                         console.log("❌ Cancel editing:", columnId);
//                         setEditingColumnId(null);
//                       }}
//                     >
//                       ✗ Cancel
//                     </button>
//                   </li>
//                 </>
//               )}

//               <li>
//                 <button
//                   className="dropdown-item text-danger"
//                   onClick={() => {
//                     console.log("🗑 Deleting column:", columnId);
//                     handleDeleteColumn(columnId);
//                   }}
//                 >
//                   Delete
//                 </button>
//               </li>
//             </ul>
//           </div>
//         </div>

//         {/* Add Task Button */}
//         <button
//           className="btn btn-outline-primary btn-sm w-100 mb-3"
//           style={{ borderStyle: "dashed" }}
//         >
//           + Add Task
//         </button>

//         {/* Tasks */}
//         {tasks.map((task) => (
//           <TaskCard
//             key={task._id}
//             task={task}
//             boardId={boardId}
//             columnKey={columnKey}
//             statusOptions={boardValues.columns}
//             onStatusChange={handleTaskStatusUpdate}
//             onTaskDelete= {handleTaskDelete}
//           />
//         ))}
//       </div>
//     </div>
//   );
// };
const Column = ({
  title,
  count,
  tasks,
  bgColor,
  boardId,
  columnId,
  columnKey,
}) => {
  console.log("📦 Rendering Column", {
    title,
    columnId,
    columnKey,
    boardId,
    count,
    tasksLength: tasks.length,
  });

  const isEditing = editingColumnId === columnId;

  return (
    <div className="col-md-3">
      <div className="p-3 rounded shadow-sm bg-white mb-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <div className="d-flex align-items-center flex-grow-1">
            <div
              className="rounded-circle me-2"
              style={{
                width: "8px",
                height: "8px",
                backgroundColor: bgColor,
              }}
            ></div>

            {isEditing ? (
              <div className="d-flex align-items-center flex-grow-1">
                <input
                  type="text"
                  className="form-control form-control-sm me-2"
                  value={editedColumnNames[columnId] || ""}
                  onChange={(e) => {
                    const newVal = e.target.value;
                    console.log(`📝 Editing column ${columnId} =>`, newVal);
                    setEditedColumnNames((prev) => ({
                      ...prev,
                      [columnId]: newVal,
                    }));
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      console.log("💾 Saving column update:", columnId);
                      handleUpdateBoardColumn(columnId);
                    }
                    if (e.key === "Escape") {
                      console.log("❌ Cancel editing:", columnId);
                      setEditingColumnId(null);
                    }
                  }}
                  autoFocus
                />
                
                {/* Save button (tick) */}
                <button
                  className="btn btn-sm btn-success me-1"
                  onClick={() => {
                    console.log("✅ Save clicked for:", columnId);
                    handleUpdateBoardColumn(columnId);
                  }}
                  style={{ minWidth: "30px" }}
                >
                  ✓
                </button>
                
                {/* Cancel button (cross) */}
                <button
                  className="btn btn-sm btn-secondary"
                  onClick={() => {
                    console.log("❌ Cancel editing:", columnId);
                    setEditingColumnId(null);
                  }}
                  style={{ minWidth: "30px" }}
                >
                  ✗
                </button>
              </div>
            ) : (
              <h6 className="mb-0 fw-bold">
                {title} ({count})
              </h6>
            )}
          </div>

          {/* Dropdown - only show when not editing */}
          {!isEditing && (
            <div className="dropdown">
              <button
                className="btn btn-sm btn-light"
                type="button"
                data-bs-toggle="dropdown"
              >
                <span style={{ fontSize: "1.3rem" }}>⋮</span>
              </button>

              <ul className="dropdown-menu dropdown-menu-end">
                <li>
                  <button
                    className="dropdown-item"
                    onClick={() => {
                      console.log("🛠 Trigger Edit Clicked", {
                        columnId,
                        title,
                      });
                      handleEditColumn(columnId, title);
                    }}
                  >
                    Edit
                  </button>
                </li>
                
                <li>
                  <button
                    className="dropdown-item text-danger"
                    onClick={() => {
                      console.log("🗑 Deleting column:", columnId);
                      handleDeleteColumn(columnId);
                    }}
                  >
                    Delete
                  </button>
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Add Task Button */}
        <button
          className="btn btn-outline-primary btn-sm w-100 mb-3"
          style={{ borderStyle: "dashed" }}
        >
          + Add Task
        </button>

        {/* Tasks */}
        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            boardId={boardId}
            columnKey={columnKey}
            statusOptions={boardValues.columns}
            onStatusChange={handleTaskStatusUpdate}
            onTaskDelete={handleTaskDelete}
          />
        ))}
      </div>
    </div>
  );
};// change view of edit in each column
const handleTaskDelete = (taskId, columnKey) => {
  console.log("🗑️ Task Delete Triggered");
  console.log("Task ID:", taskId);
  console.log("Column Key:", columnKey);

  setTasksByStatus((prev) => {
    console.log("📦 Previous tasksByStatus state:", prev);

    const updated = { ...prev };
    console.log("📤 Copied updated state:", updated);

    if (!updated[columnKey]) {
      console.warn(`⚠️ Column '${columnKey}' not found in tasksByStatus.`);
      return prev; // Don't change state if column is missing
    }

    console.log(
      `🔍 Tasks before deletion in '${columnKey}':`,
      updated[columnKey]
    );

    updated[columnKey] = updated[columnKey].filter(
      (task) => task._id !== taskId
    );

    console.log(
      `✅ Tasks after deletion in '${columnKey}':`,
      updated[columnKey]
    );

    return updated;
  });
};


  return (
    <div
      className="container-fluid py-4 form"
      style={{ backgroundColor: "white" }}
    >
      <div className="kanban-scroll-area row">
     {console.log("🧱 Rendering Columns from boardValues.columns:", boardValues?.columns)};

{boardValues?.columns?.map((column, index) => {
  console.log(`🔍 Column #${index}`, column);
  console.log("➡️  Props being passed to <Column />:", {
    columnId: column.id,
    boardId: boardValues._id,
    columnKey: column.key,
    title: column.name,
    count: tasksByStatus[column.key]?.length || 0,
    tasks: tasksByStatus[column.key] || [],
    bgColor: getColumnColor(column.key),
  });

  return (
    <Column
      key={column.id}
      columnId={column.id}
      boardId={boardValues._id}
      columnKey={column.key}
      title={column.name}
      count={tasksByStatus[column.key]?.length || 0}
      tasks={tasksByStatus[column.key] || []}
      bgColor={getColumnColor(column.key)}
    />
  );
})}


        <div className="col-md-3">
          <div className="bg-white border rounded shadow-sm p-3 mb-4">
            {isAddingColumn ? (
              <>
                <input
                  type="text"
                  className="form-control mb-2"
                  placeholder="Enter column name"
                  value={newColumnName}
                  onChange={(e) => setNewColumnName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddColumn()}
                  autoFocus
                />
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-sm btn-primary"
                    onClick={handleAddColumn}
                  >
                    Add
                  </button>
                  <button
                    className="btn btn-sm btn-secondary"
                    onClick={() => {
                      setIsAddingColumn(false);
                      setNewColumnName("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </>
            ) : (
              <div
                className="d-flex flex-column align-items-center justify-content-center bg-light border rounded p-4"
                style={{
                  height: "100%",
                  minHeight: "200px",
                  cursor: "pointer",
                }}
                onClick={() => setIsAddingColumn(true)}
              >
                <div className="text-muted fw-semibold fs-5">+ Add Column</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default KanbanBoard;
