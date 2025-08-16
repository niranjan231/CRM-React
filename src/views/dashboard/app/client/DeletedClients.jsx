// import React from "react";
// import { Row, Col, Modal, Button } from "react-bootstrap";

// import Card from "../../../../components/Card";
// // import { getAllDeletedFirms } from "../../Hook/firmHooks";
// import { useState, useEffect } from "react";
// // import { restoreFirm } from "../../Hook/firmHooks";
// import { restoreClient } from "../Hook/clientHooks";
// import { ErrorToast, SuccessToast } from "../../components/toast";
// import { getAllDeletedClients } from "../Hook/clientHooks";

// const DeletedClients = () => {
//   const [deletedClients, setDeletedClients] = useState([]);
//   {
//     /*state to hold deleted firms*/
//   }
//   const [error, setError] = useState(null);
//   {
//     /*state to hold deleted firms error*/
//   }
//   const [showModal, setShowModal] = useState(false); // Modal visibility
//   const [selectedClientId, setSelectedClientId] = useState(null); // Selected Firm ID

//   useEffect(() => {
//     const fetchDeletedFirms = async () => {
//       try {
//         const response = await getAllDeletedClients();
//         {
//           /*function to call deleted firms api*/
//         }
//         if (response.status === 200) {
//           {
//             /*works if success*/
//           }
//           // Extract the array inside `response.data.data`
//           setDeletedClients(response.data.client || []); // Ensure data is an array
//           console.log(response.data.client, "response in deleted client");
//         } else {
//           console.error("Failed to fetch deleted firms:", response);
//           setError("Failed to fetch deleted firms.");
//         }
//       } catch (err) {
//         console.error("Error fetching deleted firms:", err);
//         setError("An error occurred while fetching deleted firms.");
//       }
//       {
//         /*error handling for deleted firms*/
//       }
//     };

//     fetchDeletedFirms();
//     {
//       /*function to call deleted firms api*/
//     }
//   }, []);
//   const handleRestoreClick = (clientId) => {
//     console.log("firm id in restore", clientId);
//     setSelectedClientId(clientId); // Set the firm ID to be restored
//     setShowModal(true); // Show the confirmation modal
//   };
//   const handleRestoreConfirm = async () => {
//     try {
//       if (selectedClientId) {
//         const response = await restoreClient(selectedClientId); // API call
//         if (response.status === 200) {
//           setDeletedClients(
//             deletedClients.filter((firm) => firm._id !== selectedClientId)
//           ); // Update the state
//           setShowModal(false); // Close modal
//           SuccessToast("Client Restored Successfully")
//           setSelectedClientId(null); // Clear selected ID
//         } else {
//           ErrorToast("Failed to restore firm")
//         }
//       }
//     } catch (err) {
//       console.error("Error restoring firm:", err.message);
     
//       ErrorToast(err.message)
//     }
//   };

//   return (
//     <>
//       <Row>
//         <Col sm="12">
//           <Card>
//             <Card.Header className="d-flex justify-content-between">
//               <div className="header-title">
//                 <h4 className="card-title">Deleted Clients</h4>
//               </div>
//             </Card.Header>
//             <Card.Body>
//               <div className="table-responsive">
//                 <table
//                   id="datatable"
//                   className="table table-striped"
//                   data-toggle="data-table"
//                 >
//                   <thead>
//                     <tr>
//                       <th>Firm Name</th>
//                       <th>Client name</th>
//                       <th>Website</th>
//                       <th>Email</th>

//                       <th>Tax id</th>

