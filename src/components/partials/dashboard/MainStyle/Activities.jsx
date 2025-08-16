import zIndex from "@mui/material/styles/zIndex";
import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import { useBootstrapBreakpoints } from "react-bootstrap/esm/ThemeProvider";
import "./activity.css";

const Activity = () => {
 
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const breakPoint = 970;

  return (
    <>
      <Col
        sm={12}
        className="mb-3 bg-white rounded"
        style={{ position: "sticky", top: "0", boxShadow: "0px 0px 10px 1px #a7a7a7"}}
      >
        <Row className="py-3">
          <h5
            className="text-primary"
            style={{
              fontSize: "1",
              fontWeight: "550",
            }}
          >
            Recent Activities
          </h5>
        </Row>
      </Col>
      {activities.map((data, index) => (
        <>
          <Col
            sm={12}
            className="mb-2 rounded"
            style={{
              background: "#fff",
              width: "100%",
              padding: "auto",
            }}
            key={data.id}
          >
            <Row
              className="py-2"
              // style={{ borderBottom: "1px solid rgb(125 125 125)" }}
            >
              <h5 className="text-primary" style={{ fontWeight: "550" }}>
                {data.name}
              </h5>
            </Row>
            <Row>
              <div className="mb-2">{data.desc}</div>
            </Row>
          </Col>
          <div
            style={{
              marginTop: "-2.3%",
              marginLeft: "50%",
              borderLeft: "3px solid rgb(250 65 65)",
              height: "30px",
            }}
          >
            {" "}
          </div>
        </>
      ))}
    </>
  );
};

export default Activity;
