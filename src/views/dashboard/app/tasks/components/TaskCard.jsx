// // import React, { useState, useEffect } from "react";
// // import SingleTaskModal from "../getTaskModal";
// // import { getTaskById ,updateTaskStatus} from "../../Hook/taskHooks";
// // import { Dropdown } from "react-bootstrap";
// // const TaskCard = ({ task }) => {
// //   const taskId = task._id; //fetched from props passed by parent
// //   const statusOptions = ["todo", "in_review", "in_progress", "done"];

// //   const [showModal, setShowModal] = useState(false);
// //   const [loading, setLoading] = useState(false);

// //   if (loading) return <div className="modal show d-block">Loading task...</div>;

// //   const handleCardClick = () => {
// //     setShowModal(true);
// //   }; //to show a particular task modal
// //   const handleStatusChange = async (newStatus) => {
// //   try {
// //     // Optimistically update UI (optional)
// //     // Optionally add API call here to update status
// //     console.log(`Status changed to ${newStatus} for task ${taskId}`);
// //      await updateTaskStatus(taskId, newStatus);
// //   } catch (err) {
// //     console.error("Failed to change task status", err);
// //   }
// // };

// //   const handleCloseModal = () => {
// //     setShowModal(false);
// //   }; //to close a particular task modal
// //   const getPriorityColor = (priority) => {
// //     switch (priority) {
// //       case "High":
// //         return "#ff6b6b";
// //       case "Medium":
// //         return "#ffa726";
// //       case "Low":
// //         return "#4caf50";
// //       default:
// //         return "#9e9e9e";
// //     }
// //   };
// //   const getStatusColor = (status) => {
// //     if (status.includes("done")) return "#4caf50";
// //     if (status.includes("In_progress")) return "#ff9800";
// //     if (status.includes("todo")) return "#2196f3";
// //     if (status.includes("inreview")) return "#e91e63";
// //     return "#757575";
// //   };

// //   return (
// //     <>
// //       <div
// //         className="card mb-3 shadow-sm border-0"
// //         style={{
// //           borderRadius: "8px",
// //           backgroundColor: "white",
// //           cursor: "pointer",
// //         }}
// //         onClick={handleCardClick}
// //       >
// //         <div className="card-body p-3">
// //           {/* Task Code */}
// //           {task.taskCode && (
// //             <div
// //               className="fw-bold text-dark mb-2"
// //               style={{ fontSize: "0.85rem" }}
// //             >
// //               {task.taskCode}
// //             </div>
// //           )}

// //           {/* Task Name Badge */}

// // {/* Task Name Badge and 3-dot menu */}
// // <div className="d-flex justify-content-between align-items-start mb-2">
// //   <span
// //     className="badge text-white py-1 m-0 p-1"
// //     style={{
// //       backgroundColor: getPriorityColor(task.priority),
// //       fontSize: "0.75rem",
// //       fontWeight: "600",
// //       maxWidth: "100%",
// //       wordWrap: "break-word",
// //       marginLeft: 0,
// //     }}
// //   >
// //     {task.name}
// //   </span>

// //   {/* 3-dot dropdown */}
// //   <Dropdown>
// //     <Dropdown.Toggle
// //       variant="light"
// //       size="sm"
// //       className="border-0 shadow-none text-muted"
// //       style={{ fontSize: "1rem", lineHeight: "1", padding: "0 6px" }}
// //     >
// //       ⋯
// //     </Dropdown.Toggle>

// //     <Dropdown.Menu>
// //       {statusOptions.map((status) => (
// //         <Dropdown.Item
// //           key={status}
// //           onClick={() => handleStatusChange(status)}
// //         >
// //           {status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
// //         </Dropdown.Item>
// //       ))}
// //     </Dropdown.Menu>
// //   </Dropdown>
// // </div>

// //           {/* Description */}
// //           <p
// //             className="card-text text-muted mb-3"
// //             style={{ fontSize: "0.85rem", lineHeight: "1.4" }}
// //           >
// //             {task.description}
// //           </p>

// //           {/* Footer: Status + Assignees */}
// //           <div className="d-flex justify-content-between align-items-center">
// //             {/* Status dot and text */}
// //             <div className="d-flex align-items-center">
// //               <div
// //                 className="rounded-circle me-2"
// //                 style={{
// //                   width: "8px",
// //                   height: "8px",
// //                   backgroundColor: getStatusColor(task.status),
// //                 }}
// //               ></div>
// //               <small className="text-muted text-capitalize">
// //                 {task.status}
// //               </small>
// //             </div>

// //             {/* Assignees */}
// //             <div className="d-flex">
// //               {(task.assignees || []).map((assignee, index) => (
// //                 <div
// //                   key={index}
// //                   className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white"
// //                   style={{
// //                     width: "24px",
// //                     height: "24px",
// //                     fontSize: "0.7rem",
// //                     marginLeft: index > 0 ? "-8px" : "0",
// //                     border: "2px solid white",
// //                     zIndex: (task.assignees?.length || 0) - index,
// //                   }}
// //                 >
// //                   {assignee?.charAt(0)?.toUpperCase() || "?"}
// //                 </div>
// //               ))}
// //             </div>
// //           </div>
// //         </div>
// //       </div>