//                       <th>restore firms</th>
//                       {/*data to display in deleted firms */}
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {deletedClients.map((item, index) => (
//                       <tr key={item._id || index}>
//                         <td>{item.clientFirmName || "N/A"}</td>
//                         <td>{item.email || "N/A"}</td>
//                         <td>{item.website || "N/A"}</td>
//                         <td>{item.email || "N/A"}</td>
                       
//                         {/* Assuming `deletedBy` is a field in the data */}
//                         <td>{item.taxId|| "N/A"}</td>
//                         {/*deleted by field does not exist*/}
                        
//                         <td>
//                           <Button
//                             variant="success"
//                             onClick={() => handleRestoreClick(item._id)}
//                           >
//                             Restore
//                           </Button>
//                         </td>
//                       </tr>
//                     ))}{" "}
//                     {/*mapped deleted firms here*/}
//                   </tbody>
//                 </table>
//               </div>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//       <Modal show={showModal} onHide={() => setShowModal(false)}>
//         <Modal.Header closeButton>
//           <Modal.Title>Confirm Restore</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>Are you sure you want to restore this firm?</Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={() => setShowModal(false)}>
//             Cancel
//           </Button>
//           <Button variant="primary" onClick={handleRestoreConfirm}>
//             Yes, Restore
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </>
//   );
// };

// export default DeletedClients;
// //delted clients table made to show deleted clients and restore them

import React, { useEffect, useState } from "react";
import { Row, Col, Modal, Button } from "react-bootstrap";
import Card from "../../../../components/Card";
import { getAllClients,restoreClient } from "../Hook/clientHooks";
import { ErrorToast, SuccessToast } from "../../components/toast";

const DeletedClients = () => {
  const [deletedClients, setDeletedClients] = useState([]);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [selectedClientId, setSelectedClientId] = useState(null);

  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await getAllClients(); // ✅ Get all clients
        if (response.status === 200) {
          const allClients = response.data.clients || [];
          const filtered = allClients.filter(client => client.deleted === true); // ✅ Only show deleted clients
          setDeletedClients(filtered);
          console.log("Deleted Clients:", filtered);
        } else {
          console.error("Failed to fetch clients:", response);
          setError("Failed to fetch clients.");
        }
      } catch (err) {
        console.error("Error fetching clients:", err);
        setError("An error occurred while fetching clients.");
      }
    };

    fetchClients();
  }, []);

  const handleRestoreClick = (clientId) => {
    setSelectedClientId(clientId);
    setShowModal(true);
  };

  const handleRestoreConfirm = async () => {
    try {
      if (selectedClientId) {
        const response = await restoreClient(selectedClientId);
        if (response.status === 200) {
          setDeletedClients(prev =>
            prev.filter(client => client._id !== selectedClientId)
          );
          setShowModal(false);
          SuccessToast("Client Restored Successfully");
          setSelectedClientId(null);
        } else {
          ErrorToast("Failed to restore client");
        }
      }
    } catch (err) {
      console.error("Error restoring client:", err.message);
      ErrorToast(err.message);
    }
  };

  return (
    <>
      <Row>
        <Col sm="12">
          <Card>
            <Card.Header className="d-flex justify-content-between">
              <div className="header-title">
                <h4 className="card-title">Deleted Clients</h4>
              </div>
            </Card.Header>
            <Card.Body>
              <div className="table-responsive">
                <table className="table table-striped">
                  <thead>
                    <tr>
                      <th>Firm Name</th>
                      <th>Client Name</th>
                      <th>Website</th>
                      <th>Email</th>
                      <th>Tax ID</th>
                      <th>Restore</th>
                    </tr>
                  </thead>
                  <tbody>
                    {deletedClients.length > 0 ? (
                      deletedClients.map((item, index) => (
                        <tr key={item._id || index}>
                          <td>{item.clientFirmName || "N/A"}</td>
                          <td>
                            {item.firstName || ""} {item.lastName || ""}
                          </td>
                          <td>{item.website || "N/A"}</td>
                          <td>{item.email || "N/A"}</td>
                          <td>{item.taxId || "N/A"}</td>
                          <td>
                            <Button
                              variant="success"
                              onClick={() => handleRestoreClick(item._id)}
                            >
                              Restore
                            </Button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-center py-3">
                          No deleted clients found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Restore Confirmation Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Restore</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to restore this client?</Modal.Body>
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

export default DeletedClients;
