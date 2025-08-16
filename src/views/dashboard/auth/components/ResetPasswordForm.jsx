// import React, { useState } from "react";
// import { useHistory } from "react-router-dom";
// import { resetPassword } from "../../app/Hook/authHooks";
// import { ErrorToast, SuccessToast } from "../../components/toast";

// const ResetPasswordForm = () => {
//   const [password, setPassword] = useState("");
//   const [confirmPassword, setConfirmPassword] = useState("");
//   const [error, setError] = useState("");
//   const [successMessage, setSuccessMessage] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const history = useHistory();

// const handleSubmit = async (e) => {
//   e.preventDefault();
//   console.log("Form submission initiated.");

//   setError("");
//   setSuccessMessage("");
//   console.log("Cleared previous error and success messages.");

//   // Validate passwords
//   if (password !== confirmPassword) {
//     setError("Passwords do not match.");
//     console.error("Validation failed: Passwords do not match.");
//     return;
//   }

//   if (password.length < 8) {
//     setError("Password must be at least 8 characters long.");
//     console.error("Validation failed: Password too short.");
//     return;
//   }

//   setIsSubmitting(true);
//   console.log("Form validation passed. Preparing to extract reset token.");

//   try {
//     // Debugging window location
//     console.log("Window Location:", window.location);
//     console.log("Pathname:", window.location.pathname);

//     // Extract token from pathname
//     const pathname = window.location.pathname;
//     const token = pathname.split("/")[2]; // Extracting token assuming it's after `/reset-password/`
//     console.log("Extracted reset token:", token);

//     if (!token) {
//       setError("Invalid or missing reset token.");
//       console.error("Error: Token not found in pathname.");
//       setIsSubmitting(false);
//       return;
//     }

//     console.log("Calling resetPassword API with token and password.");
//     const response = await resetPassword(token, password);

//     if (response?.status === 200) {
//       SuccessToast("Password reset successfully. Redirecting to login page.");
//       console.log("Password reset successful. Response:", response);
//       setSuccessMessage("Password reset successfully. Redirecting...");
//       setTimeout(() => history.push("/login"), 3000);
//     } else if (response?.status === 422) {
//       ErrorToast("Link Expired.Please try again.");
//     }
//     else {
//       console.error("API Error: Unable to reset password. Response:", response);
//       setError("Unable to reset password. Please try again.");
//     }
//   } catch (err) {
//     console.error("Exception occurred during password reset:", err);
//     setError("An error occurred. Please try again.");
//   } finally {
//     console.log("Form submission process ended.");
//     setIsSubmitting(false);
//   }
// };

//   return (
//     <div className="flex items-center justify-center min-h-screen bg-gray-100">
//       <form
//         onSubmit={handleSubmit}
//         className="p-6 bg-white shadow-md rounded-lg w-full max-w-md"
//       >
//         <h2 className="text-xl font-bold mb-4">Reset New Password</h2>
//         {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
//         {successMessage && (
//           <p className="text-green-500 text-sm mb-4">{successMessage}</p>
//         )}
//         <div className="mb-4">
//           <label className="block text-gray-700 mb-1" htmlFor="password">
//             New Password
//           </label>
//           <input
//             type="password"
//             id="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             className="w-full p-2 border rounded-md"
//             placeholder="Enter new password"
//             required
//           />
//         </div>
//         <div className="mb-4">
//           <label className="block text-gray-700 mb-1" htmlFor="confirmPassword">
//             Confirm New Password
//           </label>
//           <input
//             type="password"
//             id="confirmPassword"
//             value={confirmPassword}
//             onChange={(e) => setConfirmPassword(e.target.value)}
//             className="w-full p-2 border rounded-md"
//             placeholder="Confirm new password"
//             required
//           />
//         </div>
//         <button
//           type="submit"
//           disabled={isSubmitting}
//           className={`w-full p-2 text-white rounded-md ${
//             isSubmitting ? "bg-gray-400" : "bg-blue-500 hover:bg-blue-600"
//           }`}
//         >
//           {isSubmitting ? "Submitting..." : "Reset Password"}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default ResetPasswordForm;
import React, { useState } from "react";
import { Row, Col, Form, Button } from "react-bootstrap";
import { Link, useHistory } from "react-router-dom";
import { resetPassword } from "../../app/Hook/authHooks";
import { ErrorToast, SuccessToast } from "../../components/toast";
import Card from "../../../../components/Card";
import { DotLottieReact } from "@lottiefiles/dotlottie-react";

