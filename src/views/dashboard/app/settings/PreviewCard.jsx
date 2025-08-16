import { alertTitleClasses } from "@mui/material";
import React from "react";
import { Row, Col } from "react-bootstrap";

const PreviewCard = ({
  title,
  name,
  contact,
  email,
  address,
  clientCity,
  clientState,
  clientCountry,
  pincode,
}) => {
  return (
    <>
      <Col sm={12} className="mt-2 rounded bg-white">
        <Row className="py-2">
          <h5 className="text-primary" style={{ fontWeight: "550" }}>
            {title}
          </h5>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>Name: </div>
          </Col>
          <Col>{name}</Col>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>Email: </div>
          </Col>
          <Col>{email}</Col>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>Contact: </div>
          </Col>
          <Col>{contact}</Col>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>Address: </div>
          </Col>
          <Col md={9}>{address}</Col>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>City: </div>
          </Col>
          <Col md={9}>{clientCity}</Col>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>State: </div>
          </Col>
          <Col md={9}>{clientState}</Col>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>Country: </div>
          </Col>
          <Col md={9}>{clientCountry}</Col>
        </Row>
        <Row className="py-1">
          <Col md={3} sm={12}>
            <div style={{ fontWeight: "550" }}>Pincode: </div>
          </Col>
          <Col md={9}>{pincode}</Col>
        </Row>
      </Col>
    </>
  );
};

export default PreviewCard;
