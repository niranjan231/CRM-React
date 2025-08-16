// import React, { useState, useEffect } from "react";
// import { Modal, Form, Button } from "react-bootstrap";
// import { updateWorkspace } from "../../Hook/workspaceHooks";
// import { SuccessToast, ErrorToast } from "../../../components/toast";

// const UpdateWorkspaceModal = ({ show, onClose, workspace }) => {
//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//   });

//   const [errors, setErrors] = useState({});

//   // Populate form with workspace details when modal opens
//   useEffect(() => {
//     if (workspace) {
//       setFormData({
//         name: workspace.name || "",
//         description: workspace.description || "",
//       });
//     }
//   }, [workspace]);

//   const handleChange = (e) => {
//     const { id, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));

//     // Clear validation error as user types
//     if (id === "name" && value.trim() !== "") {
//       setErrors((prev) => ({ ...prev, name: "" }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (formData.name.trim() === "") {
//       setErrors({ name: "Workspace name is required." });
//       return;
//     }

//     try {
//       const payload = {
//         name: formData.name.trim(),
//         description: formData.description.trim(),
//       };

//       const response = await updateWorkspace(payload, workspace._id);
//       SuccessToast("Workspace updated successfully!");

//       // Notify parent component
//     //   onWorkspaceUpdated(response);

//       // Close modal
//       onClose();
//     } catch (error) {
//       console.error("Update workspace error:", error);
//       ErrorToast("Failed to update workspace.");
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} backdrop="static" keyboard={false}>
//       <Modal.Header closeButton>
//         <Modal.Title>Update Workspace</Modal.Title>
//       </Modal.Header>

//       <Modal.Body>
//         <Form noValidate onSubmit={handleSubmit}>
//           {/* Workspace Name */}
//           <Form.Group className="mb-3">
//             <Form.Label>Workspace Name<span className="text-danger">*</span></Form.Label>
//             <Form.Control
//               type="text"
//               id="name"
//               value={formData.name}
//               onChange={handleChange}
//               isInvalid={!!errors.name}
//               placeholder="Enter workspace name"
//               required
//             />
//             <Form.Control.Feedback type="invalid">
//               {errors.name}
//             </Form.Control.Feedback>
//           </Form.Group>

//           {/* Description */}
//           <Form.Group className="mb-3">
//             <Form.Label>Description</Form.Label>
//             <Form.Control
//               type="text"
//               id="description"
//               value={formData.description}
//               onChange={handleChange}
//               placeholder="Optional"
//             />
//           </Form.Group>
//         </Form>
//       </Modal.Body>

//       <Modal.Footer>
//         <Button variant="secondary" onClick={onClose}>
//           Cancel
//         </Button>
//         <Button variant="primary" onClick={handleSubmit}>
//           Save Changes
//         </Button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// export default UpdateWorkspaceModal;
import React, { useState, useEffect } from "react";
import { Modal, Form, Button, Spinner } from "react-bootstrap";
import { updateWorkspace } from "../Hook/workspaceHooks";
import { SuccessToast, ErrorToast } from "../../components/toast";
import useFullPageLoader from "../Hook/useFullPageLoader";

const UpdateWorkspaceModal = ({ show, onClose, workspace, onUpdateSuccess }) => {
  const [loader,showLoader,hideLoader]= useFullPageLoader()
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (workspace) {
      setFormData({
        name: workspace.name || "",
        description: workspace.description || "",
      });
    }
  }, [workspace]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    if (id === "name" && value.trim() !== "") {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  };

 const handleSubmit = async (e) => {
  e.preventDefault();

  if (formData.name.trim() === "") {
    setErrors({ name: "Workspace name is required." });
    return;
  }

  setIsSubmitting(true);
  showLoader(); // Show loader at start

  try {
    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
    };

    console.log("Submitting payload:", payload);

    const response = await updateWorkspace(payload, workspace._id);

    SuccessToast("Workspace updated successfully!");

    // Refresh data in parent after success
    if (onUpdateSuccess && typeof onUpdateSuccess === "function") {
      console.log("Calling onUpdateSuccess with:", response.data?.data || payload);
      await onUpdateSuccess(response.data?.data || payload); // await if it triggers refetch
    }

    onClose();
  } catch (error) {
    console.error("Update workspace error:", error);
    ErrorToast("Failed to update workspace.");
  } finally {
    setIsSubmitting(false);
    hideLoader(); // Hide loader after everything
  }
};

  return (
    <Modal show={show} onHide={onClose} backdrop="static" keyboard={false}>
      <Modal.Header closeButton>
        <Modal.Title>Update Workspace</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form noValidate onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>
              Workspace Name<span className="text-danger">*</span>
            </Form.Label>
            <Form.Control
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              isInvalid={!!errors.name}
              placeholder="Enter workspace name"
              required
            />
            <Form.Control.Feedback type="invalid">
              {errors.name}
            </Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Description</Form.Label>
            <Form.Control
              type="text"
              id="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Optional"
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Spinner animation="border" size="sm" className="me-2" />
              Saving...
            </>
          ) : (
            "Save Changes"
          )}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UpdateWorkspaceModal;