import React, { useEffect, useState } from "react";
import { Row, Col, Form } from "react-bootstrap";
import Card from "../../../../components/Card";
import { API } from "../../../../backend";
import { MdDeleteOutline } from "react-icons/md";
import Cancel from "@mui/icons-material/Cancel";
import { Modal } from "react-bootstrap";
import { getCity, getCountries, getState } from "../Hook/CustomHooks";
import { Link, useHistory, useParams } from "react-router-dom";
import { Tooltip } from "@mui/material";
import { toast, Toaster } from "react-hot-toast";
import "../btnstyle.css";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import axios from "axios";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import { ErrorToast, SuccessToast, WarningToast } from "../../components/toast";
import {
  deleteFirm,
  getSingleFirm,
  updateFirm,
  updateFirmLogo,
  getFirmById,
} from "../Hook/firmHooks";
import CountryStateCityDropdown from "./components/CountryDropdown";


const EditFirm = () => {
  const orgId = localStorage.getItem("orgID");
  const [form, setForm] = useState({
    FirmName: "",
    gst_no: "", // GST / Tax Id
    invoicePrefix: "",
    phone: "",
    email: "",
    contactPerson: {
      name: "",
      email: "",
      phone: "",
      address1: "",
      address2: "",
      altPhone: "",
     
    },
    address: {
      address1: "",
      address2: "",
      country: "", // Default value
      state: "", // Default value
      city: "", // Default value
      pinCode: "",
    },
  }); //default form for mapping initial data

  const populateForm = (data) => {
    const populatedForm = {
      FirmName: data?.FirmName || "",
      gst_no: data?.gst_no || "",
      website: data?.website || "",
      invoicePrefix: data?.invoicePrefix || "",
      phone: data?.phone || "",
      email: data?.email || "",
      contactPerson: {
        name: data.contactPerson?.name || "",
        email: data.contactPerson?.email || "",
        phone: data.contactPerson?.phone || "",
        address1: data.contactPerson?.address1 || "",
        address2: data.contactPerson?.address2 || "",
        altPhone: data.contactPerson?.altPhone || "",
        mobile: data.contactPerson?.mobile || "",
        altMobile: data.contactPerson?.altMobile || "",
      },
      add: {
        address1: data.add?.address1 || "",
        address2: data.add?.address2 || "",
        country: data.add?.country || "",
        state: data.add?.state || "",
        city: data.add?.city || "",
        pinCode: data.add?.pinCode || "",
      },
      uin: data?.uin || "",
      cinNo: data?.cinNo || "",
      tinNo: data?.tinNo || "",
      // orgId:orgId||"",
    }; //populated data for proper mapping

    console.log("Populated form:", populatedForm);
    setForm(populatedForm);
  };

  //   const [id, setid] = useState("");
  const [firmDetails, setFirmDetails] = useState({});
  const [address, setAddress] = useState({});
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);

  // const [clientCountry, setClientCountry] = useState('');
  // const [isOpenCountry, setIsOpenCountry] = useState(false);
  // const [clientState, setClientState] = useState('');
  // const [isOpen, setIsOpen] = useState(false);
  // const [clientCity, setClientCity] = useState('');
  // const [isOpenClientCity, setIsOpenClientCity] = useState(false);

  // const [personCity, setPersonCity] = useState('');
  // const [isOpenPersonCity, setIsOpenPersonCity] = useState(false);
  // const [personState, setPersonState] = useState('');
  // const [isOpenPersonState, setIsOpenPersonState] = useState(false);
  // const [personCountry, setPersonCountry] = useState('');
  // const [isOpenPersonCountry, setIsOpenPersonCountry] = useState(false);

  // const [personCountries, setPersonCountries] = useState([]);
  // const [personStates, setPersonStates] = useState([]);
  // const [personCities, setPersonCities] = useState([]);

  const [contactPersonDetails, setContactPersonDetails] = useState({});
  const { firmId } = useParams();
  const [formErrors, setFormErrors] = useState({}); //state to manage errors

  console.log("Firm ID:", firmId);
  const [singleFirm, setSingleFirm] = useState({});
  const [singleFirmAdd, setFirmAdd] = useState({});
  const [showMsg, setShowMsg] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const [showBasic, setShowBasic] = useState(true);
  const [showContact, setShowContact] = useState(false);
  const [contactPerson, setContactPerson] = useState(false);
  const [showContactPerson, setShowContactPerson] = useState(false);
  const [logo, setLogo] = useState("");
  const [person, setPerson] = useState({});
  const [value, setValue] = useState();
  // const [selectedCountry, setSelectedtCountry] = useState('');
  // const [selectedPersonCountry, setSelectedtPersonCountry] = useState('');

  console.log("orgid in edit firm", orgId);
  const orgName = localStorage.getItem("orgName");
  const history = useHistory();
  // const navigate = useNavigate();
  console.log("Current URL:", window.location.pathname);

  console.log("OrgName:", orgName);

  const formData = new FormData();
  useEffect(() => {
    firmDetailById(firmId).then((data) => {
      console.error("data recieved for get firm by id ", data);
      if (data) {
        console.log("Data received for populating form:", data);
        populateForm(data);
      } else {
        console.error("No data received for firm ID:", firmId);
      }
    });
  }, [firmId]);

  const firmDetailById = async (firmId) => {
    try {
      console.log("[INFO] Starting to fetch firm details for ID:", firmId);

      if (!firmId) {
        console.error("[ERROR] Invalid firm ID:", firmId);
        return null; // Explicitly return null for invalid firmId
      }

      const response = await getFirmById(firmId);
      console.log("[DEBUG] Complete API response data:", response?.data);

      if (response?.status === 200) {
        const firmData = response?.data?.data;
        console.log("[INFO] Firm data received from API:", firmData);

        if (firmData) {
          const firstFirm = Array.isArray(firmData) ? firmData[0] : firmData;

          console.log("[DEBUG] Processed firm data (firstFirm):", firstFirm);

          // Update individual states
          setSingleFirm(firstFirm);
          console.log("[STATE UPDATE] singleFirm set to:", firstFirm);

          setFirmAdd(firstFirm?.add || {});
          console.log("[STATE UPDATE] firmAdd set to:", firstFirm?.add || {});

          setFirmDetails({
            name: firstFirm?.name || "",
            phone: firstFirm?.phone || "",
            email: firstFirm?.email || "",
            address: firstFirm?.add || {},
            logo: firstFirm?.logo || "",
            invoicePrefix: firstFirm?.invoicePrefix || "",
          });
          console.log("[STATE UPDATE] firmDetails set to:", {
            name: firstFirm?.name || "",
            phone: firstFirm?.phone || "",
            email: firstFirm?.email || "",
            address: firstFirm?.add || {},
            logo: firstFirm?.logo || "",
            invoicePrefix: firstFirm?.invoicePrefix || "",
          });

          setContactPersonDetails(firstFirm?.contactPerson || {});
          console.log(
            "[STATE UPDATE] contactPersonDetails set to:",
            firstFirm?.contactPerson || {}
          );

          return firstFirm; // Explicitly return the firstFirm data
        } else {
          console.warn("[WARN] No firm data available in the API response.");
          clearFirmDetails();
          return null; // Explicitly return null for no data
        }
      } else {
        console.error("[ERROR] Unexpected response status:", response?.status);
        clearFirmDetails();
        return null; // Explicitly return null for non-200 status
      }
    } catch (error) {
      console.error(
        "[ERROR] Exception occurred while fetching firm details:",
        error
      );
      clearFirmDetails();
      return null; // Explicitly return null for errors
    }
  };

  const clearFirmDetails = () => {
    console.log("Clearing firm details from state.");
    setSingleFirm({});
    setFirmAdd({});
    setFirmDetails({
      name: "",
      phone: "",
      email: "",
      address: "",
      logo: "",
    });
    setContactPersonDetails({});
    //   setClientCountry("");
    //   setClientState("");
    //   setClientCity("");
    //   setPersonCountry("");
    //   setPersonState("");
    //   setPersonCity("");
  };
  useEffect(() => {
    console.log("Updated form state:", form);
  }, [form]);

  useEffect(() => {
    console.log("firm id passed to firm", firmId);
    firmDetailById(firmId);
    {
      /*left here*/
    }
  }, []);
  const contactDetails = singleFirm?.contectPerson || {};
  console.log("Contact Details:", contactDetails);

  const handleDeleteFirm = async () => {
    deleteFirm(firmId)
      .then((response) => {
        if (response.status === 400) {
          ErrorToast("Unable to delete the firm");
        } else {
          SuccessToast("Firm deleted successfully");
          setShowDelete(false);
          setTimeout(() => {
            history.push(`/${orgName}/dashboard/app/firm/firm-list`);
          }, 1000);
        }
      })
      .catch((error) => {
        if (error?.response?.data?.message) {
          WarningToast(error?.response?.data?.message);
          setShowDelete(false);
          setShowMsg(false);
        } else {
          ErrorToast("Something went wrong");
        }
      });
  };

  // const handlePerson = (e) => {
  //   const { name, value } = e.target;

  //   // Update contact person details
  //   setContactPersonDetails((prevDetails) => ({
  //     ...prevDetails,
  //     [name]: value,
  //   }));

  //   // // Update form state with nested contact person details
  //   setForm((prevForm) => ({
  //     ...prevForm,
  //     contactPerson: {
  //       ...prevForm.contactPerson,
  //       [name]: value,
  //     },
  //   }));
  // };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setForm((prevForm) => ({
  //     ...prevForm,
  //     [name]: value, // Dynamically update the form field
  //   }));
  //   console.log(`Updated ${name} to ${value}`);
  // };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;
  //   setForm((prevForm) => {
  //     const updatedForm = { ...prevForm, [name]: value };
  //     console.log("Updated form:", updatedForm);
  //     return updatedForm;
  //   });
  // };
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prevForm) => {
      const updatedForm = { ...prevForm, [name]: value };

      console.log("Updated form:", updatedForm);
      return updatedForm;
    });
  };

  const handlePerson = (e) => {
    const { name, value } = e.target;

    setContactPersonDetails((prevDetails) => ({
      ...prevDetails,
      [name]: value,
    }));

    setForm((prevForm) => ({
      ...prevForm, // Preserve existing top-level fields
      contactPerson: {
        ...prevForm.contactPerson, // Preserve existing contactPerson fields
        [name]: value,
      },
    }));
  };

  const handleLogo = (e) => {
    setLogo(e.target.files[0]);
  };

  // const handleAddress = (e) => {
  //     setAddress({
  //         ...address,
  //         [e.target.name]: e.target.value,
  //     });
  //     if (e.target.name === "pinCode") {
  //         if (e.target.value > selectedCountry === "United States" ? 7 : 6) {
  //             e.target.value = e.target.value.slice(0, selectedCountry === "United States" ? 7 : 6)
  //             setAddress({
  //                 ...address,
  //                 pinCode: e.target.value
  //             })
  //         }
  //     }
  //     setForm({
  //         ...form,
  //         add: { ...address }
  //     });
  // };

  // useEffect(() => {
  //     getCountries().then((res) => {
  //         setCountries(res);
  //     });
  // }, []);

  // useEffect(() => {
  //     if (address.country) {
  //         getState(address.country).then((res) => {
  //             setStates(res);
  //         });
  //     }
  // }, [address.country]);

  // useEffect(() => {
  //     if (address.state) {
  //         getCity(address.state).then((res) => {
  //             setCities(res);
  //         });
  //     }
  // }, [address.state]);

  // useEffect(() => {
  //     getCountries().then((res) => {
  //         setPersonCountries(res);
  //     });
  // }, []);

  // useEffect(() => {
  //     if (person.country) {
  //         getState(person.country).then((res) => {
  //             setPersonStates(res);
  //         });
  //     }
  // }, [person.country]);

  // useEffect(() => {
  //     if (person.state) {
  //         getCity(person.state).then((res) => {
  //             setPersonCities(res);
  //         });
  //     }
  // }, [person.state]);

  // const handleInputChangeCountry = (e) => {
  //     setClientCountry(e.target.value);

  //     setIsOpenCountry(true);
  //     setAddress({
  //         ...address,
  //         country: e.target.value
  //     })
  // };

  // const handleOptionClickCountry = (i) => {
  //     setClientCountry(i)
  //     setAddress({
  //         ...address,
  //         country: i
  //     })
  //     setIsOpenCountry(false);
  // };

  // const handleInputChange = (e) => {
  //     setClientState(e.target.value);

  //     setIsOpen(true);
  //     setAddress({
  //         ...address,
  //         state: e.target.value
  //     })
  // };

  // const handleOptionClick1 = (i) => {
  //     setClientState(i)
  //     setAddress({
  //         ...address,
  //         state: i
  //     })
  //     setIsOpen(false);
  // };

  // const handleInputChangeCity = (e) => {
  //     setClientCity(e.target.value);

  //     setIsOpenClientCity(true);
  //     setAddress({
  //         ...address,
  //         city: e.target.value
  //     })
  // };

  // const handleOptionClickCity = (i) => {
  //     setClientCity(i)
  //     setAddress({
  //         ...address,
  //         city: i
  //     })
  //     setIsOpenClientCity(false);
  // };

  // const filteredCountryOptions = countries.filter((option) =>
  //     (option.country_name).toLowerCase().includes(clientCountry.toLowerCase())
  // );

  // const filteredOptions = states.filter((option) =>
  //     (option.state_name).toLowerCase().includes(clientState.toLowerCase())
  // );

  // const filteredCityOptions = cities.filter((option) =>
  //     (option.city_name).toLowerCase().includes(clientCity.toLowerCase())
  // );

  // const handleChangePersonCountry = (e) => {
  //     setPersonCountry(e.target.value);

  //     setIsOpenPersonCountry(true);
  //     setPerson({
  //         ...person,
  //         country: e.target.value
  //     })
  // };

  // const handleClickPersonCountry = (i) => {
  //     setPersonCountry(i);
  //     setPerson({
  //         ...person,
  //         country: i
  //     })
  //     setIsOpenPersonCountry(false);
  // };

  // const handleChangePersonState = (e) => {
  //     setPersonState(e.target.value);

  //     setIsOpenPersonState(true);
  //     setPerson({
  //         ...person,
  //         state: e.target.value
  //     })
  // };

  // const handleClickPersonState = (i) => {
  //     setPersonState(i)
  //     setPerson({
  //         ...person,
  //         state: i
  //     })
  //     setIsOpenPersonState(false);
  // };

  // const handlechangePersonCity = (e) => {
  //     setPersonCity(e.target.value);

  //     setIsOpenPersonCity(true);
  //     setPerson({
  //         ...person,
  //         city: e.target.value
  //     })
  // };

  // const handleClickPersonCity = (i) => {
  //     setPersonCity(i)
  //     setPerson({
  //         ...person,
  //         city: i
  //     })
  //     setIsOpenPersonCity(false);
  // };

  // const filteredPersonCountries = personCountries.filter((option) =>
  //     (option.country_name).toLowerCase().includes(personCountry.toLowerCase())
  // );

  // const filteredPersonStates = personStates.filter((option) =>
  //     (option.state_name).toLowerCase().includes(personState.toLowerCase())
  // );

  // const filteredPersonCities = personCities.filter((option) =>
  //     (option.city_name).toLowerCase().includes(personCity.toLowerCase())
  // );

  //   const handleSubmitLogo = async () => {
  //     formData.append("logo", logo);
  //     updateFirmLogo(formData, firmId)
  //       .then((response) => {
  //         if (response.code === 200) {
  //           SuccessToast("Firm updated successfully");
  //         } else {
  //           ErrorToast("Unable to update firm");
  //         }
  //       })
  //       .catch((error) => {
  //         error?.message
  //           ? WarningToast(error?.response?.data?.message)
  //           : ErrorToast("Something went wrong");
  //       });
  //   };
  const validateForm = () => {
    const errors = {};

    // Validation rules
    if (!form.FirmName?.trim()) {
      errors.FirmName = "Firm Name is required";
    }


if (!form.website?.trim()) {
  errors.website = "Website is required";
} else if (
  !/^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/.test(
    form.website.trim()
  )
) {
  errors.website = "Invalid website format";
} else {
  delete errors.website; // Clear the error if validation passes
}

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      errors.email = "Invalid email format";
    }
    // Invoice Prefix Validation
    if (!form.invoicePrefix?.trim()) {
      errors.invoicePrefix = "Invoice Prefix is required";
    } else if (form.invoicePrefix.length > 10) {
      errors.invoicePrefix = "Invoice Prefix must not exceed 10 characters";
    } else if (!/^[a-zA-Z0-9]+$/.test(form.invoicePrefix)) {
      errors.invoicePrefix =
        "Invoice Prefix can only contain letters and numbers";
    }

    if (form.phone && /[^0-9]/.test(form.phone)) {
  errors.phone = "Phone number must contain only digits";
}

    // Add more validation rules as needed...

    setFormErrors(errors); // Update the state with errors
    return Object.keys(errors).length === 0; // Return true if no errors
  };
  //validate form function to pass validation to handle update
  const handleUpdate = async (e) => {
    e.preventDefault();
    // if (logo.length > 0) {
    //   handleSubmitLogo();
    // }
    // Run validation before submitting
    if (!validateForm()) {
      WarningToast("Please fix the errors before submitting.");
      return;
    }
    console.log("form passed to update firm", form);
    updateFirm(form, firmId)
      .then((response) => {
        console.log("response in update firm", response);
        if (response.status === 200) {
          //   firmDetailById();
          SuccessToast("Firm Updated Successfully");
        } else if (response.status === 403) {
          ErrorToast(response.message);
        } else {
          ErrorToast("Unable to update firm");
        }
      })
      .catch((error) => {
        error.message
          ? WarningToast(error?.response?.data?.message)
          : ErrorToast("Something went wrong");
      });
  };

  useEffect(() => {
    const handleResize = setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  });

  const url = singleFirm.logo;
  const handleContactPerson = () => {
    setContactPerson(true);
    setShowContactPerson(true);
  };

  return (
    <div>
      <Toaster />
      <SubHeader title="Update Firm" />
      <Row
        className="text-dark mx-3 mb-5"
        style={{
          height: "100%",
          minHeight: "70vh",
          marginTop: screenWidth >= 1200 ? "-1%" : "-3%",
        }}
      >
        <form onSubmit={handleUpdate}  noValidate>
          <div
            className="bg-white mb-2 px-3 rounded text-dark"
            style={{ minHeight: "3rem" }}
          >
            <Card.Header className="bg-white" style={{ width: "100%" }}>
              <Row className="w-100" onClick={() => setShowBasic(!showBasic)}>
                <Col sm={11} style={{ cursor: "pointer" }}>
                  <h4 className=" text-primary">Basic Details</h4>
                </Col>
                <Col sm={1} className="text-end">
                  {showBasic === false ? (
                    <BsChevronDown
                      className="fs-4 fw-bold text-dark"
                      onClick={() => setShowBasic(true)}
                      style={{ cursor: "pointer" }}
                    />
                  ) : (
                    <BsChevronUp
                      className="fs-4 fw-bold text-dark"
                      onClick={() => setShowBasic(false)}
                      style={{ cursor: "pointer" }}
                    />
                  )}
                </Col>
              </Row>
            </Card.Header>
            {showBasic && (
              <div>
                <Row className="pb-3 px-4">
                  <Col className="mt-3" sm={6}>
                    <Form.Label htmlFor="FirmName">Firm Name</Form.Label>{" "}
                    <span style={{ color: "red", marginLeft: "-1px" }}>*</span>
                    <Form.Control
                      type="text"
                      name="FirmName"
                      value={form?.FirmName || ""}
                      onChange={handleChange}
                      className={`border ${
                        formErrors.FirmName ? "border-danger" : "border-primary"
                      }`}
                    />
                    {formErrors.FirmName && (
                      <small className="text-danger">
                        {formErrors.FirmName}
                      </small>
                    )}
                  </Col>

                  <Col className="mt-3" sm={6}>
                    <Form.Label>Website</Form.Label>{" "}
                    <span style={{ color: "red", marginLeft: "-1px" }}>*</span>
                    <input
                      type="url"
                      name="website"
                      placeholder="Website"
                      value={form?.website || ""}
                      onChange={handleChange}
                      className={`w-100 p-2 border ${
                        formErrors.website ? "border-danger" : "border-primary"
                      }`}
                      style={{ borderRadius: "5px" }}
                      required
                    />
                    {formErrors.website && (
                      <small className="text-danger">
                        {formErrors.website}
                      </small>
                    )}
                  </Col>

                  <Col className="mt-3" sm={6}>
                    <Form.Label>GSTIN</Form.Label>{" "}
                    <span style={{ color: "red", marginLeft: "-1px" }}>*</span>
                    <Form.Control
                      type="text"
                      name="gst_no"
                      value={form?.gst_no || ""}
                      placeholder="GST / Tax Id"
                      className={`border ${
                        formErrors.gst_no ? "border-danger" : "border-primary"
                      }`}
                      readOnly // Makes the field read-only
                    />
                    {formErrors.gst_no && (
                      <small className="text-danger">{formErrors.gst_no}</small>
                    )}
                  </Col>

                  <Col className="mt-3" sm={6}>
                    <Form.Label>Invoice Prefix</Form.Label>{" "}
                    <span style={{ color: "red", marginLeft: "-1px" }}>*</span>
                    <Form.Control
                      type="text"
                      name="invoicePrefix"
                      value={form?.invoicePrefix || ""}
                      placeholder="Invoice Prefix"
                      onChange={handleChange}
                      className={`border ${
                        formErrors.invoicePrefix
                          ? "border-danger"
                          : "border-primary"
                      }`}
                    />
                    {formErrors.invoicePrefix && (
                      <small className="text-danger">
                        {formErrors.invoicePrefix}
                      </small>
                    )}
                  </Col>
                </Row>
              </div>
            )}
          </div>
          <div className="bg-white my-3 px-3 rounded text-dark">
            <Card.Header className="bg-white" style={{ width: "100%" }}>
              <Row
                className="w-100"
                onClick={() => setShowContact(!showContact)}
              >
                <Col sm={11} style={{ cursor: "pointer" }}>
                  <h4 className=" text-primary">Contact</h4>
                </Col>
                <Col sm={1} className="text-end">
                  {showContact === false ? (
                    <BsChevronDown
                      className="fs-4 fw-bold text-dark"
                      onClick={() => setShowContact(true)}
                      style={{ cursor: "pointer" }}
                    />
                  ) : (
                    <BsChevronUp
                      className="fs-4 fw-bold text-dark"
                      onClick={() => setShowContact(false)}
                      style={{ cursor: "pointer" }}
                    />
                  )}
                </Col>
              </Row>
            </Card.Header>
            {showContact && (
              <Row className="pb-3 px-4">
                <Col className="mt-3" sm={6}>
                  <div style={{ display: "inline-flex", alignItems: "center" }}>
                    <Form.Label htmlFor="phone" style={{ marginBottom: 0 }}>
                      Phone
                    </Form.Label>
                    <span style={{ color: "red", marginLeft: "4px" }}>*</span>
                  </div>

                  <Form.Control
                    type="number"
                    name="phone"
                    pattern="\d{10}"
                    maxLength="10"
                    placeholder="Phone"
                    value={singleFirm?.phone || ""}
                    className="text-dark border-primary"
                    readOnly // Makes the field read-only
                  />
                </Col>
                <Col sm={6} className="mt-3">
                  <Form.Label htmlFor="phone">Email</Form.Label>{" "}
                  <span style={{ color: "red", marginLeft: "-1px" }}>*</span>
                  <Form.Control
                    type="email"
                    name="email"
                    pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
                    value={singleFirm?.email || ""}
                    placeholder="Email"
                    className="border-primary"
                    readOnly // Makes the field read-only
                  />
                </Col>

                <div className="my-3">
                  <hr />
                  <h4 className="text-dark">Contact Person</h4>
                  <input
                    type="radio"
                    name="contactperson"
                    className="border border-primary"
                    // value="link"
                    onClick={() => setContactPerson(true)}
                    style={{ cursor: "pointer" }}
                    defaultChecked
                    checked={contactPerson === true}
                  />
                  <label
                    className="fs-5 text-primary ms-1"
                    onClick={() => setContactPerson(true)}
                    style={{ cursor: "pointer", fontSize: "0.7rem" }}
                  >
                    Yes
                  </label>

                  <input
                    type="radio"
                    name="contactperson"
                    className="border border-primary ms-5"
                    // value="link"
                    onClick={() => setContactPerson(false)}
                    style={{ cursor: "pointer" }}
                    checked={contactPerson === false}
                  />
                  <label
                    className="fs-5 text-primary ms-1"
                    onClick={() => setContactPerson(false)}
                    style={{ cursor: "pointer", fontSize: "0.7rem" }}
                  >
                    No
                  </label>
                  {contactPerson && (
                    <Row>
                      <Col sm={6}>
                        <Form.Group>
                          <Form.Label>Name</Form.Label>
                          <Form.Control
                            type="text"
                            className="border-primary"
                            name="name"
                            onChange={handlePerson}
                            placeholder={
                              contactPersonDetails === undefined ||
                              contactPersonDetails.name === undefined
                                ? ""
                                : contactPersonDetails.name
                            }
                            // placeholder="Name"
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={6}>
                        <Form.Group>
                          <Form.Label>Email</Form.Label>
                          <Form.Control
                            type="email"
                            className="border-primary"
                            name="email"
                            onChange={handlePerson}
                            placeholder={
                              contactPersonDetails === undefined ||
                              contactPersonDetails.email === undefined
                                ? ""
                                : contactPersonDetails.email
                            }
                            // placeholder="Email"
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={6} className="mt-2">
                        <Form.Group>
                          <Form.Label>Phone</Form.Label>
                          <Form.Control
                            type="number"
                            className="border border-primary"
                            pattern="\d{10}"
                            maxLength={10}
                            name="phone"
                            onChange={handlePerson}
                            placeholder={
                              contactPersonDetails === undefined ||
                              contactPersonDetails.phone === undefined
                                ? ""
                                : contactPersonDetails.phone
                            }
                            // placeholder="Phone No."
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={6} className="mt-2">
                        <Form.Group>
                          <Form.Label>Alternative Phone</Form.Label>
                          <Form.Control
                            type="number"
                            className="border border-primary"
                            pattern="\d{10}"
                            maxLength="10"
                            name="altPhone"
                            onChange={handlePerson}
                            placeholder={
                              contactPersonDetails === undefined ||
                              contactPersonDetails.altPhone === undefined
                                ? ""
                                : contactPersonDetails.altPhone
                            }
                            // placeholder="Alternative Phone No."
                          />
                        </Form.Group>
                      </Col>
                   
                      <Col sm={6} className="mt-2">
                        <Form.Group>
                          <Form.Label>Address 1</Form.Label>
                          <Form.Control
                            type="text"
                            className="border-primary"
                            name="address1"
                            onChange={handlePerson}
                            placeholder={
                              contactPersonDetails === undefined ||
                              contactPersonDetails.address1 === undefined
                                ? ""
                                : contactPersonDetails.address1
                            }
                            // placeholder="Address 1"
                          />
                        </Form.Group>
                      </Col>
                      <Col sm={6} className="mt-2">
                        <Form.Group>
                          <Form.Label>Address 2</Form.Label>
                          <Form.Control
                            type="text"
                            className="border-primary"
                            name="address2"
                            onChange={handlePerson}
                            placeholder={
                              contactPersonDetails === undefined ||
                              contactPersonDetails.address2 === undefined
                                ? ""
                                : contactPersonDetails.address2
                            }
                            // placeholder="Address 2"
                          />
                        </Form.Group>
                      </Col>

                      <Col sm={6} className="mt-3">
                        <Form.Group style={{ position: "relative" }}>
                          <CountryStateCityDropdown
                            handleChange={handleChange}
                          />
                        </Form.Group>
                      </Col>
                    </Row>
                  )}
                </div>
              </Row>
            )}
          </div>
          <div
            className="bg-white mb-2 px-3 py-2 rounded text-dark"
            style={{ minHeight: "3rem" }}
          >
            <Row className="mb-3">
              <Col sm={1} className="px-4 mt-4">
                <button type="submit" className="m-0 p-0 bg-none border-0">
                  <span
                    className="m-0 p-0 bg-primary py-2 px-4 text-white"
                    style={{ borderRadius: "5px" }}
                  >
                    Update
                  </span>
                </button>
              </Col>
              {/* {singleFirm.email && ( */}
              {/* <Col>
                <>
                  {showMsg === true ? (
                    <div className="m-0 p-0 mb-2 ms-3">
                      <p className="text-danger" style={{ display: "inline" }}>
                        You want to delete the firm ?
                      </p>
                      <span
                        className="yesbtn"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowDelete(true)}
                      >
                        Yes
                      </span>
                      <span
                        className="nobtn"
                        style={{ cursor: "pointer" }}
                        onClick={() => setShowMsg(false)}
                      >
                        No
                      </span>
                    </div>
                  ) : (
                    <div className="m-0 p-0 mb-2">
                      <p
                        className="text-danger"
                        style={{ display: "inline" }}
                      ></p>
                      <span style={{ cursor: "pointer" }}></span>
                      <span style={{ cursor: "pointer" }}></span>
                    </div>
                  )}
                  <span
                    className="p-0 mt-5 bg-danger py-2 px-4 text-white"
                    onClick={() => setShowMsg(true)}
                    style={{ borderRadius: "5px", cursor: "pointer" }}
                  >
                    Delete
                  </span>
                </>
              </Col> */}
              {/* )} */}
            </Row>
          </div>
          {/* <Modal centered show={showDelete} onHide={() => setShowDelete(false)}>
            <Modal.Header closeButton>
              <Modal.Title>Delete</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <div
                className="d-flex w-100 text-dark"
                style={{ justifyContent: "space-between" }}
              >
                <p className="d-inline">You want to delete the firm ?</p>
                <div>
                  <span>
                    <Tooltip title="Delete">
                      <Link>
                        <MdDeleteOutline
                          className="fs-2 text-danger"
                          style={{ cursor: "pointer" }}
                          onClick={() => handleDeleteFirm()}
                        />
                      </Link>
                    </Tooltip>
                  </span>
                  <span>
                    <Tooltip title="Close">
                      <Link>
                        <Cancel
                          className="fs-2 text-primary"
                          style={{ cursor: "pointer" }}
                          onClick={() => setShowDelete(false)}
                        />
                      </Link>
                    </Tooltip>
                  </span>
                </div>
              </div>
            </Modal.Body>
          </Modal> */}
        </form>
      </Row>
    </div>
  );
};

