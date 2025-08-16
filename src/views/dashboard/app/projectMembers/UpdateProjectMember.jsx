import React, { useState, useEffect } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useParams } from "react-router-dom";
import { updateProjectMembers } from "../Hook/projectHooks";

const UpdateProjectMemberModal = ({ show, onHide, user }) => {
  const { wsId, projectId } = useParams();
  const [role, setRole] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const projectRoles = ["ProjectMember", "ProjectViewer", "ProjectAdmin"];

  useEffect(() => {
    if (user) {
      setRole(user.role || "");
    }
  }, [user]);

  const handleSubmit = async () => {
    if (!role || !user?.m_id || !wsId) return;

    const form = {
      workspaceId: wsId,
      role: role,
    };

    setIsSubmitting(true);
    try {
      await updateProjectMembers(projectId, user.m_id, form);
      onHide(); // Close the modal on success
    } catch (err) {
      console.error("Update failed", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered>
      <Modal.Header closeButton>
        <Modal.Title>Update User Role</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group>
            <Form.Label>Role</Form.Label>
            <Form.Select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="">Select role</option>
              {projectRoles.map((r) => (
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
          disabled={!role || isSubmitting}
        >
          {isSubmitting ? "Updating..." : "Update Role"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UpdateProjectMemberModal;
