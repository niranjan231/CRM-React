import React from "react";
import { useForm } from "react-hook-form";
import { Row, Col, Card, Form, Button, Image } from "react-bootstrap";
import { Link } from "react-router-dom";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";

const SignupFormSection = ({
  auth1,
  form,
  inputType,
  showConfirm,
  disable,
  register: handleRegister, // Renamed to avoid conflict
  handleChange,
  setInputType,
  setShowConfirm,
}) => {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm();

  // Pre-fill fields with `form` data using React Hook Form's setValue
  React.useEffect(() => {
    Object.keys(form).forEach((key) => {
      setValue(key, form[key]);
    });
  }, [form, setValue]);

  // Submission handler
  const onSubmit = (data) => {
    console.log("Validated Data:", data);
    handleRegister(data); // Call parent-provided register function
  };

  return (
    <>
      <Image src={auth1} className="Image-fuild gradient-main" alt="images" />
      <Row className="justify-content-center" style={{ position: "absolute" }}>
        <Col md="10">
          <Card>
            <Card.Body>
              <h1 className="text-center fw-bold" style={{ fontSize: "3rem" }}>
                Cubicle
              </h1>
            </Card.Body>
          </Card>
          <Card className="card-transparent shadow-none d-flex justify-content-center mb-0 auth-card">
            <Card.Body>
              <h2 className="mb-2 text-center">Sign Up</h2>
              <p className="text-center">Create your account.</p>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Row>
                  <Col lg="6">
                    <Form.Group className="form-group">
                      <Form.Label htmlFor="firstName">
                        First Name <span className="text-danger  ms-1">*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        className="border border-primary"
                        id="firstName"
                        name="firstName"
                        placeholder="Enter first name"
                        {...register("firstName", {
                          required: "First Name is required",
                        })}
                        onChange={(e) => {
                          handleChange(e);
                          setValue("firstName", e.target.value); // Sync with Hook Form
                        }}
                      />
                      {errors.firstName && (
                        <small className="text-danger">
                          {errors.firstName.message}
                        </small>
                      )}
                    </Form.Group>
                  </Col>
                  <Col lg="6">
                    <Form.Group className="form-group">
                      <Form.Label htmlFor="lastName">
                        Last Name <span className="text-danger  ms-1">*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        className="border border-primary"
                        id="lastName"
                        name="lastName"
                        placeholder="Enter last name"
                        {...register("lastName", {
                          required: "Last Name is required",
                        })}
                        onChange={(e) => {
                          handleChange(e);
                          setValue("lastName", e.target.value);
                        }}
                      />
                      {errors.lastName && (
                        <small className="text-danger">
                          {errors.lastName.message}
                        </small>
                      )}
                    </Form.Group>
                  </Col>
                  <Col lg="12">
                    <Form.Group className="form-group">
                      <Form.Label htmlFor="email">
                        Email
                        <span className="text-danger  ms-1">*</span>
                      </Form.Label>
                      <Form.Control
                        type="email"
                        className="border border-primary"
                        id="email"
                        name="email"
                        placeholder="Enter email"
                        {...register("email", {
                          required: "Email is required",
                          pattern: {
                            value:
                              /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                            message: "Invalid email address",
                          },
                        })}
                        onChange={(e) => {
                          handleChange(e);
                          setValue("email", e.target.value);
                        }}
                      />
                      {errors.email && (
                        <small className="text-danger">
                          {errors.email.message}
                        </small>
                      )}
                    </Form.Group>
                  </Col>
                  <Col lg="12">
                    <Form.Group className="form-group">
                      <Form.Label htmlFor="phone">
                        Phone
                        <span className="text-danger ms-1">*</span>
                      </Form.Label>
                      <Form.Control
                        type="text"
                        className="border border-primary"
                        id="phone"
                        name="phone"
                        placeholder="Enter phone number"
                        {...register("phone", {
                          required: "Phone number is required",
                          pattern: {
                            value: /^\+?[0-9]*$/, // allows optional "+" at the start, followed by digits
                            message:
                              "Phone number must contain only numbers and optional leading +",
                          },
                        })}
                        onChange={(e) => {
                          handleChange(e);
                          const cleaned = e.target.value.replace(
                            /[^0-9+]/g,
                            ""
                          );
                          setValue("phone", cleaned);
                        }}
                      />
                      {errors.phone && (
                        <small className="text-danger">
                          {errors.phone.message}
                        </small>
                      )}
                    </Form.Group>
                  </Col>{" "}
                  {/*added phone into the phone field*/}
                  <Col lg="6" style={{ position: "relative" }}>
                    <Form.Group className="form-group">
                      <Form.Label htmlFor="password">
                        Password
                        <span className="text-danger  ms-1">*</span>
                      </Form.Label>
                      <Form.Control
                        type={inputType}
                        className="border border-primary"
                        id="password"
                        name="password"
                        placeholder="Enter password"
                        {...register("password", {
                          required: "Password is required",
                          minLength: {
                            value: 6,
                            message: "Password must be at least 6 characters",
                          },
                          pattern: {
                            value:
                              /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
                            message:
                              "Password must include uppercase, lowercase, number, and special character",
                          },
                        })}
                        onChange={(e) => {
                          handleChange(e);
                          setValue("password", e.target.value);
                        }}
                      />

                      {errors.password && (
                        <small className="text-danger">
                          {errors.password.message}
                        </small>
                      )}
                    </Form.Group>
                    {inputType === "password" ? (
                      <AiFillEyeInvisible
                        className="fs-4 text-primary"
                        onClick={() => setInputType("text")}
                        style={{
                          cursor: "pointer",
                          position: "absolute",
                          top: 35,
                          right: 30,
                        }}
                      />
                    ) : (
                      <AiFillEye
                        className="fs-4 text-primary"
                        onClick={() => setInputType("password")}
                        style={{
                          cursor: "pointer",
                          position: "absolute",
                          top: 35,
                          right: 30,
                        }}
                      />
                    )}
                  </Col>
                  <Col lg="6" style={{ position: "relative" }}>
                    <Form.Group className="form-group">
                      <Form.Label htmlFor="confirmPassword">
                        Confirm Password
                        <span className="text-danger  ms-1">*</span>
                      </Form.Label>
                      <Form.Control
                        type={showConfirm ? "text" : "password"}
                        className="border border-primary"
                        id="confirmPassword"
                        name="confirmPassword"
                        placeholder="Confirm password"
                        {...register("confirmPassword", {
                          required: "Confirm Password is required",
                          validate: (value) =>
                            value ===
                              document.getElementById("password").value ||
                            "Passwords do not match",
                        })}
                        onChange={(e) => {
                          handleChange(e);
                          setValue("confirmPassword", e.target.value);
                        }}
                      />
                      {errors.confirmPassword && (
                        <small className="text-danger">
                          {errors.confirmPassword.message}
                        </small>
                      )}
                    </Form.Group>
                    {!showConfirm ? (
                      <AiFillEyeInvisible
                        className="fs-4 text-primary"
                        onClick={() => setShowConfirm(true)}
                        style={{
                          cursor: "pointer",
                          position: "absolute",
                          top: 35,
                          right: 30,
                        }}
                      />
                    ) : (
                      <AiFillEye
                        className="fs-4 text-primary"
                        onClick={() => setShowConfirm(false)}
                        style={{
                          cursor: "pointer",
                          position: "absolute",
                          top: 35,
                          right: 30,
                        }}
                      />
                    )}
                  </Col>
                </Row>
                <div
                  className="d-flex justify-content-center"
                  style={{ cursor: disable ? "not-allowed" : "pointer" }}
                >
                  <Button
                    disabled={disable}
                    type="submit"
                    variant="btn btn-primary"
                  >
                    Sign Up
                  </Button>
                </div>
                <p className="mt-3 text-center">
                  Already have an Account{" "}
                  <Link to="/" className="text-underline">
                    Sign In
                  </Link>
                </p>
              </form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </>
  );
};

export default SignupFormSection;
