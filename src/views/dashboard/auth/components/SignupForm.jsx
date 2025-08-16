import React, { useState } from "react";
import { Row, Col } from "react-bootstrap";
import SignupSuccessModal from "./SignupSuccessModal";
import LeftImageSection from "./LeftImageSection";
import SignupFormSection from "./SignupFormSection";

const SignupForm = ({
  cubicle2,
  auth1,
  form,
  inputType,
  showConfirm,
  disable,
  register,
  handleChange,
  setInputType,
  setShowConfirm,
  createOrg,
  setCreateOrg,
}) => {
  return (
    <section className="login-content style={{ overflowX: 'hidden' }}">
      <Row className="m-0 align-items-center bg-white vh-100">
        {/* Left Image Section */}
        <Col
          md={6}
          className="d-none d-md-flex justify-content-center align-items-center p-0 mt-n1 vh-100 overflow-hidden"
        >
          <LeftImageSection cubicle2={cubicle2} />
        </Col>

        {/* Signup Form Section */}
        <Col
          md={6}
          className="d-flex justify-content-center align-items-center p-0 vh-100"
          style={{ position: "relative" }}
        >
          <SignupFormSection
            auth1={auth1}
            form={form}
            inputType={inputType}
            showConfirm={showConfirm}
            disable={disable}
            register={register}
            handleChange={handleChange}
            setInputType={setInputType}
            setShowConfirm={setShowConfirm}
          />
        </Col>
      </Row>

      {/* Modal */}
      <SignupSuccessModal createOrg={createOrg} setCreateOrg={setCreateOrg} />
    </section>
  );
};

export default SignupForm;
