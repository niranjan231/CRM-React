import React from "react";
import { Row, Col, Modal, Button } from "react-bootstrap";

import Card from "../../../../../components/Card";
import { getAllDeletedFirms } from "../../Hook/firmHooks";
import { useState, useEffect } from "react";
import { restoreFirm } from "../../Hook/firmHooks";
import { ErrorToast, SuccessToast } from "../../../components/toast";

const DeletedFirms = () => {
  const [deletedFirms, setDeletedFirms] = useState([]);
  {
    /*state to hold deleted firms*/
  }
  const [error, setError] = useState(null);
  {
    /*state to hold deleted firms error*/
  }
  const [showModal, setShowModal] = useState(false); // Modal visibility
  const [selectedFirmId, setSelectedFirmId] = useState(null); // Selected Firm ID

  useEffect(() => {
    const fetchDeletedFirms = async () => {
      try {
        const response = await getAllDeletedFirms();
        {
          /*function to call deleted firms api*/
        }
        if (response.status === 200) {
          {
            /*works if success*/
          }
          // Extract the array inside `response.data.data`
          setDeletedFirms(response.data.firms || []); // Ensure data is an array
          console.log(response.data.firms, "response in deleted firms");
        } else {
          console.error("Failed to fetch deleted firms:", response);
          setError("Failed to fetch deleted firms.");
        }
      } catch (err) {
        console.error("Error fetching deleted firms:", err);
        setError("An error occurred while fetching deleted firms.");
      }
      {
        /*error handling for deleted firms*/
      }
    };

    fetchDeletedFirms();
    {
      /*function to call deleted firms api*/
    }
  }, []);
  const handleRestoreClick = (firmId) => {
    console.log("firm id in restore",firmId)
    setSelectedFirmId(firmId); // Set the firm ID to be restored
    setShowModal(true); // Show the confirmation modal
  };
  const handleRestoreConfirm = async () => {
    try {
      if (selectedFirmId) {
         
        const response = await restoreFirm(selectedFirmId); // API call
        if (response.status === 200) {
          setDeletedFirms(
            deletedFirms.filter((firm) => firm._id !== selectedFirmId)
          ); // Update the state
          setShowModal(false); // Close modal
          SuccessToast("Firm Restored Successfully")
          setSelectedFirmId(null); // Clear selected ID
        } else {
          ErrorToast("Failed to restore firm")
        }
      }
    } catch (err) {
      console.error("Error restoring firm:", err);
      alert("An error occurred while restoring the firm.");
    }
  };

  return (
    <>
      <Row>
        <Col sm="12">
          <Card>
            <Card.Header className="d-flex justify-content-between">
              <div className="header-title">
                <h4 className="card-title">Deleted Firms</h4>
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
                      <th>Firm Name</th>
                      <th>Firm email</th>
                      <th>invoice prefix</th>
                      <th>Phone</th>
                      <th>deleted at</th>
                      <th>deleted by</th>
                      <th>state</th>
                      <th>country</th>
                      <th>pincode</th>
                       <th>restore firms</th>
                       {/*data to display in deleted firms */}
                    </tr>
                  </thead>
                  <tbody>
                    {deletedFirms.map((item, index) => (
                      <tr key={item._id || index}>
                        <td>{item.FirmName || "N/A"}</td>
                        <td>{item.email || "N/A"}</td>
                        <td>{item.invoicePrefix || "N/A"}</td>
                        <td>{item.phone || "N/A"}</td>
                        <td>
                          {new Date(item.deletedAt).toLocaleString() || "N/A"}
                        </td>
                        <td>{item.deletedBy || "N/A"}</td>{" "}
                        {/* Assuming `deletedBy` is a field in the data */}
                        <td>{item.add?.state || "N/A"}</td>{" "}
                        {/*deleted by field does not exist*/}
                        <td>{item.add?.country || "N/A"}</td>
                        <td>{item.add?.pinCode || "N/A"}</td>
                        <td>
                          <Button
                            variant="success"
                            onClick={() => handleRestoreClick(item._id)}
                          >
                            Restore
                          </Button>
                        </td>
                      </tr>
                    ))}{" "}
                    {/*mapped deleted firms here*/}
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
        <Modal.Body>Are you sure you want to restore this firm?</Modal.Body>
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

export default DeletedFirms;