export default EditFirm;
// import React, { useState, useEffect } from "react";
// import { useParams, useHistory } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import { getSingleFirm, updateFirm } from "../Hook/firmHooks";

// const EditFirm = () => {
//   const { firmId } = useParams();
//   const history = useHistory();
//   const orgName = localStorage.getItem("orgName");
//   const orgId = localStorage.getItem("orgId");

//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [success, setSuccess] = useState("");

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     formState: { errors },
//   } = useForm();

//   useEffect(() => {
//     getSingleFirm(firmId, orgId)
//       .then((response) => {
//         const firm = response.data.data;
//         setValue("FirmName", firm.name || "");//changed name to firm name
//         setValue("email", firm.email || "");
//         setValue("phone", firm.phone || "");
//         setValue("invoicePrefix", firm.invoicePrefix || "");
//         setValue("state", firm.add?.state || "");
//         setValue("country", firm.add?.country || "");
//         setLoading(false);
//       })
//       .catch((err) => {
//         setError(err.message || "Failed to fetch firm details.");
//         setLoading(false);
//       });
//   }, [firmId, orgId, setValue]);

//  const onSubmit = (data) => {
//   setLoading(true);
//   setError("");
//   setSuccess("");

//   // Transform data to match backend expectations
//   const payload = {
//     FirmName: data.FirmName,
//     email: data.email,
//     phone: data.phone,
//     invoicePrefix: data.invoicePrefix,
//     add: {
//       state: data.state,
//       country: data.country,
//     },
//   };

