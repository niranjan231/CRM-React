// import React from 'react';
// import { Modal, Row, Col } from 'react-bootstrap';
// import { Link } from 'react-router-dom';

// const SignupSuccessModal = ({ createOrg, setCreateOrg }) => {
//   return (
//     <Modal centered show={createOrg} onHide={() => setCreateOrg(false)}>
//       <Modal.Body className="my-2">
//         <Row className="mb-2 ms-1">
//           <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
//              You want to create an Organization ?
//           </Col>
//           <Col sm={12} className="text-dark text-center px-2 m-0 p-0">
//           Creating an organization allows you to manage your team, projects, and workflows in one place. Set up your organization to unlock collaborative tools and resources tailored to your needs.
//           </Col>
//         </Row>
//         <div
//           className="ms-2 w-100"
//           style={{
//             display: 'flex',
//             flexDirection: 'row',
//             justifyContent: 'center',
//             alignItems: 'center',
//           }}
//         >
//           <Link to="/admin-register">
//             <div
//               className="py-1 px-5 me-2 bg-primary text-white text-center text-p border border-danger"
//               style={{ borderRadius: '4px', cursor: 'pointer' }}
//             >
//               Yes
//             </div>
//           </Link>
//           <Link to="/">
//             <div
//               className="bg-white text-primary py-1 px-5 border border-primary text-center"
//               style={{ borderRadius: '5px', cursor: 'pointer' }}
//             >
//               No
//             </div>
//           </Link>
//         </div>
//       </Modal.Body>
//     </Modal>
//   );
// };

// export default SignupSuccessModal;
import React from "react";
import { Modal, Row, Col } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useHistory } from "react-router-dom";

const SignupSuccessModal = ({ createOrg, setCreateOrg }) => {
  const history = useHistory();
  return (
    <Modal centered show={createOrg} onHide={() => setCreateOrg(false)}>
      <Modal.Body
        className="my-4 position-relative"
        style={{ minHeight: "280px", padding: "2rem" }}
      >
        {/* Close Button */}
        <button
          type="button"
          className="btn-close position-absolute"
          onClick={() => {
            setCreateOrg(false); // Close the modal or hide the form
            history.push("/"); // Navigate to the desired route
          }}
          aria-label="Close"
          style={{
            top: "-6px",
            right: "10px",
            fontSize: "1.2rem",
            opacity: 0.7,
            transition: "opacity 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.opacity = "1")}
          onMouseLeave={(e) => (e.target.style.opacity = "0.7")}
        ></button>

        {/* Content */}
        <Row className="mb-4 mt-2">
          <Col sm={12} className="text-center px-3 mb-3">
            <h3
              className="fw-bold text-dark mb-0"
              style={{ fontSize: "1.5rem" }}
            >
              You want to create an Organization?
            </h3>
          </Col>
          <Col sm={12} className="text-center px-3">
            <p
              className="text-muted mb-0"
              style={{ fontSize: "0.95rem", lineHeight: "1.5" }}
            >
              Creating an organization allows you to manage your team, projects,
              and workflows in one place. Set up your organization to unlock
              collaborative tools and resources tailored to your needs.
            </p>
          </Col>
        </Row>

        {/* Buttons */}
        <div className="d-flex justify-content-center gap-3 mt-4">
          <Link to="/admin-register" className="text-decoration-none">
            <button
              className="btn btn-primary px-4 py-2 fw-semibold"
              style={{
                minWidth: "100px",
                borderRadius: "8px",
                fontSize: "1rem",
                transition: "all 0.3s ease",
                boxShadow: "0 2px 4px rgba(13, 110, 253, 0.2)",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 8px rgba(13, 110, 253, 0.3)";
                e.target.style.backgroundColor = "#0056b3";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 2px 4px rgba(13, 110, 253, 0.2)";
                e.target.style.backgroundColor = "#0d6efd";
              }}
            >
              Create
            </button>
          </Link>
          {/* 
          <Link to="/" className="text-decoration-none">
            <button
              className="btn btn-outline-primary px-4 py-2 fw-semibold"
              style={{
                minWidth: "100px",
                borderRadius: "8px",
                fontSize: "1rem",
                transition: "all 0.3s ease",
                boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
                backgroundColor: "white",
                color: "#0d6efd",
              }}
              onMouseEnter={(e) => {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.15)";
                e.target.style.backgroundColor = "#0d6efd";
                e.target.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 2px 4px rgba(0, 0, 0, 0.1)";
                e.target.style.backgroundColor = "white";
                e.target.style.color = "#0d6efd";
              }}
            >
              No
            </button>
          </Link> */}
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default SignupSuccessModal;