// //       {/* Modal */}
// //       {showModal && (
// //         <SingleTaskModal
// //           show={showModal}
// //           onHide={handleCloseModal}
// //           taskId={taskId} // pass the task to the modal
// //         />
// //       )}
// //     </>
// //   );
// // };

// // export default TaskCard;
// import React, { useState } from "react";
// import SingleTaskModal from "../getTaskModal";
// import { updateTaskStatus } from "../../Hook/taskHooks";
// import { Dropdown } from "react-bootstrap";

// const TaskCard = ({ task,boardId,columnkey,onStatusChange }) => {
//     console.log(task, "boardId in props")
//   const taskId = task._id;
//   console.log(taskId)
//   const statusOptions = ["todo", "in_review", "in_progress", "done"];

//   const [showModal, setShowModal] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const handleCardClick = () => setShowModal(true);
//   const handleCloseModal = () => setShowModal(false);

// //  const statusOrder = {
// //   todo: 0,
// //   in_review: 1,
// //   in_progress: 2,
// //   done: 3,
// // };

//  const handleStatusChange = async (newStatus) => {
//   try {
//     const from = statusOrder[columnKey]; // ✅ use current column from parent
//     const to = statusOrder[newStatus];

//     if (from === to) return;

//     const payload = {
//       boardId: boardId,
//       from,
//       to,
//     };

//     console.log("Sending status update payload:", payload);
//     await updateTaskStatus(payload, task._id);

//     onStatusChange(task._id, columnKey, newStatus); // ⬅️ use columnKey instead of task.status
//   } catch (err) {
//     console.error("Failed to change task status", err);
//   }
// };

//   const getPriorityColor = (priority) => {
//     switch (priority) {
//       case "High":
//         return "#ff6b6b";
//       case "Medium":
//         return "#ffa726";
//       case "Low":
//         return "#4caf50";
//       default:
//         return "#9e9e9e";
//     }
//   };

//   const getStatusColor = (status) => {
//     if (status.includes("done")) return "#4caf50";
//     if (status.includes("in_progress")) return "#ff9800";
//     if (status.includes("todo")) return "#2196f3";
//     if (status.includes("in_review")) return "#e91e63";
//     return "#757575";
//   };

//   return (
//     <>
//       <div
//         className="card mb-3 shadow-sm border-0"
//         style={{
//           borderRadius: "8px",
//           backgroundColor: "white",
//           cursor: "pointer",
//         }}
//         onClick={handleCardClick}
//       >
//         <div className="card-body p-3">

//           {/* Task Code + 3-dot dropdown */}
//           <div className="d-flex justify-content-between align-items-start mb-2">
//             <div
//               className="fw-bold text-dark"
//               style={{ fontSize: "0.85rem" }}
//             >
//               {task.taskCode}
//             </div>

//             {/* Dropdown */}
//             <Dropdown
//               onClick={(e) => e.stopPropagation()}
//               className="ms-auto"
//             >
//               <Dropdown.Toggle
//                 variant="light"
//                 size="sm"
//                 className="border-0 shadow-none text-muted"
//                 style={{ fontSize: "1rem", lineHeight: "1", padding: "0 6px" }}
//               >
//                 ⋯
//               </Dropdown.Toggle>

//               <Dropdown.Menu>
//                 {statusOptions.map((status) => (
//                   <Dropdown.Item
//                     key={status}
//                     onClick={() => handleStatusChange(status)}
//                   >
//                     {status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())}
//                   </Dropdown.Item>
//                 ))}
//               </Dropdown.Menu>
//             </Dropdown>
//           </div>

//           {/* Task Name Badge */}
//           <div className="d-flex justify-content-between align-items-start mb-2">
//             <span
//               className="badge text-white py-1 m-0 p-1"
//               style={{
//                 backgroundColor: getPriorityColor(task.priority),
//                 fontSize: "0.75rem",
//                 fontWeight: "600",
//                 maxWidth: "100%",
//                 wordWrap: "break-word",
//                 marginLeft: 0,
//               }}
//             >
//               {task.name}
//             </span>
//           </div>

//           {/* Description */}
//           <p
//             className="card-text text-muted mb-3"
//             style={{ fontSize: "0.85rem", lineHeight: "1.4" }}
//           >
//             {task.description}
//           </p>

//           {/* Footer: Status + Assignees */}
//           <div className="d-flex justify-content-between align-items-center">
//             {/* Status Dot + Text */}
//             <div className="d-flex align-items-center">
//               <div
//                 className="rounded-circle me-2"
//                 style={{
//                   width: "8px",
//                   height: "8px",
//                   backgroundColor: getStatusColor(task.status),
//                 }}
//               ></div>
//               <small className="text-muted text-capitalize">
//                 {task.status}
//               </small>
//             </div>