//   console.log("Payload Before API Call:", payload);

//   updateFirm(firmId, payload)
//     .then(() => {
//       setSuccess("Firm details updated successfully!");
//       setLoading(false);
//       setTimeout(() => history.push(`/${orgName}/dashboard/firm/about-firm/${firmId}`), 2000);
//     })
//     .catch((err) => {
//       console.error("API Call Error:", err.response?.data || err.message);
//       setError(err.message || "Failed to update firm details.");
//       setLoading(false);
//     });
// };

// //added consoles in son submit to check the data being sent

//   return (
//     <div className="container mt-4">
//       {loading && (
//         <div className="text-center">
//           <p>Loading firm details...</p>
//         </div>
//       )}
//       {error && <div className="alert alert-danger">{error}</div>}
//       {success && <div className="alert alert-success">{success}</div>}
//       {!loading && !error && (
//         <form onSubmit={handleSubmit(onSubmit)}>
//          <div className="mb-3">
//   <label htmlFor="FirmName">Firm Name</label>
//   <input
//     id="FirmName"
//     className={`form-control ${errors.FirmName ? "is-invalid" : ""}`}
//     {...register("FirmName", { required: "Firm name is required." })}
//   />
//   {errors.FirmName && <div className="invalid-feedback">{errors.FirmName.message}</div>}
// </div>

