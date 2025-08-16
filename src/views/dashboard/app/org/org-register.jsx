// import React, { useEffect, useState } from "react";
// import { Col, Row, Form, Card, Button } from "react-bootstrap";
// import { Toaster } from "react-hot-toast";
// import { createOrg, getOrgById } from "../Hook/orgHooks";
// import { ErrorToast, SuccessToast } from "../../components/toast";
// import { useHistory } from "react-router-dom/cjs/react-router-dom.min";
// import RegisterOrg from "./components/registerOrg";
// import OrgInfo from "./components/org-info-fields/org-info";
// import useOrgStore from "../store/orgStore/orgStore"; // Import Zustand store

// const OrgRegister = ({ isSignin }) => {
//   const validated = false;
//   const history = useHistory();
//   const { form } = useOrgStore(); // Access form state from Zustand store
//   const [lastActiveOrg, setLastActiveOrg] = useState(null); // State to hold last active organization

//   useEffect(() => {
//     // Fetch the last active organization from localStorage
//     const activeOrg = JSON.parse(localStorage.getItem("lastActiveOrg"));
//     setLastActiveOrg(activeOrg);
//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Payload being sent to the API:", form); // Log the form data

//     createOrg(form)
//       .then((response) => {
//         console.log(response); //returns orgid and org token
//         if (response.status === 201) {
//           SuccessToast("Organization created successfully"); //success toast for org creation

//           const orgId = response.data?.orgId || response?.orgId;
//           const orgToken = response?.data?.orgtoken || response?.orgtoken;
//           console.log(orgId, orgToken)
//           if (orgId && orgToken) {
//             localStorage.setItem("orgId", orgId);
//             localStorage.setItem("orgToken", orgToken);  //setting org token and orgid in local storage

//             console.log(
//               "orgId and orgToken set in local storage in create org"
//             );

//             const fetchOrgDetails = async (orgId) => {
//               try {
//                 const response = await getOrgById(orgId);//fetching org details by id to get org name , email
//                 console.log("Response in getOrgById", response);

//                 if (response.status === 200 || response.status === 201) {
//                   const { organization } = response?.data || {};

//                   if (
//                     organization?.name &&
//                     organization?.contactEmail &&
//                     organization?.id
//                   ) {
//                     const orgName = organization.name;
//                     const orgEmail = organization.contactEmail;
//                     const orgId = organization.id;

//                     localStorage.setItem("orgName", orgName);
//                     localStorage.setItem("orgEmail", orgEmail);
//                     localStorage.setItem("orgId", orgId); //setting all the fetched values

//                     console.log(
//                       "Organization values set in local storage",
//                       orgId,
//                       orgName,
//                       orgEmail
//                     );

//                     // Redirect to dashboard with organization name in the path
//                     window.location.href = `/${orgName}/dashboard`;  //navigating to dashboard
//                   } else {
//                     console.error("Invalid organization data in response");
//                   }
//                 } else {
//                   console.error("Failed to fetch organization details");
//                 }
//               } catch (error) {
//                 console.error("Error fetching organization details:", error);
//               }
//             };

//             fetchOrgDetails(orgId);
//           }
//         } else if (response.status === 409) {
//           ErrorToast("Organization already exists");
//         } else {
//           ErrorToast("Unable to update organization");
//         }
//       })
//       .catch(() => {
//         ErrorToast("Something went wrong");
//       });
//   };

//   const handleNavigateToDashboard = () => {
//     if (lastActiveOrg) {
//       const orgName = lastActiveOrg.name; // Assuming the org object contains a 'name' field
//       history.push(`/${orgName}/dashboard`);
//     } else {
//       ErrorToast("No active organization found.");
//     }
//   };

//   if (isSignin) {
//     // Render options for signin
//     return (
//       <div
//         className="px-5 py-3"
//         style={{ height: "100vh", width: "100vw", backgroundSize: "cover" }}
//       >
//         <Toaster />
//         <Row className="justify-content-center align-items-center">
//           <Col md={6}>
//             <Card className="p-4 text-center">
//               <h1 className="text-primary mb-4">Welcome Back!</h1>
//               <p>Select an option below:</p>
//               <div className="d-flex justify-content-around">
//                 <Button variant="primary" onClick={handleSubmit}>
//                   Create a New Organization
//                 </Button>
//                 <Button variant="secondary" onClick={handleNavigateToDashboard}>
//                   Go to Dashboard
//                 </Button>
//               </div>
//             </Card>
//           </Col>
//         </Row>
//       </div>
//     );
//   }

