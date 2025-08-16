// import React, { useState, useEffect, useRef } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import { getTaskById, updateTaskById } from "../Hook/taskHooks";
// import { SuccessToast,ErrorToast } from "../../components/toast";
// import { addNewSubTask, getAllSubTasks ,deleteTask} from "../Hook/taskHooks";
// import { useParams } from "react-router-dom";


// const SingleTaskModal = ({show, onHide, taskId, onTaskDelete }) => {
//   const [activeTab, setActiveTab] = useState("Comments");
//   const [description, setDescription] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [taskData, setTaskData] = useState({});
//   const [showAddMenu, setShowAddMenu] = useState(false);
//   const [showSubtaskInput, setShowSubtaskInput] = useState(false);
//   const [subtaskTitle, setSubtaskTitle] = useState("");
//   const [subtaskType, setSubtaskType] = useState("task");
//   const [fetchedSubtasks, setFetchedSubtasks] = useState([]);
//   const [showDeleteModal, setShowDeleteModal] = useState(false); //adding state for delete modal
//   const [deleting, setDeleting] = useState(false);


//   const [subtasks, setSubtasks] = useState([]);
//   const addMenuRef = useRef(null);
//   const { projectId } = useParams();

//   // Fetch task data by ID when modal opens
//   useEffect(() => {
//     if (!taskId) return;

//     const fetchTask = async () => {
//       setLoading(true);
//       try {
//         const res = await getTaskById(taskId);
//         const task = res?.data?.task;

//         if (task) {
//           console.log("Fetched Task:", task);
//           setTaskData(task);
//           setDescription(task.description || "");
//           setSubtasks(task.subtasks || []);
//           SuccessToast(res?.data?.message || "Task fetched successfully");
//         } else {
//           throw new Error("Task not found in response");
//         }
//       } catch (error) {
//         console.error("Failed to fetch task:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchTask();
//   }, [taskId]);

//   useEffect(() => {
//     if (!taskId) return;

//     const fetchSubTasks = async () => {
//       try {
//         const res = await getAllSubTasks(taskId);
//         const subtasksData = res?.data?.tasks || []; // adjust based on your API
//         setFetchedSubtasks(subtasksData);
//         console.log("Fetched Subtasks:", subtasksData);
//       } catch (error) {
//         console.error("Failed to fetch subtasks:", error);
//       }
//     };

//     fetchSubTasks();
//   }, [taskId]);