//           <div className="mb-3">
//             <label htmlFor="email">Email</label>
//             <input
//               id="email"
//               type="email"
//               className={`form-control ${errors.email ? "is-invalid" : ""}`}
//               {...register("email", { required: "Firm email is required." })}
//             />
//             {errors.email && <div className="invalid-feedback">{errors.email.message}</div>}
//           </div>
//           <div className="mb-3">
//             <label htmlFor="phone">Phone</label>
//             <input
//               id="phone"
//               className={`form-control ${errors.phone ? "is-invalid" : ""}`}
//               {...register("phone", { required: "Phone number is required." })}
//             />
//             {errors.phone && <div className="invalid-feedback">{errors.phone.message}</div>}
//           </div>
//           <div className="mb-3">
//             <label htmlFor="invoicePrefix">Invoice Prefix</label>
//             <input
//               id="invoicePrefix"
//               className="form-control"
//               {...register("invoicePrefix", { required: "Invoice prefix is required." })}
//             />
//             {errors.invoicePrefix && <div className="invalid-feedback">{errors.invoicePrefix.message}</div>}
//           </div>
//           <div className="mb-3">
//             <label htmlFor="state">State</label>
//             <input id="state" className="form-control" {...register("state")} />
//           </div>
//           <div className="mb-3">
//             <label htmlFor="country">Country</label>
//             <input id="country" className="form-control" {...register("country")} />
//           </div>
//           <button className="btn btn-primary" type="submit">
//             Update Firm
//           </button>
//         </form>
//       )}
//     </div>
//   );
// };

// export default EditFirm;
