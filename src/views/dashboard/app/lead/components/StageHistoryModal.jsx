import React from "react";
import { Modal, Table, Spinner, Alert, Button } from "react-bootstrap";

const StageHistoryModal = ({ show, onClose, stageHistory, loading, error }) => {
  return (
    <Modal show={show} onHide={onClose}>
      <Modal.Header closeButton>
        <Modal.Title>Stage History</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {loading ? (
          <div className="text-center">
            <Spinner animation="border" />
          </div>
        ) : error ? (
          <Alert variant="danger">{error}</Alert>
        ) : stageHistory && stageHistory.length > 0 ? (
          <Table striped bordered hover>
            <thead>
              <tr>
                <th>Stage Name</th>
                <th>Started At</th>
              </tr>
            </thead>
            <tbody>
              {stageHistory.map((stage, index) => (
                <tr key={index}>
                  <td>{stage.stageName || "N/A"}</td>
                  <td>
                    {stage.startedAt
                      ? new Date(stage.startedAt).toLocaleString()
                      : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        ) : (
          <Alert variant="info">No stage history available.</Alert>
        )}
      </Modal.Body>
      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          Close
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default StageHistoryModal;
