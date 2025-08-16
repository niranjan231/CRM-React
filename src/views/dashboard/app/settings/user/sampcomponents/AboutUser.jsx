import React from "react";
import { Card, Col } from "react-bootstrap";
import { Link } from "react-router-dom"; // For the "to" prop in links

const AboutUser = ({ user }) => {
  console.log("User in AboutUser:", user);

  return (
    <Col lg="3">
      <Card>
        <Card.Header>
          <div className="header-title">
            <h4 className="card-title">About</h4>
          </div>
        </Card.Header>
        <Card.Body>
          {user ? (
            <>
              <div className="mb-1">
                Name: <span className="ms-3">{user.firstName} {user.lastName}</span>
              </div>
              <div className="mb-1">
                Email: <Link to="#" className="ms-3">{user.email}</Link>
              </div>
              {/* <div className="mb-1">
                Phone: <Link to="#" className="ms-3">{user.phone || "N/A"}</Link>
              </div>
              <div className="mb-1">
                Department: <span className="ms-3">{user.department || "N/A"}</span>
              </div>
              <div>
                Role: <span className="ms-3">{user.role || "N/A"}</span>
              </div> */}
            </>
          ) : (
            <p>No user details available.</p>
          )}
        </Card.Body>
      </Card>
    </Col>
  );
};

export default AboutUser;
