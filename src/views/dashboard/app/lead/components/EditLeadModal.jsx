import React, { useState, useEffect } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import { prepareLeadData } from "../utils/leadUtils";
import { updateLeadStage } from "../../Hook/leadHooks";

const stageEnumValues = [
  "New",
  "Contacted",
  "Qualified",
  "Demo",
  "Proposal Sent",
  "Negotiation",
  "Won",
  "Lost",
  "Converted",
];

const nextActionsEnumValues = [
  "Call Lead",
  "Send Email",
  "Schedule Meeting",
  "Demo",
  "Send Proposal",
  "Negotiate",
  "Close Deal",
  "Follow Up Later",
  "Collect Documents",
  "Other",
];

const EditLeadModal = ({ show, onClose, initialLeadData, updateLead }) => {
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [stageUpdating, setStageUpdating] = useState(false);

  useEffect(() => {
    if (initialLeadData) {
      setFormData(initialLeadData);
      console.log("Initial Lead Data:", initialLeadData); // Log for debugging
    }
  }, [initialLeadData]);

  const handleChange = async (e) => {
    const { name, value } = e.target;

    // Update stage via API call
    if (name === "stage") {
      try {
        setStageUpdating(true);
        await updateLeadStage(value);
        console.log("Stage updated successfully to:", value);
      } catch (err) {
        console.error("Error updating stage:", err);
        setError(err.message || "Failed to update stage.");
      } finally {
        setStageUpdating(false);
      }
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.title || !formData.description || !formData.stage || !formData.nextAction) {
      setError("Title, Description, Stage, and Next Action are required fields.");
      return false;
    }
    return true;
  };

  const handleSave = async () => {
    if (!validateForm()) return;

    try {
      setLoading(true);
      setError("");
      const preparedData = prepareLeadData(formData);
      console.log("Prepared Data for Save:", preparedData); // Debugging log
      const response = await updateLead(preparedData);
      console.log("Lead updated successfully:", response);
      onClose(); // Close modal on success
    } catch (err) {
      console.error("Error updating lead:", err);
      setError(err.response?.data?.message || "Error updating lead.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal show={show} onHide={onClose} backdrop="static">
      <Modal.Header closeButton>
        <Modal.Title>Edit Lead</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {error && <Alert variant="danger">{error}</Alert>}
        <Form>
          <Form.Group>
            <Form.Label>Title</Form.Label>
            <Form.Control
              name="title"
              value={formData.title || ""}
              onChange={handleChange}
              placeholder="Enter lead title"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Description</Form.Label>
            <Form.Control
              name="description"
              value={formData.description || ""}
              onChange={handleChange}
              as="textarea"
              rows={3}
              placeholder="Enter description"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Stage</Form.Label>
            <Form.Select
              name="stage"
              value={formData.stage || "New"}
              onChange={handleChange}
              disabled={stageUpdating}
            >
              {stageEnumValues.map((stage) => (
                <option key={stage} value={stage}>
                  {stage}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Next Action</Form.Label>
            <Form.Select
              name="nextAction"
              value={formData.nextAction || ""}
              onChange={handleChange}
            >
              <option value="">Select an Action</option>
              {nextActionsEnumValues.map((action) => (
                <option key={action} value={action}>
                  {action}
                </option>
              ))}
            </Form.Select>
          </Form.Group>
          <Form.Group>
            <Form.Label>Client Email</Form.Label>
            <Form.Control
              name="clientEmail"
              type="email"
              value={formData.clientEmail || ""}
              onChange={handleChange}
              placeholder="Enter client email"
            />
          </Form.Group>
          <Form.Group>
            <Form.Label>Estimated Worth</Form.Label>
            <Form.Control
              name="cworth"
              type="number"
              value={formData.cworth || ""}
              onChange={handleChange}
              placeholder="Enter estimated worth"
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose} disabled={loading || stageUpdating}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave} disabled={loading || stageUpdating}>
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default EditLeadModal;
