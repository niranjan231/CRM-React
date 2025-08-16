import React, { useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";

const UpdateTaxModal = ({ show, handleClose, taxDetails, handleUpdate }) => {
  const [updatedTax, setUpdatedTax] = useState({
    name: taxDetails?.name || "",
    rate: taxDetails?.rate || "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUpdatedTax((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = () => {
    handleUpdate(updatedTax);
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>Update Tax</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group controlId="formTaxName">
            <Form.Label>Tax Name</Form.Label>
            <Form.Control
              type="text"
              name="name"
              value={updatedTax.name}
              onChange={handleChange}
              placeholder="Enter tax name"
              disabled
            />
          </Form.Group>
          <Form.Group controlId="formTaxRate" className="mt-3">
            <Form.Label>Tax Rate (%)</Form.Label>
            <Form.Control
              type="number"
              name="rate"
              value={updatedTax.rate}
              onChange={handleChange}
              placeholder="Enter tax rate"
            />
          </Form.Group>
        </Form>
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={handleClose}>
          Close
        </Button>
        <Button variant="primary" onClick={handleSave}>
          Save Changes
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UpdateTaxModal;