//   // Render organization registration form
//   return (
//     <div
//       className="px-5 py-3"
//       style={{ height: "100vh", width: "100vw", backgroundSize: "cover" }}
//     >
//       <Toaster />
//       <Row>
//         <div className="d-flex justify-content-center align-items-center">
//           <h1 className="text-center w-25 text-primary bg-white p-3 rounded">
//             Register Organization
//           </h1>
//         </div>
//         <Col className="text-dark m-3 d-flex justify-content-center align-items-center w-100">
//           <Form noValidate validated={validated} onSubmit={handleSubmit}>
//             <div
//               className="w-100 bg-white rounded"
//               style={{ minWidth: "75vw" }}
//             >
//               <Card className="mb-0">
//                 <Card.Header>
//                   <div className="header-title">
//                     <h4 className="card-title text-primary fw-bold">
//                       About Organization
//                     </h4>
//                   </div>
//                 </Card.Header>
//                 <OrgInfo />
//                 <RegisterOrg />
//               </Card>
//             </div>
//           </Form>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default OrgRegister;
import React, { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";
import { Row, Col, Form, Container } from "react-bootstrap";
import Card from "../../../../components/Card";
import { toast, Toaster } from "react-hot-toast";
import { API } from "../../../../backend";
import { getCity, getCountries, getState } from "../Hook/CustomHooks";
import "../btnstyle.css";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import "react-phone-number-input/style.css";
import { addClient } from "../Hook/clientHooks";
import { getFirmList } from "../Hook/firmHooks";
import { ErrorToast, SuccessToast, WarningToast } from "../../components/toast";
import { addRecentActivity } from "../Hook/recentActivityHooks";
import topHeader from "../../../../assets/images/dashboard/top-header.png";
import topHeader1 from "../../../../assets/images/dashboard/top-header1.png";
import topHeader2 from "../../../../assets/images/dashboard/top-header2.png";
import topHeader3 from "../../../../assets/images/dashboard/top-header3.png";
import topHeader4 from "../../../../assets/images/dashboard/top-header4.png";
import topHeader5 from "../../../../assets/images/dashboard/top-header5.png";
import axios from "axios";

import OurFirms from "../firm/components/OurFirms";
import { getOrgById, createOrg } from "../Hook/orgHooks";
import useOrgStore from "../store/orgStore/orgStore";
import OrgCityStateCountry from "./components/org-info-fields/orgCityStateCountry";
import { getUserProfile } from "../Hook/userHooks";
const OrgRegister = () => {
  const { form, setFormFields } = useOrgStore(); // Access form state from Zustand store
  console.log("form for org store ", form);
  const [errors, setErrors] = useState({}); //sate for errors
const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const setFormField = useOrgStore((state) => state.setFormField);
   const orgEmail = localStorage.getItem("AdminEmail");
   const orgcontact = localStorage.getItem("orgContact");
  const orgAdminName = localStorage.getItem("orgAdminName"); // fetched contact name
  


  const [formData, setFormData] = useState({});

  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [clientState, setClientState] = useState("");

  const [clientCity, setClientCity] = useState("");

  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const [validated, setValidated] = useState(false);

  const history = useHistory();
  // const handleChange = (e) => {
  //   const { name, value, type, files } = e.target;
  //   const fieldValue = type === "file" ? files[0] : value;

  //   console.log("Input Changed: ", { name, value: fieldValue });

  //   setFormField(name, fieldValue);

  //   console.log("Updated Form State:", useOrgStore.getState().form);
  // };
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    const fieldValue = type === "file" ? files[0] : value;

    console.log("Input Changed:", { name, value: fieldValue });

    // Update form field in the store
    useOrgStore.getState().setFormField(name, fieldValue);

    // Log the updated form state
    const updatedForm = useOrgStore.getState().form;
    console.log("Updated Form State:", updatedForm);
  };

  const handleSubmit = (e) => {
    console.log("handle submit being called");
    console.log("Form Values Before Validation:", useOrgStore.getState().form);

    e.preventDefault();

    // Validation errors object
    const errors = {};

    // Perform validations for each field
  if (!form.name || form.name.trim() === "") {
  errors.name = "Organization Name is required.";
} else if (/\s/.test(form.name)) {
  errors.name = "Spaces are not allowed in the Organization Name.";
}

    // Perform validations for each field

    // if (!form.contactEmail || form.contactEmail.trim() === "") {
    //   errors.contactEmail = "Admin Email is required.";
    // } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) {
    //   errors.contactEmail = "Invalid email format.";
    // }
    // if (!form.contactPhone || form.contactPhone.trim() === "") {
    //   errors.contactPhone = "Admin Contact is required.";
    // } else if (!/^\d{10}$/.test(form.contactPhone)) {
    //   errors.contactPhone = "Admin Contact must be a 10-digit number.";
    // }
    if (!form.address || form.address.trim() === "") {
      errors.address = "Street Address is required.";
    }
    if (!form.pinCode || form.pinCode.trim() === "") {
      errors.pinCode = "Pincode / Zipcode is required.";
    } else if (!/^\d{6}$/.test(form.pinCode)) {
      errors.pinCode = "Pincode must be a 6-digit number.";
    }
   
    if (!form.orgCountry || form.orgCountry.trim() === "") {
      errors.country = "Country is required.";
    }

    // If errors are found, display them and stop submission
    if (Object.keys(errors).length > 0) {
      console.error("Validation errors:", errors);
      setErrors(errors); // Set errors to the state for rendering error messages
      return;
    } // added error handling
    console.log("Payload being sent to the API:", form); // Log the form data
    setErrors({}); // Clear errors after successful validation

    createOrg(form)
      .then((response) => {
        console.log(response); //returns orgid and org token
        if (response.status === 201) {
          SuccessToast("Organization created successfully"); //success toast for org creation

          const orgId = response.data?.orgId || response?.orgId;
          const orgToken = response?.data?.orgtoken || response?.orgtoken;
          console.log(orgId, orgToken);
          if (orgId && orgToken) {
            localStorage.setItem("orgId", orgId);
            localStorage.setItem("orgToken", orgToken); //setting org token and orgid in local storage

            console.log(
              "orgId and orgToken set in local storage in create org"
            );

            const fetchOrgDetails = async (orgId) => {
              try {
                const response = await getOrgById(orgId); //fetching org details by id to get org name , email
                console.log("Response in getOrgById", response);

                if (response.status === 200 || response.status === 201) {
                  const { organization } = response?.data || {};

                  if (organization?.name && organization?.id) {
                    const orgName = organization.name;

                    const orgId = organization.id;

                    localStorage.setItem("orgName", orgName);

                    localStorage.setItem("orgId", orgId); //setting all the fetched values

                    console.log(
                      "Organization values set in local storage",
                      orgId,
                      orgName
                    );

                    // Redirect to dashboard with organization name in the path
                    window.location.href = `/${orgName}/dashboard`; //navigating to dashboard
                  } else {
                    console.error("Invalid organization data in response");
                  }
                } else {
                  console.error("Failed to fetch organization details");
                }
              } catch (error) {
                console.error("Error fetching organization details:", error);
              }
            };

            fetchOrgDetails(orgId);
          }
        } else if (response.status === 409) {
          ErrorToast("Organization already exists");
        } else {
          ErrorToast("Unable to update organization");
        }
      })
      .catch((err) => {
        console.log(err);
        ErrorToast(err?.response?.data?.message);
      });
  };
//  useEffect(() => {
//   const fetchProfile = async () => {
//     try {
//       const response = await axios.get("http://localhost:5001/api/auth/getprofile", {
//         withCredentials: true,
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("loginToken")}`,
//         },
//       });

//       const user = response.data.user;

//       // Save name, email, and phone in localStorage
//       localStorage.setItem("orgAdminName", `${user.firstName} ${user.lastName}`);
//       localStorage.setItem("orgEmail", user.email);
//       localStorage.setItem("orgContact", user.phone);
//         useOrgStore.getState().setFormFields({
//     contactPhone: user.phone,
//     contactEmail: user.email,
//     contactName: `${user.firstName} ${user.lastName}`,
//   });

//       setProfile(response.data);
//     } catch (error) {
//       console.error("Error fetching profile:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   fetchProfile();
// }, []);

   useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await getUserProfile();
        const user = response.data.user;

        // Save to localStorage
        localStorage.setItem("orgAdminName", `${user.firstName} ${user.lastName}`);
        localStorage.setItem("orgEmail", user.email);
        localStorage.setItem("orgContact", user.phone);

        // Save to Zustand store
        useOrgStore.getState().setFormFields({
          contactPhone: user.phone,
          contactEmail: user.email,
          contactName: `${user.firstName} ${user.lastName}`,
        });

        setProfile(response.data);
      } catch (error) {
        console.error("Error fetching profile:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);
  useEffect(() => {
  const initialData = {
    contactPhone: localStorage.getItem("orgContact") || "",
    contactName: localStorage.getItem("orgAdminName") || "",
    contactEmail: localStorage.getItem("orgEmail") || "",
  };

  if (!form.contactPhone && !form.contactName && !form.contactEmail) {
    console.log("[Sync] Updating store with initial values:", initialData);
    setFormFields(initialData);
  }
}, []); // <- remove form from dependency array
//changed t set existing preffiled fields

  useEffect(() => {
    const handleResize = setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  });

  return (
    <div
    // onClick={() =>
    //   isOpen && setIsOpen(false) || isOpenClientCity && setIsOpenClientCity(false) || isOpenCountry && setIsOpenCountry(false) ||
    //   isOpenPersonCity && setIsOpenPersonCity(false) || isOpenPersonState && setIsOpenPersonState(false) || isOpenCountry && setIsOpenCountry(false)
    // }
    >
      <Toaster />
      {/* <SubHeader title="Add Organisation" />   */}

      <div className="iq-navbar-header" style={{ maxHeight: "215px" }}>
        <Container
          // fluid
          className="mx-2"
          style={{
            position: "absolute",
            // height: "100px",
            // maxHeight: "100px",
            width: "100vw",
            minWidth: "95vw",
            // marginTop: screenWidth >= 1200 ? "-1%" : "-3%",
            marginTop: "3rem",
            // marginTop: "-2%",
          }}
        >
          <Row className="me-3">
            <Col md="12">
              <div className="d-flex justify-content-between flex-wrap">
                <div>
                  <h1 className="text-white">{"Add Organisation"}</h1>
                </div>
                <div
                  className="align-items-center"
                  style={{
                    display: "none",
                  }}
                >
                  {/* {
                          props.title === 'Taxes' ? (
                            <Link to="#" onClick={() => props.setShowAdd(true)} className="btn btn-add">
                              {props.btnTitle}
                            </Link>
                          ) : (
                            <Link to={props.btnLink} className="btn btn-add">
                              {props.btnTitle}
                            </Link>
                          )
                        } */}
                </div>
              </div>
            </Col>
          </Row>
        </Container>
        {/* {{!-- rounded-bottom if not using animation --}} */}
        <div>
          <img
            src={topHeader}
            alt="header"
            className="theme-color-default-img"
            style={{ height: "180px", minWidth: "100%", maxWidth: "100%" }}
          />
          <img
            src={topHeader1}
            alt="header"
            className=" theme-color-purple-img"
            style={{ height: "180px", minWidth: "100%", maxWidth: "100%" }}
          />
          <img
            src={topHeader2}
            alt="header"
            className="theme-color-blue-img"
            style={{ height: "180px", minWidth: "100%", maxWidth: "100%" }}
          />
          <img
            src={topHeader3}
            alt="header"
            className="theme-color-green-img"
            style={{ height: "180px", minWidth: "100%", maxWidth: "100%" }}
          />
          <img
            src={topHeader4}
            alt="header"
            className="theme-color-yellow-img"
            style={{ height: "180px", minWidth: "100%", maxWidth: "100%" }}
          />
          <img
            src={topHeader5}
            alt="header"
            className="theme-color-pink-img"
            style={{ height: "180px", minWidth: "100%", maxWidth: "100%" }}
          />
        </div>
      </div>
      <div className="text-dark">
        <Row
          className="mx-3"
          style={{ marginTop: screenWidth >= 1200 ? "-2%" : "-3%" }}
        >
          <Col>
            <Card className="px-5 mt-3">
              <Card.Header className="bg-white d-flex justify-content-between">
                <div className="header-title">
                  <h4
                    className="card-title text-primary fw-bold"
                    style={{ fontSize: "1.3rem" }}
                  >
                    New Organisation
                  </h4>
                </div>
              </Card.Header>
              <Card.Body>
                <div className="new-user-info">
                  <Form
                    noValidate
                    validated={validated}
                    onSubmit={handleSubmit}
                    method="POST"
                  >
                    <div className="row text-dark">
                      <Col sm={6}>
                        <Form.Group className="form-group">
                          <Form.Label htmlFor="name">
                            Organisation Name{" "}
                            <span className="text-danger">*</span>
                          </Form.Label>
                          <Form.Control
                            type="text"
                            id="organiName"
                            name="name"
                            placeholder="Organisation Name"
                            onChange={handleChange}
                            className={`w-100 p-2 text-dark border ${
                              errors.name ? "border-danger" : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
                          />
                          {errors.name && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.name}
                            </div>
                          )}
                        </Form.Group>
                      </Col>

                      <Col sm={6}>
                        <Form.Label htmlFor="contactEmail">
                          Email <span className="text-danger">*</span>
                        </Form.Label>
                        <input
                          type="email"
                          id="contactEmail"
                          name="contactEmail"
                          value={orgEmail} // Prefill from localStorage
                          placeholder="Admin Email"
                          className={`p-2 w-100 text-dark border ${
                            errors.contactEmail
                              ? "border-danger"
                              : "border-primary"
                          }`}
                          style={{ background: "#f8f9fa", borderRadius: "5px" }}
                          disabled // Make the field read-only
                        />
                        {errors.contactEmail && (
                          <div
                            className="text-danger mt-1"
                            style={{ fontSize: "0.85rem" }}
                          >
                            {errors.contactEmail}
                          </div>
                        )}
                      </Col>
                      <Col sm={6}>
                        <Form.Label htmlFor="contactName">
                          Contact Name <span className="text-danger">*</span>
                        </Form.Label>
                        <input
                          type="text"
                          id="contactName"
                          name="contactName"
                          value={orgAdminName} // Prefill from localStorage
                          placeholder="Admin Contact"
                          className={`p-2 w-100 text-dark border ${
                            errors.contactName
                              ? "border-danger"
                              : "border-primary"
                          }`}
                          style={{ background: "#f8f9fa", borderRadius: "5px" }}
                          disabled // Make the field read-only
                        />
                        {errors.contactName && (
                          <div
                            className="text-danger mt-1"
                            style={{ fontSize: "0.85rem" }}
                          >
                            {errors.contactName}
                          </div>
                        )}
                      </Col>

                      <Col sm={6}>
                        <Form.Label htmlFor="name">
                          Admin Contact <span className="text-danger">*</span>
                        </Form.Label>
                        <input
                          type="text"
                          id="contactPhone"
                          name="contactPhone"
                          value={orgcontact} // Prefill from localStorage
                          placeholder="Admin Contact"
                          className={`p-2 w-100 text-dark border ${
                            errors.contactPhone
                              ? "border-danger"
                              : "border-primary"
                          }`}
                          style={{ background: "#f8f9fa", borderRadius: "5px" }}
                          disabled // Make the field read-only
                        />
                        {errors.contactPhone && (
                          <div
                            className="text-danger mt-1"
                            style={{ fontSize: "0.85rem" }}
                          >
                            {errors.contactPhone}
                          </div>
                        )}
                      </Col>

                      <Col sm={6}>
                        <Form.Label htmlFor="address">
                          Street Address <span className="text-danger">*</span>
                        </Form.Label>
                        <input
                          type="text"
                          id="address"
                          name="address"
                          placeholder="Street Address"
                          className={`p-2 w-100 text-dark border ${
                            errors.address ? "border-danger" : "border-primary"
                          }`}
                          style={{ background: "#fff", borderRadius: "5px" }}
                          onChange={handleChange} // Add this
                        />
                        {errors.address && (
                          <div
                            className="text-danger mt-1"
                            style={{ fontSize: "0.85rem" }}
                          >
                            {errors.address}
                          </div>
                        )}
                      </Col>

                      <Col sm={6}>
                        <Form.Label htmlFor="pinCode">
                          Pincode / Zipcode{" "}
                          <span className="text-danger">*</span>
                        </Form.Label>
                        <input
                          type="text"
                          id="pinCode"
                          name="pinCode"
                          placeholder="Pincode / Zipcode"
                          maxLength="6"
                          className={`p-2 w-100 text-dark border ${
                            errors.pinCode ? "border-danger" : "border-primary"
                          }`}
                          style={{ background: "#fff", borderRadius: "5px" }}
                          onChange={handleChange} // Add this
                        />
                        {errors.pinCode && (
                          <div
                            className="text-danger mt-1"
                            style={{ fontSize: "0.85rem" }}
                          >
                            {errors.pinCode}
                          </div>
                        )}
                      </Col>

                      <OrgCityStateCountry />

                      <div className="w-100 d-flex justify-content-start align-items-center mt-3">
                        <button
                          type="submit"
                          className="bg-primary rounded-5 cursor-pointer py-2 px-4 text-white"
                          onClick={handleSubmit}
                        >
                          Add Organisation
                        </button>
                      </div>
                    </div>{" "}
                    {/*updated div with form errors*/}
                  </Form>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default OrgRegister;
