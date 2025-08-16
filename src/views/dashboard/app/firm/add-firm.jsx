





import React, { useEffect, useState } from "react";
import { useHistory, useParams } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import Card from "../../../../components/Card";
import { toast, Toaster } from "react-hot-toast";
import { API } from "../../../../backend";

import "../btnstyle.css";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import "react-phone-number-input/style.css";
import { addClient } from "../Hook/clientHooks";
import { getFirmList } from "../Hook/firmHooks";
import { ErrorToast, SuccessToast, WarningToast } from "../../components/toast";
import { addRecentActivity } from "../Hook/recentActivityHooks";
import { getAllFirms } from "../Hook/firmHooks";
import OurFirms from "../firm/components/OurFirms";
import OrgCityStateCountry from "../org/components/org-info-fields/orgCityStateCountry";
import { getCountries, getState, getCity } from "../Hook/CustomHooks";
import CountryStateCityDropdown from "./components/CountryDropdown";
import useFullPageLoader from "../Hook/useFullPageLoader";
import { addNewFirm } from "../Hook/firmHooks";

const AddFirm = () => {
  const { id } = useParams();
  const [firmDetails, setFirmDetails] = useState({
    FirmName: "",
    email: "",
    phone: "",
    invoicePrefix: "",
    add: {
      address1: "",
      address2: "",
      city: "",
      state: "",
      country: "",
      pinCode: "",
    },
    website: "",
    gst_no: "",
    uin: "",
    tinNo: "",
    cinNo: "",
  });

  const [contactPerson, setContactPerson] = useState({
    name: "",
    email: "",
    address1: "",
    address2: "",
    city: "",
    state: "",
    country: "",
    pinCode: "",
    phone: "",
    mobile: "",
    altPhone: "",
    altMobile: "",
  });
  const [allFirms, setAllFirms] = useState([]);
  const [loader, showLoader, hideLoader] = useFullPageLoader();
  const [form, setForm] = useState({
    FirmName: "",
    email: "",
    phone: "",
    address: "",
  });
  const [firmId, setFirmId] = useState(null);
  const [isContactFormVisible, setIsContactFormVisible] = useState(false);
  const [errors, setErrors] = useState({});
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [validated, setValidated] = useState(false);

  // NEW: for firm logo file
  const [firmLogo, setFirmLogo] = useState(null);

  const orgName = localStorage.getItem("orgName");
  const history = useHistory();


  useEffect(() => {
    getAllFirms(setAllFirms).then((response) => {
      console.log(response.status, "status in update lead for get all firms");
      if (response.status === 200) {
        setAllFirms(response.data.firms);
      } else setAllFirms([]);
    });
  }, []);

  const handleFirmDetailsChange = (name, value) => {
    setFirmDetails((prevState) => {
      const addressFields = [
        "address1",
        "address2",
        "city",
        "state",
        "country",
        "pinCode",
      ];

      if (addressFields.includes(name)) {
        return {
          ...prevState,
          add: {
            ...prevState.add,
            [name]: value,
          },
        };
      } else {
        return {
          ...prevState,
          [name]: value,
        };
      }
    });
  };

  const handleContactPersonChange = (e) => {
    e.preventDefault();
    const { name, value } = e.target;

    setContactPerson((prevContactPerson) => {
      if (
        ["phone", "mobile", "altPhone", "altMobile", "pinCode"].includes(name)
      ) {
        const maxLength = name === "pinCode" ? 6 : 10;
        const numericValue = value.slice(0, maxLength).replace(/\D/g, "");
        return {
          ...prevContactPerson,
          [name]: numericValue,
        };
      } else {
        return {
          ...prevContactPerson,
          [name]: value.trim(),
        };
      }
    });
  };

  // NEW: handle file input changes
  const handleLogoChange = (e) => {
    setFirmLogo(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!firmDetails.FirmName || firmDetails.FirmName.trim() === "") {
      newErrors.FirmName = "Firm Name is required.";
    }
    if (!firmDetails.email || firmDetails.email.trim() === "") {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(firmDetails.email)) {
      newErrors.email = "Invalid email format.";
    }
    if (!firmDetails.phone || firmDetails.phone.trim() === "") {
      newErrors.phone = "Phone is required.";
    } else {
      delete newErrors.phone;
    }
    if (!firmDetails.invoicePrefix || firmDetails.invoicePrefix.trim() === "") {
      newErrors.invoicePrefix = "Invoice Prefix is required.";
    }
    if (!firmDetails.gst_no || firmDetails.gst_no.trim() === "") {
      newErrors.gst_no = "GST Number is required.";
    }
    if (!firmDetails.uin || firmDetails.uin.trim() === "") {
      newErrors.uin = "UIN is required.";
    }
    if (!firmDetails.tinNo || firmDetails.tinNo.trim() === "") {
      newErrors.tinNo = "TIN Number is required.";
    }
    if (!firmDetails.cinNo || firmDetails.cinNo.trim() === "") {
      newErrors.cinNo = "CIN Number is required.";
    }
    if (!firmDetails.website || firmDetails.website.trim() === "") {
      newErrors.website = "Website is required.";
    } else if (!/^https?:\/\/[^\s$.?#].[^\s]*$/.test(firmDetails.website)) {
      newErrors.website = "Invalid website URL format.";
    }
    if (!firmDetails.add.address1 || firmDetails.add.address1.trim() === "") {
      newErrors.address1 = "Address Line 1 is required.";
    }
    if (!firmDetails.add?.country?.trim()) {
      newErrors.country = "Country is required.";
    }
    if (
      !firmDetails.add.pinCode ||
      String(firmDetails.add.pinCode).trim() === ""
    ) {
      newErrors.pinCode = "Pincode is required.";
    } else if (!/^\d{6}$/.test(String(firmDetails.add.pinCode))) {
      newErrors.pinCode = "Pincode must be 6 digits.";
    }

    if (isContactFormVisible) {
      if (
        contactPerson.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactPerson.email)
      ) {
        newErrors.contactPersonEmail = "Invalid contact person email format.";
      }
      if (contactPerson.phone && /[^a-zA-Z0-9]/.test(contactPerson.phone)) {
        newErrors.contactPersonPhone =
          "Contact person phone number must not contain special characters.";
      }
    }

    // Abort if validation errors exist
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      console.warn("Validation errors detected:", newErrors);
      return;
    }

    try {
      showLoader();

      // Build a FormData payload
      const formDataPayload = new FormData();
      // In handleSubmit, replace the nested field appends with JSON.stringify versions:
      formDataPayload.append("FirmName", firmDetails.FirmName);
      formDataPayload.append("email", firmDetails.email);
      formDataPayload.append("phone", firmDetails.phone);
      formDataPayload.append("invoicePrefix", firmDetails.invoicePrefix);
      formDataPayload.append("gst_no", firmDetails.gst_no);
      formDataPayload.append("uin", firmDetails.uin);
      formDataPayload.append("tinNo", firmDetails.tinNo);
      formDataPayload.append("cinNo", firmDetails.cinNo);
      formDataPayload.append("website", firmDetails.website);

      // Append the nested 'add' object as a JSON string
      formDataPayload.append("add", JSON.stringify(firmDetails.add));

      // Append the contactPerson object (send an empty object if not visible)
      if (isContactFormVisible) {
        formDataPayload.append("contactPerson", JSON.stringify(contactPerson));
      } else {
        formDataPayload.append("contactPerson", JSON.stringify({}));
      }

      // Append the firm logo file if available
      if (firmLogo) {
        formDataPayload.append("image", firmLogo);
      }

      console.log("Submitting with FormData payload");
      const response = await addNewFirm(formDataPayload);

      if (response.status === 201) {
        console.log("Firm creation response:", response);
        const formattedDate = new Date().toLocaleDateString();
        const formattedTime = new Date().toLocaleTimeString();
        const activityForm = {
          module: "firm",
          activity: "Firm Created",
          activityDesc: `New firm ${firmDetails.FirmName} with email ${firmDetails.email} is created.`,
          createdDate: formattedDate,
          createdTime: formattedTime,
        };
        console.log("Logging recent activity:", activityForm);
        setFirmId(response.data.data._id);
        SuccessToast("Firm created successfully!");
        setTimeout(() => {
          history.push(`/${orgName}/dashboard/firm/firm-list`);
        }, 1000);
      } else {
        console.error("Failed to create firm:", response);
      }
    } catch (error) {
      console.error("Error during firm creation:", error);
      const errorMessage = error.message || "An unexpected error occurred.";
      ErrorToast(errorMessage);
    } finally {
      hideLoader();
    }
  };

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="form-wrapper">
      <Toaster />
      <SubHeader title="Add Firm" />
      <div className="text-dark form-css">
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
                    {"New Firm"}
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
                      <Form>
                        <Row>
                          {/* Firm Name */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="firmName">
                              Firm Name
                            </Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="firmName"
                              name="FirmName"
                              placeholder="Firm Name"
                              value={firmDetails.FirmName || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.FirmName
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.FirmName && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.FirmName}
                              </div>
                            )}
                          </Col>

                          {/* Website */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="website">Website</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="website"
                              name="website"
                              placeholder="Website"
                              value={firmDetails.website || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.website
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.website && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.website}
                              </div>
                            )}
                          </Col>

                          {/* Email */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="email">Firm Email</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="email"
                              id="email"
                              name="email"
                              placeholder="Firm Email"
                              value={firmDetails.email || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.email
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.email && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.email}
                              </div>
                            )}
                          </Col>

                          {/* Phone */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="phone">Phone</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="phone"
                              name="phone"
                              placeholder="Firm Phone"
                              value={firmDetails.phone || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.phone
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.phone && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.phone}
                              </div>
                            )}
                          </Col>

                          {/* GST No */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="gst_no">GST No.</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="gst_no"
                              name="gst_no"
                              placeholder="GST No."
                              value={firmDetails.gst_no || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.gst_no
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.gst_no && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.gst_no}
                              </div>
                            )}
                          </Col>

                          {/* Firm Logo Input */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="firmLogo">Firm Logo</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="file"
                              id="firmLogo"
                              name="firmLogo"
                              onChange={handleLogoChange}
                              className="w-100 p-2 text-dark border border-primary"
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                          </Col>

                          {/* Invoice Prefix */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="invoicePrefix">
                              <span className="text-danger">*</span>
                              Invoice Prefix
                            </Form.Label>
                            <input
                              type="text"
                              id="invoicePrefix"
                              name="invoicePrefix"
                              placeholder="Invoice Prefix"
                              value={firmDetails.invoicePrefix || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.invoicePrefix
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.invoicePrefix && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.invoicePrefix}
                              </div>
                            )}
                          </Col>

                          {/* UIN No */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="uin">UIN No.</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="uin"
                              name="uin"
                              placeholder="UIN No."
                              value={firmDetails.uin || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.uin ? "border-danger" : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.uin && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.uin}
                              </div>
                            )}
                          </Col>

                          {/* TIN No */}
                          <Form.Group className="col-md-6 form-group">
                            <Form.Label htmlFor="tinNo">TIN No.</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="tinNo"
                              name="tinNo"
                              placeholder="TIN No."
                              value={firmDetails.tinNo || ""}
                              onChange={(e) => {
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                );
                              }}
                              className={`w-100 p-2 border ${errors.tinNo
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.tinNo && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.tinNo}
                              </div>
                            )}
                          </Form.Group>

                          {/* CIN No */}
                          <Form.Group className="col-md-6 form-group">
                            <Form.Label htmlFor="cinNo">CIN No.</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="cinNo"
                              name="cinNo"
                              placeholder="CIN No."
                              value={firmDetails.cinNo || ""}
                              onChange={(e) => {
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                );
                              }}
                              className={`w-100 p-2 border ${errors.cinNo
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.cinNo && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.cinNo}
                              </div>
                            )}
                          </Form.Group>

                          {/* Address Line 1 */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="address1">
                              Address Line 1
                            </Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="address1"
                              name="address1"
                              placeholder="Address Line 1"
                              value={firmDetails.add?.address1 || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.address1
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.address1 && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.address1}
                              </div>
                            )}
                          </Col>

                          {/* Address Line 2 */}
                          <Col sm={6} className="mb-2">
                            <Form.Label htmlFor="address2">
                              Address Line 2
                            </Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="address2"
                              name="address2"
                              placeholder="Address Line 2"
                              value={firmDetails.add?.address2 || ""}
                              onChange={(e) =>
                                handleFirmDetailsChange(
                                  e.target.name,
                                  e.target.value
                                )
                              }
                              className={`w-100 p-2 text-dark border ${errors.address2
                                  ? "border-danger"
                                  : "border-primary"
                                }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.address2 && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.address2}
                              </div>
                            )}
                          </Col>

                          <>
                            <CountryStateCityDropdown
                              handleChange={(event) => {
                                const { name, value } = event.target;
                                handleFirmDetailsChange(name, value);
                                if (errors[name]) {
                                  setErrors((prevErrors) => ({
                                    ...prevErrors,
                                    [name]: null,
                                  }));
                                }
                              }}
                              value={{
                                country: firmDetails.add?.country || "",
                                state: firmDetails.add?.state || "",
                                city: firmDetails.add?.city || "",
                              }}
                            />
                            {errors.country && (
                              <div className="text-danger mt-1">
                                {errors.country}
                              </div>
                            )}
                          </>

                          <Form.Group className="col-md-6 form-group">
                            <Form.Label htmlFor="pinCode">
                              Pincode / Zipcode
                            </Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="number"
                              id="pinCode"
                              name="pinCode"
                              placeholder="Pincode / Zipcode"
                              value={firmDetails.add?.pinCode || ""}
                              onChange={(e) => {
                                const { name, value } = e.target;
                                const numericValue = value ? Number(value) : "";
                                handleFirmDetailsChange(name, numericValue);
                                if (errors[name]) {
                                  setErrors((prevErrors) => ({
                                    ...prevErrors,
                                    [name]: null,
                                  }));
                                }
                              }}
                              className={`p-2 w-100 text-dark border ${errors.pinCode ? "border-danger" : "border-primary"
                                }`}
                              style={{ background: "#fff", borderRadius: "5px" }}
                            />
                            {errors.pinCode && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.pinCode}
                              </div>
                            )}
                          </Form.Group>

                          <div className="my-3">
                            <hr />
                            <h4 className="text-dark">Contact Person</h4>
                            <Form.Check.Input
                              type="radio"
                              name="contactperson"
                              className="border border-primary"
                              onClick={() => setIsContactFormVisible(true)}
                              style={{ cursor: "pointer" }}
                              defaultChecked={isContactFormVisible === true}
                              checked={isContactFormVisible === true}
                            />
                            <label
                              className="fs-5 text-primary ms-1"
                              onClick={() => setIsContactFormVisible(true)}
                              style={{ cursor: "pointer", fontSize: "0.7rem" }}
                            >
                              Yes
                            </label>

                            <Form.Check.Input
                              type="radio"
                              name="contactperson"
                              className="border border-primary ms-5"
                              onClick={() => setIsContactFormVisible(false)}
                              style={{ cursor: "pointer" }}
                              checked={isContactFormVisible === false}
                            />
                            <label
                              className="fs-5 text-primary ms-1"
                              onClick={() => setIsContactFormVisible(false)}
                              style={{ cursor: "pointer", fontSize: "0.7rem" }}
                            >
                              No
                            </label>

                            {isContactFormVisible && (
                              <Row>
                                <Col sm={6}>
                                  <Form.Label>Name</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.name
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="name"
                                    value={contactPerson.name || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Name"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.name && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.name}
                                    </div>
                                  )}
                                </Col>

                                <Col sm={6}>
                                  <Form.Label>Email</Form.Label>
                                  <input
                                    type="email"
                                    className={`w-100 p-2 border ${errors.contactPersonEmail
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="email"
                                    value={contactPerson.email || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Email"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.contactPersonEmail && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.contactPersonEmail}
                                    </div>
                                  )}
                                </Col>

                                <Col sm={6}>
                                  <Form.Label>Address Line 1</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.address1
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="address1"
                                    value={contactPerson.address1 || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Address Line 1"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.address1 && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.address1}
                                    </div>
                                  )}
                                </Col>

                                <Col sm={6}>
                                  <Form.Label>Address Line 2</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.address2
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="address2"
                                    value={contactPerson.address2 || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Address Line 2"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.address2 && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.address2}
                                    </div>
                                  )}
                                </Col>

                                <CountryStateCityDropdown
                                  handleChange={handleContactPersonChange}
                                />
                                <Col sm={6}>
                                  <Form.Label>Pin Code</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.pinCode
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="pinCode"
                                    value={contactPerson.pinCode || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Pin Code"
                                    style={{ borderRadius: "5px" }}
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

                                <Col sm={6}>
                                  <Form.Label>Phone</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.phone
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="phone"
                                    value={contactPerson.phone || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Phone"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.phone && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.phone}
                                    </div>
                                  )}
                                </Col>

                                <Col sm={6}>
                                  <Form.Label>Mobile</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.mobile
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="mobile"
                                    value={contactPerson.mobile || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Mobile"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.mobile && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.mobile}
                                    </div>
                                  )}
                                </Col>

                                <Col sm={6}>
                                  <Form.Label>Alternate Phone</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.altPhone
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="altPhone"
                                    value={contactPerson.altPhone || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Alternate Phone"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.altPhone && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.altPhone}
                                    </div>
                                  )}
                                </Col>

                                <Col sm={6}>
                                  <Form.Label>Alternate Mobile</Form.Label>
                                  <input
                                    type="text"
                                    className={`w-100 p-2 border ${errors.altMobile
                                        ? "border-danger"
                                        : "border-primary"
                                      }`}
                                    name="altMobile"
                                    value={contactPerson.altMobile || ""}
                                    onChange={handleContactPersonChange}
                                    placeholder="Alternate Mobile"
                                    style={{ borderRadius: "5px" }}
                                  />
                                  {errors.altMobile && (
                                    <div
                                      className="text-danger mt-1"
                                      style={{ fontSize: "0.85rem" }}
                                    >
                                      {errors.altMobile}
                                    </div>
                                  )}
                                </Col>
                              </Row>
                            )}
                          </div>
                        </Row>
                      </Form>
                    </div>
                    <div className="w-100 d-flex justify-content-start align-items-center mt-3">
                      <button
                        type="submit"
                        className="bg-primary rounded-5 cursor-pointer py-2 px-4 text-white"
                      >
                        Add Firm
                      </button>
                    </div>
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

export default AddFirm;
