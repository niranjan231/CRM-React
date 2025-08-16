// import React, { useState } from "react";
// import { Row, Col, Form, Button } from "react-bootstrap";
// import { Link, useHistory } from "react-router-dom";
// import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
// import { signInUser } from "../../../app/Hook/authHooks";
// import { ErrorToast, SuccessToast } from "../../../components/toast";
// import { twofaLogin } from "../../../app/Hook/authHooks";
// import { useEffect } from "react";
// import { Card } from "react-bootstrap";


// export const SignInForm = ({ org }) => {
//   const [form, setForm] = useState({});
//   const [inputType, setInputType] = useState("password");
//   const [disable, setDisable] = useState(false);
//   const history = useHistory();
//   const [otp, setOtp] = useState("");
// const [is2FARequired, setIs2FARequired] = useState(false);
// const [tempToken, setTempToken] = useState(""); // store token until OTP is verified


//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };
// const handleSuccessfulLogin = (data) => {
//   const token = data.token;
//   const orgToken = data.orgtoken;
//   const { orgId, firstName, orgEmail, id, orgName } = data.data;

//   const sessionData = {
//     loginToken: token,
//     orgToken,
//     adminEmail: form.email,
//     orgId,
//     orgName,
//     orgEmail,
//     userId: id,
//   };

//   localStorage.setItem("authSession", JSON.stringify(sessionData));
//   localStorage.setItem("loginToken", token);
//   localStorage.setItem("orgToken", orgToken);
//   localStorage.setItem("AdminEmail", form.email);
//   localStorage.setItem("orgID", orgId);
//   localStorage.setItem("orgName", orgName);
//   localStorage.setItem("orgEmail", orgEmail);
//   localStorage.setItem("userId", id);

//   SuccessToast("Logged in successfully");
//   history.push(`${orgName}/dashboard`);
//   window.location.reload();
// };
// const handleOtpVerify = async (e) => {
//   e.preventDefault();
//   try {
//     const response = await twofaLogin({ otp,uid }); // assuming API accepts { otp }
    
//     if (response.status === 200) {
//       SuccessToast("2FA Verified Successfully");
//       // Use the tempToken and continue login
//       handleSuccessfulLogin({ ...response.data, token: tempToken });
//     }
//   } catch (err) {
//     ErrorToast("Invalid OTP or verification failed.");
//   }
// };

//   const logIn = (e) => {
//     e.preventDefault();
//     setDisable(true);
//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//     console.log("Form data before validation:", form);

//     if (!form.email || !form.password) {
//       console.error("Validation failed: Missing required fields.");
//       ErrorToast("Please fill in all required fields");
//       setDisable(false);
//       return;
//     }


//   console.log("Sending login request to API with form data:", form);
//   localStorage.removeItem("authSession");
// localStorage.removeItem("loginToken");
//  localStorage.removeItem("orgToken");
//   localStorage.removeItem("AdminEmail");
//   localStorage.removeItem("orgID");
//   localStorage.removeItem("orgName");
//   localStorage.removeItem("orgEmail");
//   localStorage.removeItem("userId");

// // optionally clear other user-related localStorage items too

//   signInUser(form)
//     .then((response) => {
//       console.log("API response:", response);
// //  if (response.status === 200) {
// //   const token = response.data.token;
// //   const orgToken = response.data.orgtoken;
// //   const { orgId, firstName, orgEmail, id, orgName } = response.data.data;

// //   const sessionData = {
// //     loginToken: token,
// //     orgToken,
// //     adminEmail: form.email,
// //     orgId,
// //     orgName,
// //     orgEmail,
// //     userId: id,
// //   };

// //   // ✅ New unified object (for future use + cross-tab logout)
// //   localStorage.setItem("authSession", JSON.stringify(sessionData));

// //   // ✅ Existing individual keys (to avoid refactoring existing code)
// //   localStorage.setItem("loginToken", token);
// //   localStorage.setItem("orgToken", orgToken);
// //   localStorage.setItem("AdminEmail", form.email);
// //   localStorage.setItem("orgID", orgId);
// //   localStorage.setItem("orgName", orgName);
// //   localStorage.setItem("orgEmail", orgEmail);
// //   localStorage.setItem("userId", id);

// //   console.log("Session stored:", sessionData);

// //   SuccessToast("Logged in successfully");
// //   history.push(`${orgName}/dashboard`);
// //   window.location.reload();

