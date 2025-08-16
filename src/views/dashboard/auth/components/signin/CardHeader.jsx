import React from "react";
import Card from "../../../../../components/Card";
import "./CardHeader.css"; // Add this CSS file

const CardHeader = ({ title }) => (
  <Card>
    <Card.Body className="glass-card">
      <h1 
        className="text-center fw-bold glass-heading gradient-3d-text"
        // data-text={title}
      >
        {title}
      </h1>
    </Card.Body>
  </Card>
);

export default CardHeader;
