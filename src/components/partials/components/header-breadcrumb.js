import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Row, Col, Button, Toast } from "react-bootstrap";
import Card from "../../../components/Card";
import { CustomContentRenderContext } from "@fullcalendar/react";
import { toast } from "react-hot-toast";
import { SuccessToast } from "../../../views/dashboard/components/toast";
// import {SuccessToast} from '../components/toast';

const HeaderBread = () => {
  const [checkIn, setCheckIn] = useState(false);
  //   let currentDate = new Date();
  //   let cDay = currentDate.getDate();
  //   let cMonth = currentDate.getMonth() + 1;
  //   let cYear = currentDate.getFullYear();

  const currentDate = new Date();
  const day = currentDate.getDate();
  const month = currentDate.getMonth() + 1;
  const year = currentDate.getFullYear();

  return (
    <>
      <Row>
        <Col md="12">
          <Card>
            <Card.Body className="d-flex justify-content-between align-items-center">
              <div className="card-title mb-0">
                <h4 className="mb-0">
                  Mark attendance for today
                  <span className="text-primary">{`(${day} / ${month} / ${year})`}</span>{" "}
                </h4>
              </div>
              <div className="card-action">
                <Button
                  //   to="#"
                  variant="success"
                  className="me-2"
                  onClick={() => {
                    checkIn === false && setCheckIn(true);
                    checkIn === false && SuccessToast("Checkedin");
                  }}
                  style={{
                    background: checkIn === true ? "#5ec389" : "green",
                    // cursor: checkIn === true ? "#bf656e" : "pointer",
                    cursor: checkIn === true ? "not-allowed" : "pointer",
                    border: "none",
                  }}
                  //   disabled={checkIn === true}
                >
                  Check In
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    checkIn === true && setCheckIn(false);
                    checkIn === true && SuccessToast("Checkedout");
                  }}
                  style={{
                    background: checkIn === false ? "#bf656e" : "#c03221",
                    // cursor: checkIn === false ? "#bf656e" : "pointer",
                    cursor: checkIn === false ? "not-allowed" : "pointer",
                    border: "none",
                  }}
                >
                  Check Out
                </Button>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};
export default HeaderBread;
