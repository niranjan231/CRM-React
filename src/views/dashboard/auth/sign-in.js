import React, { useState } from "react";
import { Row, Col, Image } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import { SignInForm } from "./components/signin/SignInForm";
import CardHeader from "./components/signin/CardHeader";
import auth1 from "../../../assets/images/auth/01.png";
import LeftImageSection from "./components/LeftImageSection";
import { cubicle2 } from "../../../assets/images";

const SignIn = () => {
  const [org, setOrg] = useState("");
  const [is2FAEnabled, setIs2FAEnabled] = useState(false); // ⬅️ new state

  return (
    <section className="login-content">
      <Row className="m-0 align-items-center bg-white vh-100">
        <Col
          md={6}
          className="d-none d-md-flex justify-content-center align-items-center p-0 mt-n1 vh-100 overflow-hidden"
        >
          <LeftImageSection cubicle2={cubicle2} />
        </Col>
        <Col md={6} className="d-flex justify-content-center align-items-center p-0 vh-100 position-relative">
          <Image src={auth1} className="Image-fluid gradient-main" alt="background" />
          <Row className="justify-content-center position-absolute">
            <Col md={10}>
              <CardHeader title="Cubicle" />
              <SignInForm
                org={org}
                setIs2FAEnabled={setIs2FAEnabled} // ⬅️ pass setter
                is2FAEnabled={is2FAEnabled}       // ⬅️ pass current status
              />
            </Col>
          </Row>
        </Col>
      </Row>
    </section>
  );
};

export default SignIn;
