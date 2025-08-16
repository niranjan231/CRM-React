
import React from "react";
import { Button, Col, Modal, Row } from "react-bootstrap";

const About = ({ logo, taxes, title, name, email, address, phone, showAbout, setShowAbout }) => {
  return (
    <div>
      <Modal
        size="md"
        centered
        show={showAbout}
        onHide={() => setShowAbout(false)}
        className="text-dark"
      >
        <Modal.Header closeButton>
          <h3 className="text-primary">{title}</h3>
        </Modal.Header>
        <Modal.Body>
          <Row>
            <Col sm={12} className="text-center">
              <img
                src={logo}
                alt="Profile"
                className="rounded-circle"
                style={{ width: "5rem", height: "5rem" }}
              />
              <h4 className="mt-2">{name}</h4>
            </Col>
          </Row>
          <hr />
          <div>
            <Row>
              <Col md={3}><strong>Phone:</strong></Col>
              <Col md={9}>{phone}</Col>
            </Row>
            <Row>
              <Col md={3}><strong>Email:</strong></Col>
              <Col md={9}>{email}</Col>
            </Row>
            <Row>
              <Col md={3}><strong>Address:</strong></Col>
              <Col md={9}>
                <p>{address?.address1 || ""}</p>
                <p>{address?.address2 || ""}</p>
                <p>
                  {`${address?.city || ""}${address?.city ? ", " : ""}`}
                  {`${address?.state || ""}${address?.state ? ", " : ""}`}
                  {`${address?.country || ""}${address?.country ? ", " : ""}`}
                  {`${address?.pinCode || ""}`}
                </p>
              </Col>
            </Row>
            {taxes && (
              <div className="mt-3">
                <h5>Taxes</h5>
                <div className="table-responsive">
                  <table className="table">
                    <thead className="bg-primary text-white">
                      <tr>
                        <th>S.No.</th>
                        <th>Tax Name</th>
                        <th>Rate (%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {taxes.map((tax, index) => (
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{tax.taxName}</td>
                          <td>{tax.taxRate}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default About;
