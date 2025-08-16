import React, { useState, useEffect } from "react";
import { Row, Col, Modal, Button } from "react-bootstrap";
import Card from "../../../../../components/Card";
import { getAllDeletedLeads, restoreLead } from "../../Hook/leadHooks";
import { ErrorToast, SuccessToast } from "../../../components/toast";

const DeletedLeads = () => {
  const [deletedLeads, setDeletedLeads] = useState([]);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false); // Modal visibility
  const [selectedLeadId, setSelectedLeadId] = useState(null); // Selected Lead ID

  useEffect(() => {
    const fetchDeletedLeads = async () => {
      try {
        const response = await getAllDeletedLeads();
        if (response.status === 200) {
          setDeletedLeads(response.data.lead || []);
          console.log(response?.data.lead, "response in deleted leads");
        } else {
          console.error("Failed to fetch deleted leads:", response);
          setError("Failed to fetch deleted leads.");
        }
      } catch (err) {
        console.error("Error fetching deleted leads:", err);
        setError("An error occurred while fetching deleted leads.");
      }
    };

    fetchDeletedLeads();
  }, []);

  const handleRestoreClick = (leadId) => {
    console.log("Lead ID in restore", leadId);
    setSelectedLeadId(leadId); // Set the lead ID to be restored
    setShowModal(true); // Show the confirmation modal
  };

  const handleRestoreConfirm = async () => {
    try {
      if (selectedLeadId) {
        const response = await restoreLead(selectedLeadId); // API call
        if (response.status === 200) {
          setDeletedLeads(
            deletedLeads.filter((lead) => lead._id !== selectedLeadId)
          
          ); // Update the state
          setShowModal(false); // Close modal
            SuccessToast("Lead restored successfully")//toast added on restore lead
          setSelectedLeadId(null); // Clear selected ID
        } else {
         ErrorToast("Failed to restore lead")//toast aded on restore lead
        }
      }
    } catch (err) {
      console.error("Error restoring lead:", err);
      alert("An error occurred while restoring the lead.");
    }
  };

  return (
    <>
      <Row>
        <Col sm="12">
          <Card>
            <Card.Header className="d-flex justify-content-between">
              <div className="header-title">
                <h4 className="card-title">Deleted Leads</h4>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <table
                  id="datatable"
                  className="table table-striped"
                  data-toggle="data-table"
                >
                  <thead>
                    <tr>
                      <th>Lead Title</th>
                      <th>Description</th>
                      <th>Stage</th>
                      <th>Status</th>
                      <th>Priority</th>
                      <th>Lead Score</th>
                      <th>Lead ID</th>
                      <th>Restore Lead</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deletedLeads.map((item, index) => (
                      <tr key={item._id || index}>
                        <td>{item.title || "N/A"}</td>
                        <td>{item.description || "N/A"}</td>
                        <td>{item.stage || "N/A"}</td>
                        <td>{item.status || "N/A"}</td>
                        <td>{item.priority || "N/A"}</td>
                        <td>{item.leadScore || "N/A"}</td>
                        <td>{item.LeadId || "N/A"}</td>
                        <td>
                          <Button
                            variant="success"
                            onClick={() => handleRestoreClick(item._id)}
                          >
                            Restore
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Restore</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to restore this lead?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleRestoreConfirm}>
            Yes, Restore
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default DeletedLeads;