// // }
//  if (response.status === 200 && response.data.message === "2FA enabled") {
//       // OTP flow
//       setIs2FARequired(true);
//       setTempToken(response.data.token); // temporarily store token
//       SuccessToast("2FA enabled. Enter your OTP to continue.");
//       return;
//     }

//     if (response.status === 200) {
//       handleSuccessfulLogin(response.data);
//     }

//     })
//     .catch((error) => {
//       console.error("Login failed. Error:", error);
//       setDisable(false);
//       ErrorToast(
//         error.response?.status === 400
//           ? "Invalid credentials."
//           : "An error occurred. Please try again later."
//       );
//     });
// }; //added aith session object in local storage to have all values in a sngle object stored and cleared stales values before sgning in so that in another tab when user signin with different email he cannot see another tab user organisation
// //  useEffect(() => {
// //     setForm({ email: "", password: "" });
// //   }, []);//to clear autofilled form


//     // console.log("Sending login request to API with form data:", form);
//     // signInUser(form)
//     //   .then((response) => {
//     //     console.log("API response:", response);
//     //     if (response.status === 200) {
//     //       console.log("Login successful. Response data:", response.data.data);
//     //       SuccessToast("Logged in successfully");
//     //       const { orgId, email, id, token, orgName,firstName,phone } =
//     //         response.data.data;
//     //       localStorage.setItem("orgID", orgId);
//     //       console.log(response.data?.data.orgId, "org at signin");
//     //       localStorage.setItem("orgName", orgName);
//     //       localStorage.setItem("orgEmail", email);
//     //       localStorage.setItem("userId", id);
//     //        localStorage.setItem("AdminContact", phone);
//     //         localStorage.setItem("ContactName", firstName);
//     //       localStorage.setItem("user_token", token);
//     //       history.push(`${orgName}/dashboard`);
//     //     }
//     //   })
//     //   .catch((error) => {
//     //     console.error("Login failed. Error:", error);
//     //     setDisable(false);
//     //     ErrorToast(
//     //       error.response?.status === 400
//     //         ? "Invalid credentials."
//     //         : error.response?.data?.message
//     //     );
//     //   });
//        return (

//     <Card className="card-transparent shadow-none d-flex justify-content-center mb-0 auth-card">
//       <Card.Body>
//         <form onSubmit={logIn} noValidate>
//           <Row>
//             <Col lg="12">
//               <Form.Group>
//                 <Form.Label>
//                   Email
//                   <span className="text-danger  ms-1">*</span>
//                 </Form.Label>
//                 <Form.Control
//                   type="email"
//                   name="email"
//                   placeholder="Enter email"
//                   onChange={handleChange}
//                   className="border border-primary"
//                   required
//                 />
//               </Form.Group>
//             </Col>
//             <Col lg="12" className="position-relative">
//               <Form.Group>
//                 <Form.Label>
//                   Password
//                   <span className="text-danger  ms-1">*</span>
//                 </Form.Label>
//                 <Form.Control
//                   type={inputType}
//                   name="password"
//                   placeholder="Enter password"
//                   onChange={handleChange}
//                   className="border border-primary"
//                   required
//                 />
//                 {inputType === "password" ? (
//                   <AiFillEyeInvisible
//                     className="fs-4 text-primary position-absolute"
//                     style={{ cursor: "pointer", top: "35px", right: "30px" }}
//                     onClick={() => setInputType("text")}
//                   />
//                 ) : (
//                   <AiFillEye
//                     className="fs-4 text-primary position-absolute"
//                     style={{ cursor: "pointer", top: "35px", right: "30px" }}
//                     onClick={() => setInputType("password")}
//                   />
//                 )}
//               </Form.Group>
//             </Col>
//             {is2FARequired && (
//   <Form.Group className="mt-3">
//     <Form.Label>Enter OTP</Form.Label>
//     <Form.Control
//       type="text"
//       name="otp"
//       value={otp}
//       onChange={(e) => setOtp(e.target.value)}
//       placeholder="Enter OTP"
//       className="border border-primary"
//       required
//     />
//   </Form.Group>
// )}