//             {/* Assignees */}
//             <div className="d-flex">
//               {(task.assignees || []).map((assignee, index) => (
//                 <div
//                   key={index}
//                   className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white"
//                   style={{
//                     width: "24px",
//                     height: "24px",
//                     fontSize: "0.7rem",
//                     marginLeft: index > 0 ? "-8px" : "0",
//                     border: "2px solid white",
//                     zIndex: (task.assignees?.length || 0) - index,
//                   }}
//                 >
//                   {assignee?.charAt(0)?.toUpperCase() || "?"}
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modal */}
//       {showModal && (
//         <SingleTaskModal
//           show={showModal}
//           onHide={handleCloseModal}
//           taskId={taskId}
//         />
//       )}
//     </>
//   );
// };

// export default TaskCard;
import React, { useState } from "react";
import SingleTaskModal from "../getTaskModal";
import { updateTaskStatus } from "../../Hook/taskHooks";
import { Dropdown } from "react-bootstrap";

const TaskCard = ({
  task,
  boardId,
  columnKey,
  statusOptions, //recieved updated status names form here
  onStatusChange,
  onTaskDelete
}) => {
  const taskId = task._id;
  // const statusOptions = ["todo", "in_review", "in_progress", "done"];
  const dynamicStatusOptions = statusOptions || [];
  const [showModal, setShowModal] = useState(false);

  const statusOrder = dynamicStatusOptions.reduce((acc, col, index) => {
    acc[col.key] = col.order;
    return acc;
  }, {}); //mapped the status according to updated column name to remove rigidness in status names

  const handleStatusChange = async (newStatus) => {
    try {
      const from = statusOrder[columnKey];
      const to = statusOrder[newStatus];

      if (from === to) return;

      const payload = { boardId, from, to };
      await updateTaskStatus(payload, taskId);
      onStatusChange(taskId, columnKey, newStatus);
    } catch (err) {
      console.error("Failed to change task status", err);
    }
  };
//updated handle status change to instanlty reflect changes
  const getPriorityColor = (priority) => {
    switch (priority) {
      case "High":
        return "#ff6b6b";
      case "Medium":
        return "#ffa726";
      case "Low":
        return "#4caf50";
      default:
        return "#9e9e9e";
    }
  };

  const getStatusColor = (status) => {
    if (status.includes("done")) return "#4caf50";
    if (status.includes("in_progress")) return "#ff9800";
    if (status.includes("todo")) return "#2196f3";
    if (status.includes("in_review")) return "#e91e63";
    return "#757575";
  };

  return (
    <>
      <div
        className="card mb-3 shadow-sm border-0"
        style={{
          borderRadius: "8px",
          backgroundColor: "white",
          cursor: "pointer",
        }}
        onClick={() => setShowModal(true)}
      >
        <div className="card-body p-3">
          <div className="d-flex justify-content-between align-items-start mb-2">
            <div className="fw-bold text-dark" style={{ fontSize: "0.85rem" }}>
              {task.taskCode}
            </div>
            <Dropdown onClick={(e) => e.stopPropagation()} className="ms-auto">
              <Dropdown.Toggle
                variant="light"
                size="sm"
                className="border-0 shadow-none text-muted"
                style={{ fontSize: "1rem", padding: "0 6px" }}
              >
                ⋯
              </Dropdown.Toggle>
              <Dropdown.Menu>
                {dynamicStatusOptions.map((col) => (
                  <Dropdown.Item
                    key={col.key}
                    onClick={() => handleStatusChange(col.key)}
                  >
                    {col.name}
                  </Dropdown.Item>
                ))}
              </Dropdown.Menu>
            </Dropdown>
          </div>

          <div className="d-flex justify-content-between align-items-start mb-2">
            <span
              className="badge text-white py-1 m-0 p-1"
              style={{
                backgroundColor: getPriorityColor(task.priority),
                fontSize: "0.75rem",
                fontWeight: "600",
                maxWidth: "100%",
                wordWrap: "break-word",
              }}
            >
              {task.name}
            </span>
          </div>

          <p
            className="card-text text-muted mb-3"
            style={{ fontSize: "0.85rem" }}
          >
            {task.description}
          </p>

          <div className="d-flex justify-content-between align-items-center">
            <div className="d-flex align-items-center">
              <div
                className="rounded-circle me-2"
                style={{
                  width: "8px",
                  height: "8px",
                  backgroundColor: getStatusColor(columnKey),
                }}
              ></div>
              <small className="text-muted text-capitalize">
                {columnKey.replace(/_/g, " ")}
              </small>
            </div>
            <div className="d-flex">
              {(task.assignees || []).map((assignee, index) => (
                <div
                  key={index}
                  className="rounded-circle bg-primary d-flex align-items-center justify-content-center text-white"
                  style={{
                    width: "24px",
                    height: "24px",
                    fontSize: "0.7rem",
                    marginLeft: index > 0 ? "-8px" : "0",
                    border: "2px solid white",
                    zIndex: (task.assignees?.length || 0) - index,
                  }}
                >
                  {assignee?.charAt(0)?.toUpperCase() || "?"}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {showModal && (
        <SingleTaskModal
          show={showModal}
          onHide={() => setShowModal(false)}
          taskId={taskId}
          onTaskDelete={onTaskDelete}
        />
      )}
    </>
  );
};

export default TaskCard;
