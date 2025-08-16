import React, { useState } from "react";
import OrgDetails from "./org-details";
import OrgCityStateCountry from "./orgCityStateCountry";
import { Card } from "react-bootstrap";

const OrgInfo = () => {
  const [form, setForm] = useState([]);

  return (
    <div>
      <Card.Body>
        <OrgDetails /> {/* Basic filling up details of organisation info */}
        <OrgCityStateCountry /> {/* Dropdown for city, state, country */}
      </Card.Body>
    </div>
  );
};

export default OrgInfo;
