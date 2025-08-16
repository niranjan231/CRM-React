import React from "react";
import { Card, Button } from "react-bootstrap";

const LeadDetailsCard = ({ lead, onEdit }) => (
  <Card>
    <Card.Body>
      <Card.Title>{lead.title || "N/A"}</Card.Title>
      <Card.Text>
        <strong>Client Email:</strong> {lead.client?.email || "N/A"}
      </Card.Text>
      <Card.Text>
        <strong>Follow-Up Date:</strong>{" "}
        {lead.followUpDate
          ? new Date(lead.followUpDate).toLocaleDateString()
          : "N/A"}
      </Card.Text>
      <Card.Text>
        <strong>Priority:</strong> {lead.priority || "N/A"}
      </Card.Text>
      <Card.Text>
        <strong>Stage:</strong> {lead.stage || "N/A"}
      </Card.Text>
      <Button variant="primary" onClick={onEdit}>
        Edit Lead
      </Button>
    </Card.Body>
  </Card>
);

export default LeadDetailsCard;
