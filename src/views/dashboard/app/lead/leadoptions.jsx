import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Col, Form, Modal, Row } from "react-bootstrap";
import { toast } from "react-hot-toast";
import { BsCheckLg } from "react-icons/bs";
import { API } from "../../../../backend";
import Autocomplete from "../autocomplete/autocomplete";
import { MdClear } from "react-icons/md";
import { ErrorToast } from "../../components/toast";

const Leadoptions = ({
  status,
  updateStatus,
  stages,
  showDrop,
  setShowDrop,
}) => {
  const [allUsers, setAllusers] = useState([]);
  const [showTransfer, setShowTransfer] = useState(false);
  const [assignedTo, setAssignedTo] = useState("");
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const getAllUsers = async () => {
    await axios
      .get(`${API}/auth/`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => setAllusers(response.data.data))
      .catch((err) => console.log(err.message));
  };

  useEffect(() => {
    getAllUsers();
  }, []);

  const handleSearch = (value, cb) => {
    let tempOptions = [...allUsers, { firstName: "" }];
    tempOptions = tempOptions.filter((item) =>
      item["firstName"]?.toLowerCase().includes(value.toLowerCase())
    );

    cb(tempOptions);
  };

  const handleRequest = (e) => {
    e.preventDefault();
    setAssignedTo(e.target.value);
  };

  useEffect(() => {
    const handleResize = setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleRequest);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div
      style={{ fontSize: "0.8rem" }}
      onClick={() => {
        showDrop && setShowDrop(false);
      }}
    >
      <span className="text-primary fw-bold fs-5 m-0 p-0">Options</span>
      <div className="my-2 pb-2" style={{ borderBottom: "1px solid #c8c9ca" }}>
        <span className="m-0 p-0 fw-semibold">Update Status:</span>
        <div className="ms-2" style={{ overflow: "hidden" }}>
          <div className="row">
            <Col sm={2}>
              <div
                className="text-center text-dark rounded-circle"
                style={{
                  width: "20px",
                  height: "20px",
                  background: status === "Won" ? "#0def0d" : "#00ff001f",
                  cursor: status === "Won" ? "not-allowed" : "pointer",
                }}
                // onClick={status !== "Won" ? () => updateStatus("Won") : ErrorToast("Already been initialozed")}
                onClick={() => {
                  status != "Won"
                    ? updateStatus("Won")
                    : ErrorToast("Already been initialized");
                }}
              >
                <BsCheckLg style={{ display: status != "Won" && "none" }} />
              </div>
            </Col>
            <Col sm={2}>
              <div
                className="text-center text-dark rounded-circle"
                style={{
                  width: "20px",
                  height: "20px",
                  background: status === "Hold" ? "#fffe06" : "#faf90033",
                  cursor: status === "Hold" ? "not-allowed" : "pointer",
                }}
                onClick={() => {
                  status != "Hold"
                    ? updateStatus("Hold")
                    : ErrorToast("Already been initialized");
                }}
              >
                <BsCheckLg style={{ display: status != "Hold" && "none" }} />
              </div>
            </Col>
            <Col sm={2}>
              <div
                className="text-center text-dark rounded-circle"
                style={{
                  width: "20px",
                  height: "20px",
                  background: status === "Lost" ? "#ff0000" : "#ff000042",
                  cursor: status === "Lost" ? "not-allowed" : "pointer",
                }}
                onClick={() => {
                  status != "Lost"
                    ? updateStatus("Lost")
                    : ErrorToast("Already been initialized");
                }}
              >
                <BsCheckLg style={{ display: status != "Lost" && "none" }} />
              </div>
            </Col>
            {/* <div className="bg-warning rounded-circle" style={{width:"20px", height: "20px"}}></div>
                    <div className="bg-danger rounded-circle" style={{width:"20px", height: "20px"}}></div> */}
          </div>
          <div className="row">
            <Col sm={2}>
              <div className="fw-semibold" style={{ fontSize: "0.7rem" }}>
                Won
              </div>
            </Col>
            <Col sm={2}>
              <div className="fw-semibold" style={{ fontSize: "0.7rem" }}>
                Hold
              </div>
            </Col>
            <Col sm={2}>
              <div className="fw-semibold" style={{ fontSize: "0.7rem" }}>
                Lost
              </div>
            </Col>
          </div>
        </div>
      </div>
      {/* <hr /> */}
      <div className="pb-2" style={{ borderBottom: "1px solid #c8c9ca" }}>
        <span className="m-0 p-0 fw-semibold">Transfer Lead:</span>
        <span
          className="bg-primary text-white rounded py-1 px-3"
          style={{ cursor: "pointer" }}
          onClick={() => setShowTransfer(true)}
        >
          Transfer
        </span>
      </div>
      <div className="mt-3 pb-2">
        <span className="m-0 p-0 fw-semibold">Update Stage: </span>
        <Form.Select className="mt-2 border-primary">
          <option>Select Stage</option>
          {stages.map((data, index) => (
            <option>{data.title}</option>
          ))}
        </Form.Select>
      </div>
      <Modal
        size="md"
        show={showTransfer}
        onHide={() => setShowTransfer(false)}
        // style={{ marginLeft: "20%", marginTop: screenWidth > 1600 ? '0' : "18%" }}
      >
        <Modal.Header className="bg-primary">
          <Col sm={11}>
            <h4 className="text-white">Transfer Lead</h4>
          </Col>
          <Col sm={1} className="text-end">
            <MdClear
              className="fs-4 text-white"
              style={{ cursor: "pointer" }}
              onClick={() => setShowTransfer(false)}
            />
          </Col>
        </Modal.Header>
        <Modal.Body>
          <span className="m-0 p-0 fw-semibold">Transfer Lead To:</span>
          <div style={{ zIndex: 999, position: "relative" }}>
            <div className="my-2" style={{ width: "100%", background: "#fff" }}>
              <Autocomplete
                options={allUsers}
                noOptionText={"No match found"}
                onSearch={handleSearch}
                optionKey={`firstName`}
                showDrop={showDrop}
                setShowDrop={setShowDrop}
                assignedTo={assignedTo}
                setAssignedTo={setAssignedTo}
              />
            </div>
          </div>
          <Row className="pt-2">
            <Col sm={3}>
              <span
                className="m-0 py-1 px-3 rounded bg-primary text-white"
                style={{ cursor: "pointer" }}
                onClick={handleRequest}
              >
                Assign
              </span>
            </Col>
          </Row>
        </Modal.Body>
      </Modal>
    </div>
  );
};

export default Leadoptions;
