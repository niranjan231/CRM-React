import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { addProjectMembers } from "../Hook/projectHooks";
import { ErrorToast } from "../../components/toast";

const AssignRoleModal = ({ show, onHide }) => {
  const { wsId, projectId } = useParams();
  console.log(projectId)
  const [email, setEmail] = useState("");
  const [level, setLevel] = useState("workspace");
  const [role, setRole] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const levelRoles = {
    workspace: ["WorkspaceMember"],
    project: ["ProjectMember", "ProjectViewer", "ProjectAdmin"],
  };

  const handleSubmit = async () => {
    if (!email || !level || !role) return;

    const payload = {
      email,
      level,
      role,
      workspaceId: wsId,
      ...(level === "project" && { projectId }),
    };

    try {
      setIsSubmitting(true);
      const response = await addProjectMembers(projectId,payload);
      console.log("User assigned successfully:", response?.data || response);
      onHide(); // close modal on success
      setEmail("");
      setLevel("workspace");
      setRole("");
    } catch (error) {
      console.error("Error assigning user role:", error);
     ErrorToast(error?.message)
      // optionally show error to user via toast
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Assign User Role</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter user email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Level</Form.Label>
            <Form.Select
              value={level}
              onChange={(e) => {
                setLevel(e.target.value);
                setRole("");
              }}
            >
              <option value="workspace">Workspace</option>
              <option value="project">Project</option>
            </Form.Select>
          </Form.Group>

          <Form.Group>
            <Form.Label>Role</Form.Label>
            <Form.Select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select role</option>
              {levelRoles[level].map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onHide} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={!email || !role || isSubmitting}
        >
          {isSubmitting ? "Assigning..." : "Assign Role"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default AssignRoleModal;