const ResetPasswordForm = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const history = useHistory();

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submission initiated.");

    setError("");
    setSuccessMessage("");
    console.log("Cleared previous error and success messages.");

    // Validate passwords
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      console.error("Validation failed: Passwords do not match.");
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      console.error("Validation failed: Password too short.");
      return;
    }

    setIsSubmitting(true);
    console.log("Form validation passed. Preparing to extract reset token.");

    try {
      // Debugging window location
      console.log("Window Location:", window.location);
      console.log("Pathname:", window.location.pathname);

      // Extract token from pathname
      const pathname = window.location.pathname;
      const token = pathname.split("/")[2]; // Extracting token assuming it's after `/reset-password/`
      console.log("Extracted reset token:", token);

      if (!token) {
        setError("Invalid or missing reset token.");
        console.error("Error: Token not found in pathname.");
        setIsSubmitting(false);
        return;
      }

      console.log("Calling resetPassword API with token and password.");
      const response = await resetPassword(token, password);

      if (response?.status === 200) {
        SuccessToast("Password reset successfully. Redirecting to login page.");
        console.log("Password reset successful. Response:", response);
        setSuccessMessage("Password reset successfully. Redirecting...");
        setTimeout(() => history.push("/"), 3000);
      } else if (response?.status === 422) {
        ErrorToast("Link Expired.Please try again.");
      } else {
        console.error(
          "API Error: Unable to reset password. Response:",
          response
        );
        setError("Unable to reset password. Please try again.");
      }
    } catch (err) {
      console.error("Exception occurred during password reset:", err);
      setError("An error occurred. Please try again.");
    } finally {
      console.log("Form submission process ended.");
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="login-content">
        <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
          <div className="w-100" style={{ maxWidth: "500px" }}>
            <Card className="shadow-lg border-0">
              <Card.Body className="px-5 py-5">
                <Link
                  to="/dashboard"
                  className="navbar-brand d-flex align-items-center mb-4"
                >
                  <h2 className="mb-3 fw-bold">Cubicle</h2>
                </Link>
                <h4 className="mb-3 fw-bold">Create New Password</h4>
                <p className="mb-4 text-muted" style={{ lineHeight: "1.6" }}>
                  Your new password must be different from your previous
                  password and contain at least 8 characters with a mix of
                  letters, numbers, and special characters for better security.
                </p>

                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col lg="12" className="col-lg-12">
                      <Form.Group className="floating-label mb-3">
                        <Form.Label htmlFor="password" className="form-label">
                          New Password
                        </Form.Label>
                        <div className="position-relative">
                          <Form.Control
                            type={showPassword ? "text" : "password"}
                            id="password"
                            placeholder="Enter your new password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            className="py-3 pe-5"
                          />
                          <button
                            type="button"
                            className="btn position-absolute top-50 end-0 translate-middle-y me-3 p-0 border-0 bg-transparent"
                            onClick={() => setShowPassword(!showPassword)}
                          >
                            <i
                              className={`fa ${
                                showPassword ? "fa-eye-slash" : "fa-eye"
                              } text-muted`}
                            ></i>
                          </button>
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>

                  <Row>
                    <Col lg="12" className="col-lg-12">
                      <Form.Group className="floating-label mb-3">
                        <Form.Label
                          htmlFor="confirmPassword"
                          className="form-label"
                        >
                          Confirm New Password
                        </Form.Label>
                        <div className="position-relative">
                          <Form.Control
                            type={showConfirmPassword ? "text" : "password"}
                            id="confirmPassword"
                            placeholder="Confirm your new password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            className="py-3 pe-5"
                          />
                          <button
                            type="button"
                            className="btn position-absolute top-50 end-0 translate-middle-y me-3 p-0 border-0 bg-transparent"
                            onClick={() =>
                              setShowConfirmPassword(!showConfirmPassword)
                            }
                          >
                            <i
                              className={`fa ${
                                showConfirmPassword ? "fa-eye-slash" : "fa-eye"
                              } text-muted`}
                            ></i>
                          </button>
                        </div>
                      </Form.Group>
                    </Col>
                  </Row>

                  {/* Password Requirements */}
                  <div className="mb-3">
                    <small className="text-muted">Password must contain:</small>
                    <ul className="list-unstyled mt-1">
                      <li
                        className={`small ${
                          password.length >= 8 ? "text-success" : "text-muted"
                        }`}
                      >
                        <i
                          className={`fa ${
                            password.length >= 8 ? "fa-check" : "fa-circle"
                          } me-2`}
                        ></i>
                        At least 8 characters
                      </li>
                      <li
                        className={`small ${
                          /[A-Z]/.test(password) ? "text-success" : "text-muted"
                        }`}
                      >
                        <i
                          className={`fa ${
                            /[A-Z]/.test(password) ? "fa-check" : "fa-circle"
                          } me-2`}
                        ></i>
                        One uppercase letter
                      </li>
                      <li
                        className={`small ${
                          /[a-z]/.test(password) ? "text-success" : "text-muted"
                        }`}
                      >
                        <i
                          className={`fa ${
                            /[a-z]/.test(password) ? "fa-check" : "fa-circle"
                          } me-2`}
                        ></i>
                        One lowercase letter
                      </li>
                      <li
                        className={`small ${
                          /\d/.test(password) ? "text-success" : "text-muted"
                        }`}
                      >
                        <i
                          className={`fa ${
                            /\d/.test(password) ? "fa-check" : "fa-circle"
                          } me-2`}
                        ></i>
                        One number
                      </li>
                      <li
                        className={`small ${
                          /[!@#$%^&*(),.?":{}|<>]/.test(password)
                            ? "text-success"
                            : "text-muted"
                        }`}
                      >
                        <i
                          className={`fa ${
                            /[!@#$%^&*(),.?":{}|<>]/.test(password)
                              ? "fa-check"
                              : "fa-circle"
                          } me-2`}
                        ></i>
                        One special character
                      </li>
                    </ul>
                  </div>

                  {error && (
                    <div className="alert alert-danger py-2">{error}</div>
                  )}
                  {successMessage && (
                    <div className="alert alert-success py-2">
                      {successMessage}
                    </div>
                  )}

                  <Button
                    className="mt-3 py-3 px-4 w-100"
                    type="submit"
                    variant="primary"
                    disabled={isSubmitting}
                    size="lg"
                  >
                    {isSubmitting ? "Updating Password..." : "Update Password"}
                  </Button>

                  <div className="text-center mt-4">
                    <p className="text-muted">
                      Remember your password?
                      <Link
                        to="/login"
                        className="text-primary ms-2 text-decoration-none fw-semibold"
                      >
                        Back to Login
                      </Link>
                    </p>
                  </div>

                  <div className="mt-4 p-3 bg-light rounded">
                    <small className="text-muted">
                      <strong>Security Tip:</strong> Choose a unique password
                      that you haven't used before. Consider using a password
                      manager to generate and store strong passwords securely.
                    </small>
                  </div>
                </Form>
              </Card.Body>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
};

export default ResetPasswordForm;
