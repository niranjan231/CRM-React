import React, { useState, useEffect } from "react";
import { Button, Col, Modal, Row } from "react-bootstrap";
import { cubicleFullLogo } from "../../../assets/images";
import { useHistory } from "react-router-dom";
import { updateUser } from "../app/Hook/authHooks";
import { ErrorToast, SuccessToast } from "../components/toast";
import { useAcceptInvite } from "../app/Hook/userHooks";

const AcceptInvitation = () => {
  const [showDeclienInvitation, setShowDeclineInvitation] = useState(false);
  const [btnDisabled, setBtnDisabled] = useState(false);
  const history = useHistory();

  const orgId = localStorage.getItem("orgID");
  const orgName = localStorage.getItem("orgName");
  const userId = localStorage.getItem("userId");

  const { acceptInvite, loading, error, success } = useAcceptInvite();

  // Log component render
  console.log("AcceptInvitation component mounted.");

  // Check the URL token
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.search);
    const token = queryParams.get("token");
    console.log("Token from URL:", token);

    if (!token) {
      console.error("No token found in URL");
    }
  }, []);

  const acceptInvitation = async () => {
    setBtnDisabled(true);

    const queryParams = new URLSearchParams(window.location.search);
    const token = queryParams.get("token");
    console.log("Accepting invitation with token:", token);

    if (!token) {
      console.error("No token found in URL");
      ErrorToast("Invalid or missing invitation token.");
      setBtnDisabled(false);
      return;
    }

    try {
      const response = await acceptInvite(token);
      console.log("API Response:", response);

      SuccessToast("Invitation accepted");
      history.push(`/`);
    } catch (err) {
      console.error("Error accepting invitation:", err);
      ErrorToast("Unable to accept invitation");
    } finally {
      setBtnDisabled(false);
    }
  };

  return (
    <>
      <Row
        className="m-0 p-2 w-100 bg-white"
        style={{ boxShadow: "0 0 10px #c8c9ca", position: "sticky", top: 0 }}
      >
        <Col sm={3}>
          <Row className="m-0 p-0">
            <img
              src={cubicleFullLogo}
              alt=""
              style={{ width: "200px", height: "50px" }}
            />
          </Row>
        </Col>
      </Row>
      <div
        className="d-flex justify-content-center align-items-start w-100 bg-white py-5 row"
        style={{ height: "100vh" }}
      >
        <div
          className="w-25 bg-white rounded p-2 text-center py-5"
          style={{ boxShadow: "rgb(8 8 8) 0px 0px 35px -19px" }}
        >
          <h2 className="text-primary text-center w-100">
            You are invited to join
          </h2>
          <ul className="py-2" style={{ listStyleType: "none" }}>
            <li className="mb-2">
              Click on the{" "}
              <span className="text-success m-0 p-0 fw-bold">
                [Accept Invitation]
              </span>{" "}
              button below.
            </li>
            <li>
              Start experiencing the transformative power of our platform.
            </li>
          </ul>
          <div className="d-flex justify-content-center align-items-center w-100 mt-3">
            <div className="p-0 d-flex justify-content-between align-items-center">
              <Button
                variant="outline-success border border-success me-2"
                disabled={btnDisabled || loading}
                onClick={acceptInvitation}
              >
                {btnDisabled || loading ? "Processing..." : "Accept Invitation"}
              </Button>
              <Button
                variant="outline-danger border border-danger"
                onClick={() => setShowDeclineInvitation(true)}
              >
                Decline
              </Button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        show={showDeclienInvitation}
        onHide={() => setShowDeclineInvitation(false)}
      >
        <Modal.Body className="my-2">
          <Row className="mb-2 ms-1">
            <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
              Decline Invitation
            </Col>
            <Col sm={12} className="text-secondary text-center px-2 m-0 p-0">
              You want to decline the invitation?
            </Col>
          </Row>
          <div
            className="ms-2 w-100"
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              className="py-1 px-5 me-2 bg-danger text-white text-center text-p border border-danger"
              onClick={() => {
                console.log("Decline clicked - navigating to /");
                history.push("/");
              }}
              style={{ borderRadius: "4px", cursor: "pointer" }}
            >
              Yes
            </div>
            <div
              className="bg-white text-primary py-1 px-5 border border-primary text-center"
              onClick={() => {
                console.log("Decline cancelled.");
                setShowDeclineInvitation(false);
              }}
              style={{ borderRadius: "5px", cursor: "pointer" }}
            >
              No
            </div>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default AcceptInvitation;
