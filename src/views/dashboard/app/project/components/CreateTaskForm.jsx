// import React, { useState } from "react";
// import {
//   FaTimes,
//   FaCalendarAlt,
//   FaUpload,
//   FaUser,
// } from "react-icons/fa";

// const TaskModal = ({ isOpen, onClose }) => {
//   const [formData, setFormData] = useState({
//     project: "project 1 (KAN)",
//     workType: "Task",
//     status: "To Do",
//     summary: "",
//     description: "",
//     assignee: "Automatic",
//     labels: "",
//     parent: "",
//     dueDate: "",
//     team: "",
//     startDate: "",
//     reporter: "Pooja Harptani",
//     attachment: null,
//     linkedWorkItems: ["blocks", ""],
//     impediment: false,
//     createAnother: false,
//   });

//   const [errors, setErrors] = useState({});

//   const handleInputChange = (field, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [field]: value,
//     }));
//     if (errors[field]) {
//       setErrors((prev) => ({
//         ...prev,
//         [field]: "",
//       }));
//     }
//   };

//   const validateForm = () => {
//     const newErrors = {};
//     if (!formData.summary.trim()) newErrors.summary = "Summary is required";
//     setErrors(newErrors);
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (validateForm()) {
//       console.log("Form submitted:", formData);
//       if (!formData.createAnother) onClose();
//     }
//   };

//   const handleFileUpload = (e) => {
//     const file = e.target.files[0];
//     if (file) handleInputChange("attachment", file);
//   };

//   if (!isOpen) return null;

//   return (
//     <div
//       className="position-absolute top-100 start-0 mt-2 w-100 bg-white border rounded shadow z-10"
//       style={{ minWidth: "400px" }}
//     >
//       {/* Header */}
//       <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
//         <h5 className="mb-0">Create Task</h5>
//         <button onClick={onClose} className="btn btn-sm btn-light">
//           <FaTimes />
//         </button>
//       </div>

//       {/* Body */}
//       <div className="p-3" style={{ maxHeight: "60vh", overflowY: "auto" }}>
//         {/* Summary */}
//         <div className="mb-3">
//           <label className="form-label">
//             Summary <span className="text-danger">*</span>
//           </label>
//           <input
//             type="text"
//             className={`form-control ${
//               errors.summary ? "is-invalid" : ""
//             }`}
//             value={formData.summary}
//             onChange={(e) => handleInputChange("summary", e.target.value)}
//             placeholder="Enter task summary"
//           />
//           {errors.summary && (
//             <div className="invalid-feedback">{errors.summary}</div>
//           )}
//         </div>

//         {/* Due Date */}
//         <div className="mb-3">
//           <label className="form-label">Due Date</label>
//           <div className="position-relative">
//             <input
//               type="date"
//               className="form-control pe-4"
//               value={formData.dueDate}
//               onChange={(e) => handleInputChange("dueDate", e.target.value)}
//             />
//             <FaCalendarAlt className="position-absolute top-50 end-0 translate-middle-y me-3 text-muted" />
//           </div>
//         </div>

//         {/* Assignee */}
//         <div className="mb-3">
//           <label className="form-label">Assignee</label>
//           <div className="d-flex align-items-center gap-2 text-muted">
//             <FaUser /> {formData.assignee}
//           </div>
//         </div>

//         {/* File Upload */}
//         <div className="mb-3">
//           <label className="form-label">Attachment</label>
//           <div className="border border-2 border-dashed p-4 text-center rounded">
//             <FaUpload className="mb-2 text-muted" />
//             <p className="text-muted">
//               <strong>Drop files to attach</strong> or{" "}
//               <label className="text-primary" style={{ cursor: "pointer" }}>
//                 Browse
//                 <input
//                   type="file"
//                   onChange={handleFileUpload}
//                   hidden
//                 />
//               </label>
//             </p>
//           </div>
//         </div>
//       </div>

//       {/* Footer */}
//       <div className="d-flex justify-content-end gap-2 p-3 border-top bg-light">
//         <button className="btn btn-outline-secondary" onClick={onClose}>
//           Cancel
//         </button>
//         <button
//           className="btn btn-primary"
//           onClick={handleSubmit}
//           disabled={!formData.summary}
//         >
//           Create
//         </button>
//       </div>
//     </div>
//   );
// };

// export default TaskModal;
import React, { useState, useEffect } from "react";
import { FaTimes, FaUpload, FaUser } from "react-icons/fa";
import { SuccessToast, ErrorToast } from "../../../components/toast";
import { addNewTask } from "../../Hook/taskHooks";
import { getProjectMembers } from "../../Hook/projectHooks";
import { useParams } from "react-router-dom";

const TaskModal = ({ isOpen, onClose, columns }) => {
  console.log("props pass ",columns)
  const { projectId } = useParams();

  const [formData, setFormData] = useState({
    projectId: projectId,
    name: "",
    description: "",
    type: "task",
    status: "",
    priority: "Medium",
    storyPoints: 1,
    labels: [],
    assignee: "",
    reporter: "Pooja Harptani",
    attachment: null,
    linkedWorkItems: ["blocks", ""],
    impediment: false,
    createAnother: false,
  });

  const [errors, setErrors] = useState({});
  const [labelInput, setLabelInput] = useState("");
  const [projectMembers, setProjectMembers] = useState([]);

  const priorityEnum = ["Low", "Medium", "High", "Critical"];
  const typeOptions = ["task", "story", "bug", "epic"];

  // ⏬ Dynamically generated status options from columns prop
  const statusOptions = columns.map((col) => ({
    label: col.name,
    value: col.key,
  }));// changed value to key instead of name for corrrect matching

  useEffect(() => {
    if (!isOpen || !projectId) return;

    const fetchMembers = async () => {
      try {
        const res = await getProjectMembers(projectId);
        if (res?.data?.members) {
          setProjectMembers(res.data.members);
        }
      } catch (error) {
        console.error("Failed to fetch project members:", error);
      }
    };

    fetchMembers();
  }, [isOpen, projectId]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleAddLabel = () => {
    const label = labelInput.trim();
    if (label && !formData.labels.includes(label)) {
      setFormData((prev) => ({
        ...prev,
        labels: [...prev.labels, label],
      }));
      setLabelInput("");
    }
  };

  const handleRemoveLabel = (labelToRemove) => {
    setFormData((prev) => ({
      ...prev,
      labels: prev.labels.filter((label) => label !== labelToRemove),
    }));
  };

  const handleLabelKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddLabel();
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Task name is required.";
    if (!formData.type) newErrors.type = "Type is required.";
    if (!formData.status) newErrors.status = "Status is required.";
    if (!formData.priority || !priorityEnum.includes(formData.priority)) {
      newErrors.priority = "Valid priority is required.";
    }
    if (formData.storyPoints < 1)
      newErrors.storyPoints = "Story points must be at least 1.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      await addNewTask(formData);
      SuccessToast("Task created successfully!");
      if (!formData.createAnother) onClose();
      else {
        setFormData((prev) => ({
          ...prev,
          name: "",
          description: "",
          labels: [],
          attachment: null,
        }));
      }
    } catch (error) {
      console.error("Task creation failed:", error);
      ErrorToast("Failed to create task.");
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) handleInputChange("attachment", file);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="position-absolute top-100 start-0 mt-2 w-100 bg-white border rounded shadow"
        style={{ minWidth: "500px", zIndex: 1050 }}
      >
        <div className="d-flex justify-content-between align-items-center p-3 border-bottom">
          <h5 className="mb-0">
            {`Create ${formData.type.charAt(0).toUpperCase() + formData.type.slice(1)}`}
          </h5>
          <button onClick={onClose} className="btn btn-sm btn-light">
            <FaTimes />
          </button>
        </div>

        <div className="p-3" style={{ maxHeight: "60vh", overflowY: "auto" }}>
          {/* Task Name */}
          <div className="mb-3">
            <label className="form-label">Task Name <span className="text-danger">*</span></label>
            <input
              type="text"
              className={`form-control ${errors.name ? "is-invalid" : ""}`}
              value={formData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              placeholder="Enter task name"
            />
            {errors.name && <div className="invalid-feedback">{errors.name}</div>}
          </div>

          {/* Type */}
          <div className="mb-3">
            <label className="form-label">Type <span className="text-danger">*</span></label>
            <select
              className={`form-select ${errors.type ? "is-invalid" : ""}`}
              value={formData.type}
              onChange={(e) => handleInputChange("type", e.target.value)}
            >
              {typeOptions.map((type) => (
                <option key={type} value={type}>
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </option>
              ))}
            </select>
            {errors.type && <div className="invalid-feedback">{errors.type}</div>}
          </div>

          {/* Status */}
          <div className="mb-3">
            <label className="form-label">Status <span className="text-danger">*</span></label>
            <select
              className={`form-select ${errors.status ? "is-invalid" : ""}`}
              value={formData.status}
              onChange={(e) => handleInputChange("status", e.target.value)}
            >
              <option value="">Select Status</option>
              {statusOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {errors.status && <div className="invalid-feedback">{errors.status}</div>}
          </div>

          {/* Priority */}
          <div className="mb-3">
            <label className="form-label">Priority <span className="text-danger">*</span></label>
            <select
              className={`form-select ${errors.priority ? "is-invalid" : ""}`}
              value={formData.priority}
              onChange={(e) => handleInputChange("priority", e.target.value)}
            >
              {priorityEnum.map((priority) => (
                <option key={priority} value={priority}>
                  {priority}
                </option>
              ))}
            </select>
            {errors.priority && <div className="invalid-feedback">{errors.priority}</div>}
          </div>

          {/* Story Points */}
          <div className="mb-3">
            <label className="form-label">Story Points</label>
            <input
              type="number"
              className={`form-control ${errors.storyPoints ? "is-invalid" : ""}`}
              value={formData.storyPoints}
              onChange={(e) =>
                handleInputChange("storyPoints", parseInt(e.target.value) || 1)
              }
              min="1"
              max="100"
            />
            {errors.storyPoints && <div className="invalid-feedback">{errors.storyPoints}</div>}
          </div>

          {/* Assignee */}
          <div className="mb-3">
            <label className="form-label">Assignee</label>
            <select
              className="form-select"
              value={formData.assignee}
              onChange={(e) => handleInputChange("assignee", e.target.value)}
            >
              <option value="">Select Assignee</option>
              {projectMembers.map((member) => (
                <option key={member.m_id} value={member.email}>
                  {member.email} ({member.role})
                </option>
              ))}
            </select>
          </div>

          {/* Description */}
          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              className="form-control"
              rows="3"
              value={formData.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
              placeholder="Enter task description"
            />
          </div>

          {/* Labels */}
          <div className="mb-3">
            <label className="form-label">Labels</label>
            <div className="input-group mb-2">
              <input
                type="text"
                className="form-control"
                value={labelInput}
                onChange={(e) => setLabelInput(e.target.value)}
                onKeyPress={handleLabelKeyPress}
                placeholder="Add a label"
              />
              <button className="btn btn-outline-secondary" type="button" onClick={handleAddLabel}>
                Add
              </button>
            </div>
            <div className="d-flex flex-wrap gap-1">
              {formData.labels.map((label, index) => (
                <span
                  key={index}
                  className="badge text-white"
                  style={{
                    backgroundColor: "#6c757d",
                    padding: "5px 10px",
                    borderRadius: "12px",
                  }}
                >
                  {label}
                  <button
                    type="button"
                    className="btn-close btn-close-white ms-2"
                    style={{ fontSize: "0.6em" }}
                    onClick={() => handleRemoveLabel(label)}
                  ></button>
                </span>
              ))}
            </div>
          </div>

          {/* File Upload */}
          <div className="mb-3">
            <label className="form-label">Attachment</label>
            <div className="border border-2 border-dashed p-4 text-center rounded">
              <FaUpload className="mb-2 text-muted" />
              <p className="text-muted">
                <strong>Drop files to attach</strong> or{" "}
                <label className="text-primary" style={{ cursor: "pointer" }}>
                  Browse
                  <input type="file" onChange={handleFileUpload} hidden />
                </label>
              </p>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-end gap-2 p-3 border-top bg-light">
          <button className="btn btn-outline-secondary" onClick={onClose}>
            Cancel
          </button>
          <button className="btn btn-primary" onClick={handleSubmit}>
            Create
          </button>
        </div>
      </div>
    </>
  );
};

export default TaskModal;