//             <Col lg="12" className="d-flex justify-content-between my-3">
//               <Form.Check>
//                 <Form.Check.Input type="checkbox" id="rememberMe" />
//                 <Form.Check.Label htmlFor="rememberMe">
//                   Remember Me
//                 </Form.Check.Label>
//               </Form.Check>
//               <Link to="/auth/recoverpw">Forgot Password?</Link>
//             </Col>
//           </Row>
//           <Button
//             type="submit"
//             disabled={disable}
//             variant="primary"
//             className="w-100"
//           >
//             Sign In
//           </Button>
//           <p className="mt-3 text-center">
//             Don’t have an account?{" "}
//             <Link to="/signup">Click here to sign up</Link>.
//           </p>
//         </form>
//       </Card.Body>
//     </Card>

//   );
//   };

 


import React, { useState } from "react";
import { Row, Col, Form, Button, Card } from "react-bootstrap";
import { Link, useHistory } from "react-router-dom";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import {
  signInUser,
  twofaLogin,
  pwlessLogin,
  otpLogin
} from "../../../app/Hook/authHooks";
import { ErrorToast, SuccessToast } from "../../../components/toast";

export const SignInForm = ({ org }) => {
  const [form, setForm] = useState({});
  const [inputType, setInputType] = useState("password");
  const [disable, setDisable] = useState(false);
  const [otp, setOtp] = useState("");
  const [is2FARequired, setIs2FARequired] = useState(false);
  const [isPasswordless, setIsPasswordless] = useState(false);
  const [showPasswordlessOtp, setShowPasswordlessOtp] = useState(false);
  const [tempToken, setTempToken] = useState("");
  const [uid, setUid] = useState("");
  const history = useHistory();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSuccessfulLogin = (data) => {
    const token = data.token;
    const orgToken = data.orgtoken;
    const { orgId, orgEmail, id, orgName ,firstName} = data.data;

    const sessionData = {
      loginToken: token,
      orgToken,
      adminEmail: form.email,
      orgId,
      orgName,
      orgEmail,
      userId: id,
      fisrtName: firstName
    };

    localStorage.setItem("authSession", JSON.stringify(sessionData));
    localStorage.setItem("loginToken", token);
    localStorage.setItem("orgToken", orgToken);
    localStorage.setItem("AdminEmail", form.email);
    localStorage.setItem("orgID", orgId);
    localStorage.setItem("orgName", orgName);
    localStorage.setItem("orgEmail", orgEmail);
    localStorage.setItem("userId", id);
   localStorage.setItem("firstName", firstName);
    SuccessToast("Logged in successfully");
    history.push(`${orgName}/dashboard`);
    window.location.reload();
  };

  const handleOtpVerify = async (e) => {
    e.preventDefault();
    if (!otp || !uid) return ErrorToast("OTP or UID missing");

    try {
      const response = await twofaLogin({ uid, otp });
      if (response.status === 200) {
        SuccessToast("2FA Verified Successfully");
        handleSuccessfulLogin({ ...response.data, token: tempToken });
      }
    } catch (err) {
      ErrorToast("Invalid OTP or verification failed.");
    }
  };

  const logIn = (e) => {

    e.preventDefault();
    setDisable(true);

    if (!form.email || (!isPasswordless && !form.password)) {
      ErrorToast("Please fill in all required fields");
      setDisable(false);
      return;
    }

    if (isPasswordless && showPasswordlessOtp) {
      otpLogin(form.email, otp)
        .then((res) => {
          if (res.status === 200) {
            SuccessToast("Passwordless login successful");
            handleSuccessfulLogin(res.data);
          }
        })
        .catch(() => ErrorToast("Invalid OTP"))
        .finally(() => setDisable(false));
    } else if (isPasswordless) {
      pwlessLogin(form.email)
        .then((res) => {
          if (res.status === 200) {
            SuccessToast("OTP sent to email");
            setShowPasswordlessOtp(true);
          }
        })
        .catch(() => ErrorToast("Failed to send OTP"))
        .finally(() => setDisable(false));
    } else {
      localStorage.clear();
      signInUser(form)
        .then((res) => {
          if (res.status === 200 && res.data.message === "2FA enabled") {
            setIs2FARequired(true);
            setTempToken(res.data.token);
            setUid(res.data.uid);
            SuccessToast("2FA enabled. Please enter OTP.");
          } else if (res.status === 200) {
            handleSuccessfulLogin(res.data);
          }
        })
        .catch((error) => {
          ErrorToast(
            error.response?.status === 400
              ? "Invalid credentials."
              : error.response?.data?.message || "Login failed."
          );
        })
        .finally(() => setDisable(false));
    }
  };


//   // ✅ New unified object (for future use + cross-tab logout)
//   localStorage.setItem("authSession", JSON.stringify(sessionData));

//   // ✅ Existing individual keys (to avoid refactoring existing code)
//   localStorage.setItem("loginToken", token);
//   localStorage.setItem("orgToken", orgToken);
//   localStorage.setItem("AdminEmail", form.email);
//   localStorage.setItem("orgID", orgId);
//   localStorage.setItem("orgName", orgName);
//   localStorage.setItem("orgEmail", orgEmail);
//   localStorage.setItem("userId", id);

//   console.log("Session stored:", sessionData);

//   SuccessToast("Logged in successfully");
//   history.push(`${orgName}/dashboard`);
//   window.location.reload();

// }

//     })
//     .catch((error) => {
//       console.error("Login failed. Error:", error);
//       setDisable(false);
//       ErrorToast(
//         error.response?.status === 400
//           ? "Invalid credentials."
//           : "An error occurred. Please try again later."
//       );
//     });
// };
//        return (


  const togglePasswordless = () => {
    setIsPasswordless(!isPasswordless);
    setIs2FARequired(false);
    setShowPasswordlessOtp(false);
    setOtp("");
  };


  return (
    <Card className="card-transparent shadow-none d-flex justify-content-center mb-0 auth-card">
      <Card.Body>
        <form onSubmit={is2FARequired ? handleOtpVerify : logIn} noValidate>
          <Row>
            <Col lg="12">
              <Form.Group>
                <Form.Label>
                  Email <span className="text-danger">*</span>
                </Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Enter email"
                  onChange={handleChange}
                  className="border border-primary"
                  required
                />
              </Form.Group>
            </Col>

            {!isPasswordless && (
              <Col lg="12" className="position-relative">
                <Form.Group>
                  <Form.Label>
                    Password <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type={inputType}
                    name="password"
                    placeholder="Enter password"
                    onChange={handleChange}
                    className="border border-primary"
                    required
                  />
                  {inputType === "password" ? (
                    <AiFillEyeInvisible
                      className="fs-4 text-primary position-absolute"
                      style={{ cursor: "pointer", top: "35px", right: "30px" }}
                      onClick={() => setInputType("text")}
                    />
                  ) : (
                    <AiFillEye
                      className="fs-4 text-primary position-absolute"
                      style={{ cursor: "pointer", top: "35px", right: "30px" }}
                      onClick={() => setInputType("password")}
                    />
                  )}
                </Form.Group>
              </Col>
            )}

            {(is2FARequired || showPasswordlessOtp) && (
              <Col lg="12">
                <Form.Group className="mt-3">
                  <Form.Label>Enter OTP</Form.Label>
                  <Form.Control
                    type="text"
                    name="otp"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="Enter OTP"
                    className="border border-primary"
                    required
                  />
                </Form.Group>
              </Col>
            )}

            <Col lg="12" className="d-flex justify-content-between my-3">
              {!isPasswordless && (
                <>
                  <Form.Check>
                    <Form.Check.Input type="checkbox" id="rememberMe" />
                    <Form.Check.Label htmlFor="rememberMe">
                      Remember Me
                    </Form.Check.Label>
                  </Form.Check>
                  <Link to="/auth/recoverpw">Forgot Password?</Link>
                </>
              )}
            </Col>
          </Row>

          <Button
            type="submit"
            disabled={disable}
            variant="primary"
            className="w-100"
          >
            {is2FARequired
              ? "Verify OTP"
              : isPasswordless
              ? showPasswordlessOtp
                ? "Sign In with OTP"
                : "Send OTP"
              : "Sign In"}
          </Button>

          <p className="mt-3 text-center">
            {isPasswordless ? (
              <>
                Want to use password login?{" "}
                <span
                  className="text-primary"
                  style={{ cursor: "pointer" }}
                  onClick={togglePasswordless}
                >
                  Sign in with password
                </span>
              </>
            ) : (
              <>
                Prefer OTP?{" "}
                <span
                  className="text-primary"
                  style={{ cursor: "pointer" }}
                  onClick={togglePasswordless}
                >
                  Passwordless login
                </span>
              </>
            )}
          </p>

          <p className="mt-2 text-center">
            Don’t have an account?{" "}
            <Link to="/signup">Click here to sign up</Link>.
          </p>
        </form>
      </Card.Body>
    </Card>
  );
};