//   // Close dropdown when clicking outside
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (addMenuRef.current && !addMenuRef.current.contains(event.target)) {
//         setShowAddMenu(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);
// const handleDeleteTask = async () => {
//   try {
//     setDeleting(true);
//     await deleteTask(taskData._id);
//     SuccessToast("Task deleted successfully");
//     setShowDeleteModal(false);
//     onHide(); // ✅ close modal

//     if (onTaskDelete && typeof onTaskDelete === "function") {
//       onTaskDelete(taskData._id, taskData.status); // ✅ Notify parent to remove from state
//     }
//   } catch (error) {
//     ErrorToast("Failed to delete task");
//   } finally {
//     setDeleting(false);
//   }
// };


//   const quickReactions = [
//     { emoji: "👍", text: "Looks good!" },
//     { emoji: "🤚", text: "Need help?" },
//     { emoji: "🔍", text: "Can you clarify...?" },
//     { emoji: "📝", text: "Add comment" },
//   ];

//   const addMenuItems = [
//     {
//       icon: "📋",
//       text: "Create subtask",
//       shortcut: "⌘C",
//       action: () => handleCreateSubtask(),
//     },
//     {
//       icon: "🔗",
//       text: "Link work item",
//       shortcut: "⌘K",
//       action: () => console.log("Link work item"),
//     },
//     {
//       icon: "📎",
//       text: "Add attachment",
//       shortcut: "",
//       action: () => console.log("Add attachment"),
//     },
//     {
//       icon: "🌐",
//       text: "Add web link",
//       shortcut: "",
//       action: () => console.log("Add web link"),
//     },
//     {
//       icon: "💡",
//       text: "Idea",
//       shortcut: "",
//       action: () => console.log("Idea"),
//       hasArrow: true,
//     },
//   ];

//   const handleCreateSubtask = () => {
//     setShowAddMenu(false);
//     setShowSubtaskInput(true);
//   };

//   const handleSubtaskSubmit = async () => {
//     if (subtaskTitle.trim()) {
//       const newSubtask = {
//         id: Date.now(),
//         title: subtaskTitle,
//         completed: false,
//       };

//       // Prepare API payload
//       const form = {
//         name: subtaskTitle,
//         type: subtaskType, // assuming API expects this
//         status: "todo", // default status
//         priority: "low", // default priority — use correct casing
//         parentId: taskId, // assuming this subtask belongs to a task
//         projectId: projectId,
//       };

//       try {
//         const res = await addNewSubTask(form);
//         console.log("Subtask added:", res.data);

//         // Update UI if needed
//         setSubtasks([...subtasks, newSubtask]);
//         setSubtaskTitle("");
//         setShowSubtaskInput(false);
//       } catch (err) {
//         console.error("Failed to add subtask:", err);
//       }
//     }
//   };

//   const handleSubtaskCancel = () => {
//     setSubtaskTitle("");
//     setShowSubtaskInput(false);
//   };

//   if (!show) return null;

//   const handleSave = async () => {
//     try {
//       setLoading(true);
//       const updatedTask = { ...taskData, description, subtasks };
//       const res = await updateTaskById(taskData._id, updatedTask);
//       SuccessToast(res?.data?.message || "Task updated successfully");
//     } catch (error) {
//       console.error("Update failed:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//     {deleting && (
//   <div
//     style={{
//       position: "fixed",
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       backgroundColor: "rgba(255,255,255,0.7)",
//       zIndex: 9999,
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "center",
//     }}
//   >
//     <div className="spinner-border text-danger" role="status">
//       <span className="visually-hidden">Deleting...</span>
//     </div>
//   </div>
// )}

//     <div
//       className="modal show d-block"
//       tabIndex="-1"
//       style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
//     >
//       <div className="modal-dialog modal-xl">
//         <div className="modal-content">
//           {/* Modal Header */}
//           <div className="modal-header border-0 pb-0">
//             <div className="d-flex align-items-center">
//               <span className="badge bg-light text-dark me-2">
//                 ⚡ {taskData.taskCode}
//               </span>
//               <span className="text-muted">/</span>
//               <span className="badge bg-primary text-white ms-2">
//                 ☑️ {taskData.name}
//               </span>
//             </div>
//             <div className="d-flex align-items-center">
//               <button className="btn btn-sm btn-outline-secondary me-2">
//                 🔒
//               </button>
//               <div
//                 className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2"
//                 style={{ width: "32px", height: "32px" }}
//               >
//                 <span className="small fw-bold">1</span>
//               </div>
//               <button className="btn btn-sm btn-outline-secondary me-2">
//                 📤
//               </button>
//               <div className="dropdown">
//                 <button
//                   className="btn btn-sm btn-outline-secondary me-2 dropdown-toggle"
//                   data-bs-toggle="dropdown"
//                 >
//                   ⋯
//                 </button>
//                 <ul className="dropdown-menu dropdown-menu-end">
//                   <li>
//                     <button
//                       className="dropdown-item text-danger"
//                       onClick={() => setShowDeleteModal(true)}
//                     >
//                       🗑️ Delete Task
//                     </button>
//                   </li>
//                 </ul>
//               </div>

//               <button
//                 type="button"
//                 className="btn-close"
//                 onClick={onHide}
//               ></button>
//             </div>
//           </div>

//           {/* Modal Body */}
//           <div className="modal-body">
//             <div className="row">
//               {/* Left Column: Task Description and Activity */}
//               <div className="col-lg-8">
//                 <div className="d-flex align-items-center mb-4">
//                   <h4 className="mb-0 me-3">{taskData.title}</h4>
//                   <div className="position-relative" ref={addMenuRef}>
//                     <button
//                       className="btn btn-outline-secondary btn-sm"
//                       onClick={() => setShowAddMenu(!showAddMenu)}
//                       style={{ width: "32px", height: "32px" }}
//                     >
//                       +
//                     </button>

//                     {showAddMenu && (
//                       <div
//                         className="dropdown-menu show position-absolute"
//                         style={{
//                           top: "100%",
//                           left: 0,
//                           zIndex: 1050,
//                           minWidth: "250px",
//                         }}
//                       >
//                         <div className="px-3 py-2">
//                           <div className="input-group input-group-sm mb-2">
//                             <span className="input-group-text bg-transparent border-0">
//                               🔍
//                             </span>
//                             <input
//                               type="text"
//                               className="form-control border-0"
//                               placeholder="Find menu item"
//                               style={{ fontSize: "12px" }}
//                             />
//                           </div>
//                         </div>
//                         <div className="dropdown-divider"></div>
//                         {addMenuItems.map((item, index) => (
//                           <button
//                             key={index}
//                             className="dropdown-item d-flex align-items-center py-2"
//                             onClick={item.action}
//                           >
//                             <span className="me-2">{item.icon}</span>
//                             <span className="flex-grow-1">{item.text}</span>
//                             {item.shortcut && (
//                               <span className="text-muted small">
//                                 {item.shortcut}
//                               </span>
//                             )}
//                             {item.hasArrow && (
//                               <span className="text-muted">›</span>
//                             )}
//                           </button>
//                         ))}
//                         <div className="dropdown-divider"></div>
//                         <div className="px-3 py-2">
//                           <div className="small text-muted mb-2">
//                             Recommended for you
//                           </div>
//                           <button className="dropdown-item d-flex align-items-center py-2">
//                             <span className="me-2">📹</span>
//                             <span className="flex-grow-1">Video</span>
//                             <span className="badge bg-primary text-white small">
//                               TRY
//                             </span>
//                           </button>
//                         </div>
//                       </div>
//                     )}
//                   </div>
//                 </div>

//                 {/* Description Editor */}
//                 <div className="mb-4">
//                   <div className="d-flex justify-content-between align-items-center mb-3">
//                     <h6 className="mb-0">Description</h6>
//                   </div>

//                   <div className="border rounded p-3 mb-3">
//                     <textarea
//                       className="form-control border-0 p-0"
//                       rows="4"
//                       value={description}
//                       onChange={(e) => setDescription(e.target.value)}
//                       placeholder="Add a description..."
//                       style={{ resize: "none", fontSize: "14px" }}
//                     />
//                   </div>
//                 </div>

//                 {/* Subtasks Section */}
//                 <div className="mb-4">
//                   <div className="d-flex justify-content-between align-items-center mb-3">
//                     <h6 className="mb-0">Subtasks</h6>
//                     <button
//                       className="btn btn-sm btn-outline-secondary"
//                       onClick={() => setShowSubtaskInput(true)}
//                     >
//                       +
//                     </button>
//                   </div>

//                   {/* Existing Subtasks */}
//                   {fetchedSubtasks.map((subtask) => {
//                     console.log("Rendering subtask:", subtask); // Log each subtask

//                     return (
//                       <div
//                         key={subtask._id}
//                         className="d-flex align-items-center mb-2"
//                       >
//                         <input
//                           type="checkbox"
//                           className="form-check-input me-2"
//                           checked={subtask.status === "done"} // assuming "done" means completed
//                           onChange={(e) => {
//                             const updated = fetchedSubtasks.map((s) =>
//                               s._id === subtask._id
//                                 ? {
//                                     ...s,
//                                     status: e.target.checked ? "done" : "todo",
//                                   }
//                                 : s
//                             );
//                             console.log("Updated subtasks:", updated); // Log updated list
//                             setFetchedSubtasks(updated);
//                             // Optional: call API here to update subtask status
//                           }}
//                         />
//                         <span
//                           className={
//                             subtask.status === "done"
//                               ? "text-decoration-line-through text-muted"
//                               : ""
//                           }
//                         >
//                           {subtask.name}
//                         </span>
//                       </div>
//                     );
//                   })}

//                   {/* Subtask Input */}
//                   {showSubtaskInput && (
//                     <div className="d-flex align-items-center mb-3 w-100">
//                       {/* Type Dropdown */}
//                       <select
//                         className="form-select me-2"
//                         style={{ maxWidth: "150px" }}
//                         value={subtaskType}
//                         onChange={(e) => setSubtaskType(e.target.value)}
//                       >
//                         <option value="task">Task</option>
//                         <option value="bug">Bug</option>
//                         <option value="story">Story</option>
//                         <option value="epic">Epic</option>
//                         <option value="spike">Spike</option>
//                       </select>

//                       {/* Title Input */}
//                       <div className="flex-grow-1">
//                         <input
//                           type="text"
//                           className="form-control"
//                           placeholder="What needs to be done?"
//                           value={subtaskTitle}
//                           onChange={(e) => setSubtaskTitle(e.target.value)}
//                           onKeyDown={(e) => {
//                             if (e.key === "Enter") {
//                               handleSubtaskSubmit();
//                             } else if (e.key === "Escape") {
//                               handleSubtaskCancel();
//                             }
//                           }}
//                           autoFocus
//                         />
//                       </div>

//                       {/* Save/Cancel Buttons */}
//                       <button
//                         className="btn btn-sm btn-primary ms-2"
//                         onClick={handleSubtaskSubmit}
//                       >
//                         ✓
//                       </button>
//                       <button
//                         className="btn btn-sm btn-outline-secondary ms-1"
//                         onClick={handleSubtaskCancel}
//                       >
//                         ✕
//                       </button>
//                     </div>
//                   )}
//                 </div>

//                 {/* Activity Section */}
//                 <div>
//                   <h6 className="mb-3">Activity</h6>
//                   <ul className="nav nav-tabs mb-3">
//                     {["All", "Comments", "History", "Work log"].map((tab) => (
//                       <li className="nav-item" key={tab}>
//                         <button
//                           className={`nav-link ${
//                             activeTab === tab ? "active" : ""
//                           }`}
//                           onClick={() => setActiveTab(tab)}
//                         >
//                           {tab}
//                         </button>
//                       </li>
//                     ))}
//                     <li className="nav-item ms-auto">
//                       <button className="btn btn-sm btn-outline-secondary">
//                         ⚙
//                       </button>
//                     </li>
//                   </ul>

//                   <div className="d-flex mb-3">
//                     <div
//                       className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center me-3"
//                       style={{ width: "32px", height: "32px" }}
//                     >
//                       <span className="small fw-bold">PH</span>
//                     </div>
//                     <input
//                       type="text"
//                       className="form-control"
//                       placeholder="Add a comment..."
//                     />
//                   </div>

//                   <div className="d-flex gap-2 mb-3">
//                     {quickReactions.map((r, i) => (
//                       <button
//                         key={i}
//                         className="btn btn-sm btn-outline-secondary"
//                       >
//                         {r.emoji} {r.text}
//                       </button>
//                     ))}
//                   </div>
//                 </div>
//               </div>

//               {/* Right Column: Task Metadata Fields */}
//               <div className="col-lg-4">
//                 <div className="card border-0">
//                   <div className="card-body p-0">
//                     <div className="mb-4">
//                       <h6 className="mb-3">Details</h6>

//                       {/* Status Dropdown */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Status</strong>
//                         </div>
//                         <div className="col-8">
//                           <select
//                             className="form-select"
//                             value={taskData.status || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 status: e.target.value,
//                               }))
//                             }
//                           >
//                             <option value="todo">To Do</option>
//                             <option value="in_progress">In Progress</option>
//                             <option value="in_review">In Review</option>
//                             <option value="done">Done</option>
//                           </select>
//                         </div>
//                       </div>

//                       {/* Assignee */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Assignee</strong>
//                         </div>
//                         <div className="col-8">
//                           <input
//                             type="text"
//                             className="form-control"
//                             value={taskData.assignee || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 assignee: e.target.value,
//                               }))
//                             }
//                           />
//                         </div>
//                       </div>

//                       {/* Labels */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Labels</strong>
//                         </div>
//                         <div className="col-8">
//                           <input
//                             type="text"
//                             className="form-control"
//                             value={taskData.labels || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 labels: e.target.value,
//                               }))
//                             }
//                           />
//                         </div>
//                       </div>

//                       {/* Parent */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Parent</strong>
//                         </div>
//                         <div className="col-8">
//                           <input
//                             type="text"
//                             className="form-control"
//                             value={taskData.parent || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 parent: e.target.value,
//                               }))
//                             }
//                           />
//                         </div>
//                       </div>

//                       {/* Team */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Team</strong>
//                         </div>
//                         <div className="col-8">
//                           <input
//                             type="text"
//                             className="form-control"
//                             value={taskData.team || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 team: e.target.value,
//                               }))
//                             }
//                           />
//                         </div>
//                       </div>

//                       {/* Sprint */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Sprint</strong>
//                         </div>
//                         <div className="col-8">
//                           <input
//                             type="text"
//                             className="form-control"
//                             value={taskData.sprint || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 sprint: e.target.value,
//                               }))
//                             }
//                           />
//                         </div>
//                       </div>

//                       {/* Story Points */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Story point estimate</strong>
//                         </div>
//                         <div className="col-8">
//                           <input
//                             type="number"
//                             className="form-control"
//                             value={taskData.storyPoints || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 storyPoints: e.target.value,
//                               }))
//                             }
//                           />
//                         </div>
//                       </div>

//                       {/* Priority Dropdown */}
//                       <div className="row mb-3">
//                         <div className="col-4">
//                           <strong>Priority</strong>
//                         </div>
//                         <div className="col-8">
//                           <select
//                             className="form-select"
//                             value={taskData.priority?.toLowerCase() || ""} // ✅ match option value
//                             onChange={(e) => {
//                               const selected = e.target.value;
//                               const capitalized =
//                                 selected.charAt(0).toUpperCase() +
//                                 selected.slice(1);
//                               console.log(
//                                 "🔥 Priority changed to:",
//                                 capitalized
//                               );
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 priority: capitalized, // ✅ store capitalized value
//                               }));
//                             }}
//                           >
//                             <option value="" disabled>
//                               Select priority
//                             </option>
//                             <option value="low">Low</option>
//                             <option value="medium">Medium</option>
//                             <option value="high">High</option>
//                             <option value="critical">Critical</option>
//                           </select>
//                         </div>
//                       </div>
//                       {/*changed priority dropdown to reflct values on hange and send first letter of priority as capital*/}
//                       {/* Reporter */}
//                       <div className="row mb-4">
//                         <div className="col-4">
//                           <strong>Reporter</strong>
//                         </div>
//                         <div className="col-8">
//                           <input
//                             type="text"
//                             className="form-control"
//                             value={taskData.reporter || ""}
//                             onChange={(e) =>
//                               setTaskData((prev) => ({
//                                 ...prev,
//                                 reporter: e.target.value,
//                               }))
//                             }
//                           />
//                         </div>
//                       </div>
//                     </div>

//                     {/* Footer Info */}
//                     <div className="text-muted small px-3 pb-3">
//                       <div>Created: 3 hours ago</div>
//                       <div>Updated: 1 second ago</div>
//                       <div>Resolved: 1 second ago</div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* Save/Cancel Buttons */}
//             <div className="d-flex gap-2 mt-4">
//               <button
//                 className="btn btn-primary"
//                 onClick={handleSave}
//                 disabled={loading}
//               >
//                 {loading ? "Saving..." : "Save"}
//               </button>
//               <button className="btn btn-outline-secondary" onClick={onHide}>
//                 Cancel
//               </button>
//             </div>
//             {showDeleteModal && (
//               <div
//                 className="modal show d-block"
//                 tabIndex="-1"
//                 style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
//               >
//                 <div className="modal-dialog">
//                   <div className="modal-content">
//                     <div className="modal-header">
//                       <h5 className="modal-title">Confirm Delete</h5>
//                       <button
//                         type="button"
//                         className="btn-close"
//                         onClick={() => setShowDeleteModal(false)}
//                       ></button>
//                     </div>
//                     <div className="modal-body">
//                       <p>Are you sure you want to delete this task?</p>
//                     </div>
//                     <div className="modal-footer">
//                       <button
//                         className="btn btn-secondary"
//                         onClick={() => setShowDeleteModal(false)}
//                       >
//                         Cancel
//                       </button>
//                       <button
//                         className="btn btn-danger"
//                         onClick={handleDeleteTask}
//                       >
//                         Yes, Delete
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//     </>
//   );
// };

// export default SingleTaskModal;
import React, { useState, useEffect, useRef } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const SingleTaskModal = ({ show, onHide, taskId, onTaskDelete }) => {
  const [activeTab, setActiveTab] = useState("Comments");
  const [description, setDescription] = useState("");
  const [taskName, setTaskName] = useState("");
  const [isEditingName, setIsEditingName] = useState(false);
  const [loading, setLoading] = useState(false);
  const [taskData, setTaskData] = useState({
    taskCode: "TSK-711",
    name: "Sample Task",
    status: "todo",
    priority: "Medium",
    assignee: "",
    labels: "sample",
    parent: "",
    team: "",
    sprint: "",
    storyPoints: "1",
    reporter: "",
    description: "You can track tasks here without sprints."
  });
  const [showAddMenu, setShowAddMenu] = useState(false);
  const [showSubtaskInput, setShowSubtaskInput] = useState(false);
  const [subtaskTitle, setSubtaskTitle] = useState("");
  const [subtaskType, setSubtaskType] = useState("task");
  const [fetchedSubtasks, setFetchedSubtasks] = useState([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [subtasks, setSubtasks] = useState([]);
  const [comment, setComment] = useState("");
  
  const addMenuRef = useRef(null);
  const nameInputRef = useRef(null);

  // Initialize data
  useEffect(() => {
    if (taskData) {
      setTaskName(taskData.name);
      setDescription(taskData.description);
    }
  }, [taskData]);

  // Focus on name input when editing
  useEffect(() => {
    if (isEditingName && nameInputRef.current) {
      nameInputRef.current.focus();
      nameInputRef.current.select();
    }
  }, [isEditingName]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (addMenuRef.current && !addMenuRef.current.contains(event.target)) {
        setShowAddMenu(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDeleteTask = async () => {
    try {
      setDeleting(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setShowDeleteModal(false);
      onHide();
      if (onTaskDelete && typeof onTaskDelete === "function") {
        onTaskDelete(taskData._id, taskData.status);
      }
    } catch (error) {
      console.error("Failed to delete task");
    } finally {
      setDeleting(false);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      const updatedTask = { ...taskData, name: taskName, description };
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      setTaskData(updatedTask);
    } catch (error) {
      console.error("Update failed:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleNameSave = () => {
    setTaskData(prev => ({ ...prev, name: taskName }));
    setIsEditingName(false);
  };

  const handleNameCancel = () => {
    setTaskName(taskData.name);
    setIsEditingName(false);
  };

  const handleSubtaskSubmit = () => {
    if (subtaskTitle.trim()) {
      const newSubtask = {
        _id: Date.now(),
        name: subtaskTitle,
        status: "todo",
        type: subtaskType
      };
      setFetchedSubtasks([...fetchedSubtasks, newSubtask]);
      setSubtaskTitle("");
      setShowSubtaskInput(false);
    }
  };

  const handleSubtaskCancel = () => {
    setSubtaskTitle("");
    setShowSubtaskInput(false);
  };

  const handleCreateSubtask = () => {
    setShowAddMenu(false);
    setShowSubtaskInput(true);
  };

  const quickReactions = [
    { icon: "👍", text: "Looks good!" },
    { icon: "🤚", text: "Need help?" },
    { icon: "🔍", text: "Can you clarify...?" },
    { icon: "📝", text: "Add comment" },
  ];

  const addMenuItems = [
    { icon: "📋", text: "Create subtask", shortcut: "⌘C", action: handleCreateSubtask },
    { icon: "🔗", text: "Link work item", shortcut: "⌘K", action: () => console.log("Link work item") },
    { icon: "📎", text: "Add attachment", shortcut: "", action: () => console.log("Add attachment") },
    { icon: "🌐", text: "Add web link", shortcut: "", action: () => console.log("Add web link") },
    { icon: "💡", text: "Idea", shortcut: "", action: () => console.log("Idea"), hasArrow: true },
  ];

  const priorityColors = {
    Critical: "danger",
    High: "warning",
    Medium: "info",
    Low: "success"
  };

  const statusColors = {
    todo: "secondary",
    in_progress: "primary",
    in_review: "warning",
    done: "success"
  };

  if (!show) return null;

  return (
    <>
      {/* Loading Overlay */}
      {deleting && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
          style={{ backgroundColor: "rgba(255,255,255,0.8)", zIndex: 9999 }}
        >
          <div className="text-center">
            <div className="spinner-border text-danger mb-3" role="status">
              <span className="visually-hidden">Deleting...</span>
            </div>
            <p className="text-muted">Deleting task...</p>
          </div>
        </div>
      )}

      {/* Main Modal */}
      <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
        <div className="modal-dialog modal-xl modal-dialog-scrollable">
          <div className="modal-content">
            {/* Modal Header */}
            <div className="modal-header border-bottom py-3">
              <div className="d-flex align-items-center flex-wrap">
                <span className="badge bg-light text-dark me-2 mb-1">
                  <i className="fas fa-bolt me-1"></i>
                  {taskData.taskCode}
                </span>
                <span className="text-muted mx-2">/</span>
                <span className={`badge bg-${statusColors[taskData.status] || 'secondary'} text-white ms-2 mb-1`}>
                  <i className="fas fa-check-square me-1"></i>
                  {taskData.status?.replace('_', ' ').toUpperCase()}
                </span>
              </div>
              
              <div className="d-flex align-items-center ms-auto">
                <button className="btn btn-sm btn-outline-secondary me-2" title="Lock">
                  <i className="fas fa-lock"></i>
                </button>
                <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-2"
                     style={{ width: "32px", height: "32px" }}>
                  <span className="small fw-bold">1</span>
                </div>
                <button className="btn btn-sm btn-outline-secondary me-2" title="Share">
                  <i className="fas fa-share"></i>
                </button>
                
                <div className="dropdown">
                  <button className="btn btn-sm btn-outline-secondary me-2 dropdown-toggle" 
                          data-bs-toggle="dropdown" title="More options">
                    <i className="fas fa-ellipsis-v"></i>
                  </button>
                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <button className="dropdown-item text-danger" onClick={() => setShowDeleteModal(true)}>
                        <i className="fas fa-trash me-2"></i>Delete Task
                      </button>
                    </li>
                    <li><hr className="dropdown-divider" /></li>
                    <li>
                      <button className="dropdown-item">
                        <i className="fas fa-copy me-2"></i>Duplicate
                      </button>
                    </li>
                    <li>
                      <button className="dropdown-item">
                        <i className="fas fa-archive me-2"></i>Archive
                      </button>
                    </li>
                  </ul>
                </div>

                <button type="button" className="btn-close" onClick={onHide}></button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="modal-body p-4">
              <div className="row">
                {/* Left Column */}
                <div className="col-lg-8">
                  {/* Task Title */}
                  <div className="d-flex align-items-center mb-4">
                    {isEditingName ? (
                      <div className="d-flex align-items-center flex-grow-1">
                        <input
                          ref={nameInputRef}
                          type="text"
                          className="form-control form-control-lg border-0 p-0 me-3"
                          value={taskName}
                          onChange={(e) => setTaskName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") handleNameSave();
                            if (e.key === "Escape") handleNameCancel();
                          }}
                          style={{ fontSize: "1.5rem", fontWeight: "500" }}
                        />
                        <button className="btn btn-sm btn-success me-1" onClick={handleNameSave}>
                          <i className="fas fa-check"></i>
                        </button>
                        <button className="btn btn-sm btn-outline-secondary" onClick={handleNameCancel}>
                          <i className="fas fa-times"></i>
                        </button>
                      </div>
                    ) : (
                      <h4 className="mb-0 me-3 flex-grow-1" 
                          onClick={() => setIsEditingName(true)}
                          style={{ cursor: "pointer" }}
                          title="Click to edit">
                        {taskName}
                        <i className="fas fa-edit ms-2 text-muted" style={{ fontSize: "0.8rem" }}></i>
                      </h4>
                    )}
                    
                    <div className="position-relative" ref={addMenuRef}>
                      <button
                        className="btn btn-outline-primary btn-sm rounded-circle d-flex align-items-center justify-content-center"
                        onClick={() => setShowAddMenu(!showAddMenu)}
                        style={{ width: "36px", height: "36px" }}
                        title="Add items">
                        <i className="fas fa-plus"></i>
                      </button>

                      {showAddMenu && (
                        <div className="dropdown-menu show position-absolute shadow-lg border-0"
                             style={{ top: "100%", left: "-200px", zIndex: 1050, minWidth: "280px" }}>
                          <div className="p-3 border-bottom">
                            <div className="input-group input-group-sm">
                              <span className="input-group-text bg-light border-0">
                                <i className="fas fa-search text-muted"></i>
                              </span>
                              <input type="text" className="form-control border-0" 
                                     placeholder="Find menu item" />
                            </div>
                          </div>
                          
                          {addMenuItems.map((item, index) => (
                            <button key={index} className="dropdown-item d-flex align-items-center py-2 px-3"
                                    onClick={item.action}>
                              <span className="me-3">{item.icon}</span>
                              <span className="flex-grow-1">{item.text}</span>
                              {item.shortcut && (
                                <span className="text-muted small">{item.shortcut}</span>
                              )}
                              {item.hasArrow && <i className="fas fa-chevron-right text-muted"></i>}
                            </button>
                          ))}
                          
                          <div className="dropdown-divider"></div>
                          <div className="p-3">
                            <div className="small text-muted mb-2">Recommended for you</div>
                            <button className="dropdown-item d-flex align-items-center py-2 px-0">
                              <i className="fas fa-video me-3"></i>
                              <span className="flex-grow-1">Video</span>
                              <span className="badge bg-primary text-white small">TRY</span>
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Description */}
                  <div className="mb-4">
                    <div className="d-flex align-items-center mb-3">
                      <h6 className="mb-0 d-flex align-items-center">
                        <i className="fas fa-align-left me-2 text-muted"></i>
                        Description
                      </h6>
                    </div>
                    <div className="border rounded p-3 bg-light">
                      <textarea
                        className="form-control border-0 bg-transparent"
                        rows="4"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Add a description..."
                        style={{ resize: "vertical", minHeight: "100px" }}
                      />
                    </div>
                  </div>

                  {/* Subtasks */}
                  <div className="mb-4">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0 d-flex align-items-center">
                        <i className="fas fa-tasks me-2 text-muted"></i>
                        Subtasks
                        <span className="badge bg-secondary ms-2">{fetchedSubtasks.length}</span>
                      </h6>
                      <button className="btn btn-sm btn-outline-primary" 
                              onClick={() => setShowSubtaskInput(true)}>
                        <i className="fas fa-plus me-1"></i>Add
                      </button>
                    </div>

                    {/* Existing Subtasks */}
                    <div className="mb-3">
                      {fetchedSubtasks.map((subtask) => (
                        <div key={subtask._id} className="d-flex align-items-center mb-2 p-2 border rounded bg-light">
                          <input
                            type="checkbox"
                            className="form-check-input me-3"
                            checked={subtask.status === "done"}
                            onChange={(e) => {
                              const updated = fetchedSubtasks.map((s) =>
                                s._id === subtask._id
                                  ? { ...s, status: e.target.checked ? "done" : "todo" }
                                  : s
                              );
                              setFetchedSubtasks(updated);
                            }}
                          />
                          <span className={`badge bg-info text-white me-2 ${subtask.type || 'task'}`}>
                            {subtask.type || 'task'}
                          </span>
                          <span className={subtask.status === "done" ? "text-decoration-line-through text-muted" : ""}>
                            {subtask.name}
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Add Subtask Input */}
                    {showSubtaskInput && (
                      <div className="border rounded p-3 mb-3 bg-light">
                        <div className="row g-2">
                          <div className="col-md-3">
                            <select className="form-select form-select-sm" 
                                    value={subtaskType} 
                                    onChange={(e) => setSubtaskType(e.target.value)}>
                              <option value="task">Task</option>
                              <option value="bug">Bug</option>
                              <option value="story">Story</option>
                              <option value="epic">Epic</option>
                              <option value="spike">Spike</option>
                            </select>
                          </div>
                          <div className="col-md-7">
                            <input
                              type="text"
                              className="form-control form-control-sm"
                              placeholder="What needs to be done?"
                              value={subtaskTitle}
                              onChange={(e) => setSubtaskTitle(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === "Enter") handleSubtaskSubmit();
                                if (e.key === "Escape") handleSubtaskCancel();
                              }}
                              autoFocus
                            />
                          </div>
                          <div className="col-md-2">
                            <div className="d-flex gap-1">
                              <button className="btn btn-sm btn-success" onClick={handleSubtaskSubmit}>
                                <i className="fas fa-check"></i>
                              </button>
                              <button className="btn btn-sm btn-outline-secondary" onClick={handleSubtaskCancel}>
                                <i className="fas fa-times"></i>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Activity Section */}
                  <div>
                    <h6 className="mb-3 d-flex align-items-center">
                      <i className="fas fa-comments me-2 text-muted"></i>
                      Activity
                    </h6>
                    
                    <ul className="nav nav-tabs mb-3">
                      {["All", "Comments", "History", "Work log"].map((tab) => (
                        <li className="nav-item" key={tab}>
                          <button className={`nav-link ${activeTab === tab ? "active" : ""}`}
                                  onClick={() => setActiveTab(tab)}>
                            {tab}
                          </button>
                        </li>
                      ))}
                      <li className="nav-item ms-auto">
                        <button className="btn btn-sm btn-outline-secondary">
                          <i className="fas fa-cog"></i>
                        </button>
                      </li>
                    </ul>

                    {/* Comment Input */}
                    <div className="d-flex mb-3">
                      <div className="bg-danger text-white rounded-circle d-flex align-items-center justify-content-center me-3"
                           style={{ width: "40px", height: "40px", minWidth: "40px" }}>
                        <span className="small fw-bold">PH</span>
                      </div>
                      <div className="flex-grow-1">
                        <textarea
                          className="form-control"
                          rows="3"
                          value={comment}
                          onChange={(e) => setComment(e.target.value)}
                          placeholder="Add a comment..."
                        />
                        <div className="d-flex justify-content-between mt-2">
                          <div className="d-flex gap-2">
                            {quickReactions.map((r, i) => (
                              <button key={i} className="btn btn-sm btn-outline-secondary">
                                {r.icon} {r.text}
                              </button>
                            ))}
                          </div>
                          <button className="btn btn-sm btn-primary" disabled={!comment.trim()}>
                            <i className="fas fa-paper-plane me-1"></i>Comment
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column - Details */}
                <div className="col-lg-4">
                  <div className="card border-0 shadow-sm">
                    <div className="card-header bg-light border-0">
                      <h6 className="mb-0 d-flex align-items-center">
                        <i className="fas fa-info-circle me-2 text-muted"></i>
                        Details
                      </h6>
                    </div>
                    <div className="card-body">
                      {/* Status */}
                      <div className="row mb-3">
                        <div className="col-4">
                          <small className="text-muted fw-bold">Status</small>
                        </div>
                        <div className="col-8">
                          <select className="form-select form-select-sm"
                                  value={taskData.status || ""}
                                  onChange={(e) => setTaskData(prev => ({ ...prev, status: e.target.value }))}>
                            <option value="todo">To Do</option>
                            <option value="in_progress">In Progress</option>
                            <option value="in_review">In Review</option>
                            <option value="done">Done</option>
                          </select>
                        </div>
                      </div>

                      {/* Priority */}
                      <div className="row mb-3">
                        <div className="col-4">
                          <small className="text-muted fw-bold">Priority</small>
                        </div>
                        <div className="col-8">
                          <select className="form-select form-select-sm"
                                  value={taskData.priority || ""}
                                  onChange={(e) => setTaskData(prev => ({ ...prev, priority: e.target.value }))}>
                            <option value="Low">Low</option>
                            <option value="Medium">Medium</option>
                            <option value="High">High</option>
                            <option value="Critical">Critical</option>
                          </select>
                        </div>
                      </div>

                      {/* Assignee */}
                      <div className="row mb-3">
                        <div className="col-4">
                          <small className="text-muted fw-bold">Assignee</small>
                        </div>
                        <div className="col-8">
                          <input type="text" className="form-control form-control-sm"
                                 value={taskData.assignee || ""}
                                 onChange={(e) => setTaskData(prev => ({ ...prev, assignee: e.target.value }))}
                                 placeholder="Unassigned" />
                        </div>
                      </div>

                      {/* Labels */}
                      <div className="row mb-3">
                        <div className="col-4">
                          <small className="text-muted fw-bold">Labels</small>
                        </div>
                        <div className="col-8">
                          <input type="text" className="form-control form-control-sm"
                                 value={taskData.labels || ""}
                                 onChange={(e) => setTaskData(prev => ({ ...prev, labels: e.target.value }))}
                                 placeholder="Add labels" />
                        </div>
                      </div>

                      {/* Sprint */}
                      <div className="row mb-3">
                        <div className="col-4">
                          <small className="text-muted fw-bold">Sprint</small>
                        </div>
                        <div className="col-8">
                          <input type="text" className="form-control form-control-sm"
                                 value={taskData.sprint || ""}
                                 onChange={(e) => setTaskData(prev => ({ ...prev, sprint: e.target.value }))}
                                 placeholder="No sprint" />
                        </div>
                      </div>

                      {/* Story Points */}
                      <div className="row mb-3">
                        <div className="col-4">
                          <small className="text-muted fw-bold">Story Points</small>
                        </div>
                        <div className="col-8">
                          <input type="number" className="form-control form-control-sm"
                                 value={taskData.storyPoints || ""}
                                 onChange={(e) => setTaskData(prev => ({ ...prev, storyPoints: e.target.value }))}
                                 placeholder="0" />
                        </div>
                      </div>

                      {/* Reporter */}
                      <div className="row mb-4">
                        <div className="col-4">
                          <small className="text-muted fw-bold">Reporter</small>
                        </div>
                        <div className="col-8">
                          <input type="text" className="form-control form-control-sm"
                                 value={taskData.reporter || ""}
                                 onChange={(e) => setTaskData(prev => ({ ...prev, reporter: e.target.value }))}
                                 placeholder="Unassigned" />
                        </div>
                      </div>

                      {/* Timestamps */}
                      <div className="border-top pt-3">
                        <div className="small text-muted">
                          <div className="d-flex justify-content-between mb-1">
                            <span>Created:</span>
                            <span>3 hours ago</span>
                          </div>
                          <div className="d-flex justify-content-between mb-1">
                            <span>Updated:</span>
                            <span>1 second ago</span>
                          </div>
                          <div className="d-flex justify-content-between">
                            <span>Resolved:</span>
                            <span>1 second ago</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer border-top py-3">
              <button className="btn btn-primary" onClick={handleSave} disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                    Saving...
                  </>
                ) : (
                  <>
                    <i className="fas fa-save me-2"></i>Save
                  </>
                )}
              </button>
              <button className="btn btn-outline-secondary" onClick={onHide}>
                <i className="fas fa-times me-2"></i>Cancel
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title d-flex align-items-center">
                  <i className="fas fa-exclamation-triangle text-warning me-2"></i>
                  Confirm Delete
                </h5>
                <button type="button" className="btn-close" onClick={() => setShowDeleteModal(false)}></button>
              </div>
              <div className="modal-body">
                <p className="mb-3">Are you sure you want to delete this task?</p>
                <div className="alert alert-warning">
                  <i className="fas fa-info-circle me-2"></i>
                  This action cannot be undone. All subtasks and comments will be permanently deleted.
                </div>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setShowDeleteModal(false)}>
                  <i className="fas fa-times me-2"></i>Cancel
                </button>
                <button className="btn btn-danger" onClick={handleDeleteTask}>
                  <i className="fas fa-trash me-2"></i>Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SingleTaskModal;