// import React, { useState, useEffect } from "react";
// import Card from "../../../../components/Card";
// import { API } from "../../../../backend";
// import { MdClear } from "react-icons/md";
// import { Modal, Row, Col, Form } from "react-bootstrap";
// // import { getCity, getCountries, getState } from "../Hook/CustomHooks";
// import { useHistory } from "react-router-dom";
// import { toast } from "react-hot-toast";
// import "../btnstyle.css";
// import { BsChevronDown, BsChevronUp } from "react-icons/bs";
// import { addNewFirm } from "../Hook/firmHooks";
// import axios from "axios";
// import { ErrorToast, SuccessToast, WarningToast } from "../../components/toast";
// import useFullPageLoader from "../Hook/useFullPageLoader";
// import { addRecentActivity } from "../Hook/recentActivityHooks";
// import { useLocation } from "react-router-dom";
// import { getCity, getCountries, getState } from "../Hook/CustomHooks";
// import LocationSelector from "./LocationSelector";
// const Addfirmmodal = (showFirm) => {
//   const location = useLocation();
//   // Update orgName and showFirm only if location.state exists

//   //  let orgName = location.state.orgName || orgName;
//   // const showFirm = location.state.showFirm || showFirm;
//   //  console.log(showFirm) //initialised show firm using location and passed from linkk in firmoptionsin firm list for fix
//   // const showFirm = true;

//   const [form, setForm] = useState({});
//   const [firmId, setFirmId] = useState("");
//   const [address, setAddress] = useState({});
//   const [countries, setCountries] = useState([]);
//   const [states, setStates] = useState([]);
//   const [cities, setCities] = useState([]);

//   const [clientCountry, setClientCountry] = useState("");
//   const [isOpenCountry, setIsOpenCountry] = useState(false);
//   const [clientState, setClientState] = useState("");
//   const [isOpen, setIsOpen] = useState(false);
//   const [country, setCountry] = useState("");
//   const [state, setState] = useState("");
//   const [city, setCity] = useState("");
//   // const [clientCity, setClientCity] = useState('');
//   // const [isOpenClientCity, setIsOpenClientCity] = useState(false);

//   // const [personCity, setPersonCity] = useState('');
//   // const [isOpenPersonCity, setIsOpenPersonCity] = useState(false);
//   const [personState, setPersonState] = useState("");
//   const [isOpenPersonState, setIsOpenPersonState] = useState(false);
//   const [personCountry, setPersonCountry] = useState("");
//   const [isOpenPersonCountry, setIsOpenPersonCountry] = useState(false);

//   const [personCountries, setPersonCountries] = useState([]);
//   const [personStates, setPersonStates] = useState([]);
//   const [personCities, setPersonCities] = useState([]);

//   const [showBasic, setShowBasic] = useState(true);
//   const [showContact, setShowContact] = useState(false);
//   const [contactPerson, setContactPerson] = useState(false);
//   const [person, setPerson] = useState({});
//   const [selectedCountry, setSelectedtCountry] = useState("");
//   const [selectedPersonCountry, setSelectedtPersonCountry] = useState("");
//   const [validated, setValidated] = useState(false);
//   const [loader, showLoader, hideLoader] = useFullPageLoader();

//   const [logo, setLogo] = useState("");
//   const [img, setImg] = useState("");

//   const orgId = localStorage.getItem("orgID");
//   const orgName = localStorage.getItem("orgName");
//   const history = useHistory();

//   const formData = new FormData();

//   const datetimeString = new Date();
//   const dateObject = new Date(datetimeString);

//   const formattedDate = `${dateObject.getDate()}/${
//     dateObject.getMonth() + 1
//   }/${dateObject.getFullYear()}`;
//   const formattedTime = dateObject.toLocaleTimeString();

// //   const handlePerson = (e) => {
// //     e.preventDefault();
// //     setPerson({
// //       ...person,
// //       [e.target.name]: e.target.value,
// //     });
// //     // if (e.target.name === "pinCode") {
// //     //     if (e.target.value > selectedPersonCountry === "United States" ? 7 : 6) {
// //     //         e.target.value = e.target.value.slice(0, selectedPersonCountry === "United States" ? 7 : 6)
// //     //         setPerson({
// //     //             ...person,
// //     //             pinCode: e.target.value
// //     //         })
// //     //     }
// //     // }

// //     if (
// //       e.target.name === "phone" ||
// //       e.target.name === "altPhone" ||
// //       e.target.name === "mobile" ||
// //       e.target.name === "altMobile"
// //     ) {
// //       e.target.value = Number(e.target.value.slice(0, 10)); //typecasting string to number
// //       setPerson({
// //         ...person,
// //         [e.target.name]: e.target.value,
// //       });
// //     }
// //     setForm({
// //       ...form,
// //       add: { ...address },
// //       contectPerson: person,
// //     });
// //   };

// //   const handleChange = (e) => {
// //     if (e.target.name === "phone") {
// //       e.target.value = e.target.value.slice(0, 10);
// //       setForm({
// //         ...form,
// //         phone: Number(e.target.value),
// //       });
// //     }

// //     setForm({
// //       ...form,
// //       [e.target.name]: e.target.value,
// //       orgId: orgId,
// //     });
// //   };
// const handlePerson = (e) => {
//   e.preventDefault();
//   const { name, value } = e.target;

//   // Limit phone-related fields to 10 digits and cast to number
//  const isPhoneField = ["phone", "altPhone", "mobile", "altMobile"].includes(name);
//   const newValue = isPhoneField 
//     ? value.replace(/[^0-9]/g, "") // Remove non-digit characters
//     : value;     {/*removed digit length*/}

//   // Update the person object
//   const updatedPerson = {
//     ...person,
//     [name]: newValue,
//   };
//   setPerson(updatedPerson);

//   // Update the form object
//   setForm({
//     ...form,
//     add: { ...address }, // Ensures address remains updated
//     contectPerson: updatedPerson,
//   });
// };
// const handleChange = (e) => {
//   const { name, value } = e.target;

//   // Limit phone field to 10 digits and cast to number
//   const isPhoneField = name === "phone";
// const newValue = isPhoneField 
//   ? value.replace(/[^0-9]/g, "") // Allow only numeric characters
//   : value;


//   // Update the form object
//   setForm({
//     ...form,
//     [name]: newValue,
//     orgId: orgId, // Ensure orgId is retained in every update
//   });
// };


//   const handleLogo = (e) => {
//     setLogo(e.target.files[0]);
//     setImg(URL.createObjectURL(e.target.files[0]));
//   };

//   //   const handleAddress = (e) => {
//   //     const { name, value } = e.target;

//   //     // Handle pinCode length restriction based on country
//   //     let newValue = value;
//   //     if (name === "pinCode") {
//   //       const maxLength = selectedCountry === "United States" ? 7 : 6;
//   //       if (value.length > maxLength) {
//   //         newValue = value.slice(0, maxLength);
//   //       }
//   //     }

//   //     // Update address with the new value
//   //     const updatedAddress = {
//   //       ...address,
//   //       [name]: newValue,
//   //       city: address.city || "",
//   //       state: address.state || "",
//   //       country: selectedCountry || "",
//   //     };

//   //     setAddress(updatedAddress);

//   //     // Update the form state with the new address
//   //     setForm({
//   //       ...form,
//   //       add: updatedAddress,
//   //     });
//   //   };
//   const handleAddress = (e) => {
//     const { name, value } = e.target;

//     // Handle pinCode length restriction based on selected country
//     let newValue = value;
//     if (name === "pinCode") {
//       const maxLength = selectedCountry === "United States" ? 7 : 6;
//       if (value.length > maxLength) {
//         newValue = value.slice(0, maxLength);
//       }
//     }

//     // Update the `address` state with the new value
//     const updatedAddress = {
//       ...address,
//       [name]: newValue,
//     };

//     setAddress(updatedAddress);

//     // Update the `form` state, particularly the `add` field
//     setForm((prevForm) => ({
//       ...prevForm,
//       add: {
//         ...prevForm.add,
//         ...updatedAddress,
//         country: name === "country" ? newValue : selectedCountry || "",
//         state: name === "state" ? newValue : address.state || "",
//         city: name === "city" ? newValue : address.city || "",
//         pinCode: name === "pinCode" ? newValue : address.pinCode || "",
//       },
//     }));
//   };

//   const handlePincode = (e) => {
//     if (e.target.value.length > 6) e.target.value = e.target.value.slice(0, 6);
//     setAddress({
//       ...address,
//       pinCode: Number(e.target.value),
//     });
//   };

//   const handlePersonPincode = (e) => {
//     if (e.target.value.length > 6) e.target.value = e.target.value.slice(0, 6);
//     setPerson({
//       ...person,
//       pinCode: Number(e.target.value), //typecating pincode tonumber
//     });
//   };
//   useEffect(() => {
//     console.log("rendered add firm modal");
//     console.log("showfirm passed to add firm modal", showFirm);
//   });

//   // useEffect(() => {
//   //     getCountries().then((res) => {
//   //         setCountries(res);
//   //     });
//   // }, []);

//   // useEffect(() => {
//   //     if (address.country) {
//   //         getState(address.country).then((res) => {
//   //             setStates(res);
//   //         });
//   //     }
//   // }, [address.country]);

//   // useEffect(() => {
//   //     if (address.state) {
//   //         getCity(address.state).then((res) => {
//   //             setCities(res);
//   //         });
//   //     }
//   // }, [address.state]);

//   useEffect(() => {
//     getCountries().then((res) => {
//       setPersonCountries(res);
//     });
//   }, []);

//   // useEffect(() => {
//   //     if (person.country) {
//   //         getState(person.country).then((res) => {
//   //             setPersonStates(res);
//   //         });
//   //     }
//   // }, [person.country]);

//   // useEffect(() => {
//   //     if (person.state) {
//   //         getCity(person.state).then((res) => {
//   //             setPersonCities(res);
//   //         });
//   //     }
//   // }, [person.state]);

//   const handleInputChangeCountry = (e) => {
//     setClientCountry(e.target.value);

//     setIsOpenCountry(true);
//     setAddress({
//       ...address,
//       country: e.target.value,
//     });
//   };

//   const handleOptionClickCountry = (i) => {
//     setClientCountry(i);
//     setAddress({
//       ...address,
//       country: i,
//     });
//     setIsOpenCountry(false);
//   };

//   // const handleInputChange = (e) => {
//   //     setClientState(e.target.value);

//   //     setIsOpen(true);
//   //     setAddress({
//   //         ...address,
//   //         state: e.target.value
//   //     })
//   // };

//   const handleOptionClick1 = (i) => {
//     setClientState(i);
//     setAddress({
//       ...address,
//       state: i,
//     });
//     setIsOpen(false);
//   };

//   // const handleInputChangeCity = (e) => {
//   //     setClientCity(e.target.value);

//   //     setIsOpenClientCity(true);
//   //     setAddress({
//   //         ...address,
//   //         city: e.target.value
//   //     })
//   // };

//   // const handleOptionClickCity = (i) => {
//   //     setClientCity(i)
//   //     setAddress({
//   //         ...address,
//   //         city: i
//   //     })
//   //     setIsOpenClientCity(false);
//   // };

//   // const filteredCountryOptions = countries.filter((option) =>
//   //     (option.country_name).toLowerCase().includes(clientCountry.toLowerCase())
//   // );

//   // const filteredOptions = states.filter((option) =>
//   //     (option.state_name).toLowerCase().includes(clientState.toLowerCase())
//   // );

//   // const filteredCityOptions = cities.filter((option) =>
//   //     (option.city_name).toLowerCase().includes(clientCity.toLowerCase())
//   // );

//   const handleChangePersonCountry = (e) => {
//     setPersonCountry(e.target.value);

//     setIsOpenPersonCountry(true);
//     setPerson({
//       ...person,
//       country: e.target.value,
//     });
//   };

//   const handleClickPersonCountry = (i) => {
//     setPersonCountry(i);
//     setPerson({
//       ...person,
//       country: i,
//     });
//     setIsOpenPersonCountry(false);
//   };

//   // const handleChangePersonState = (e) => {
//   //     setPersonState(e.target.value);

//   //     setIsOpenPersonState(true);
//   //     setPerson({
//   //         ...person,
//   //         state: e.target.value
//   //     })
//   // };

//   // const handleClickPersonState = (i) => {
//   //     setPersonState(i)
//   //     setPerson({
//   //         ...person,
//   //         state: i
//   //     })
//   //     setIsOpenPersonState(false);
//   // };

//   // const handlechangePersonCity = (e) => {
//   //     setPersonCity(e.target.value);

//   //     setIsOpenPersonCity(true);
//   //     setPerson({
//   //         ...person,
//   //         city: e.target.value
//   //     })
//   // };

//   // const handleClickPersonCity = (i) => {
//   //     setPersonCity(i)
//   //     setPerson({
//   //         ...person,
//   //         city: i
//   //     })
//   //     setIsOpenPersonCity(false);
//   // };

//   // const filteredPersonCountries = personCountries.filter((option) =>
//   //     (option.country_name).toLowerCase().includes(personCountry.toLowerCase())
//   // );

//   // const filteredPersonStates = personStates.filter((option) =>
//   //     (option.state_name).toLowerCase().includes(personState.toLowerCase())
//   // );

//   // const filteredPersonCities = personCities.filter((option) =>
//   //     (option.city_name).toLowerCase().includes(personCity.toLowerCase())
//   // );

//   const handleSubmitLogo = async (id) => {
//     formData.append("logo", logo);
//     const url = `${API}/firm/insertlogo/${id}`;
//     const config = {
//       method: "patch",
//       url: url,
//       data: formData,
//       headers: {
//         "Content-Type": "application/json",
//       },
//     };
//     try {
//       const response = await axios(config);
//     } catch (err) {
//       console.log(err.message);
//     }
//   };

//   const addFirm = async (e) => {
//     e.preventDefault();
//     const testForm = e.currentTarget;
//     if (testForm.checkValidity() === false) {
//       e.preventDefault();
//       e.stopPropagation();
//     }

//     setValidated(true);
//     console.log(form.FirmName, form.email, form.phone, form.address);
//     if (form.FirmName && form.email && form.phone) {
//       showLoader();
//       addNewFirm(form)
//         .then((response) => {
//           if (response.status === 201) {
//             const activityForm = {
//               module: "firm",
//               activity: "Firm Created",
//               activityDesc: `New firm ${form?.name} with email ${form?.email} is created`,
//               createdDate: formattedDate,
//               createdTime: formattedTime,
//             };

//             addRecentActivity(activityForm);

//             setFirmId(response.data.data._id);
//             SuccessToast("Firm created");
//             setTimeout(() => {
//               history.push(`/${orgName}/dashboard/firm/firm-list`);
//             }, 1000);
//           } else {
//             ErrorToast("Unable to create firm");
//           }
//         })
//         .catch((err) => {
//           // Log the entire error for debugging purposes
//           console.error("Error occurred:", err);

//           // Display a toast based on the error structure
//           if (err?.message) {
//             console.warn("API Error Message:", err.message);
//             WarningToast(err.message);
//           } else {
//             console.error("Unexpected Error Data:", err?.response?.data);
//             ErrorToast(err?.response?.data || "An unexpected error occurred.");
//           }
//         }); //change error format
//     } else {
//       window.scrollTo(0, 0);
//       ErrorToast("Fill reqiured fields");
//     }
//   };

//   useEffect(() => {
//     firmId.length > 0 && handleSubmitLogo(firmId);
//   }, [firmId]);
//   useEffect(() => {
//     console.log("Debugging AddFirmModal:");
//     console.log("Location object:", location);
//     console.log("Location state:", location.state);
//     console.log("showFirm:", showFirm, ", orgName:", orgName);
//   }, [location.state]);

//   return (
//     <div
//     // onClick={() =>
//     //     isOpen && setIsOpen(false) || isOpenClientCity && setIsOpenClientCity(false) || isOpenCountry && setIsOpenCountry(false) ||
//     //     isOpenPersonCity && setIsOpenPersonCity(false) || isOpenPersonState && setIsOpenPersonState(false) || isOpenCountry && setIsOpenCountry(false)
//     // }
//     >
//       <Modal size="lg" show={showFirm}>
//         <Modal.Header className="bg-primary">
//           <Col sm={11} className="text-white">
//             <h4 className="text-white">Create Firm</h4>
//           </Col>
//           <Col sm={1} className="text-end text-white">
//             <MdClear className="fs-4" style={{ cursor: "pointer" }} />
//           </Col>
//         </Modal.Header>
//         <Modal.Body>
//           <div>
//             <Form noValidate validated={validated} onSubmit={addFirm}>
//               <div
//                 className="bg-white mb-2 px-3 rounded text-dark"
//                 style={{ minHeight: "3rem" }}
//               >
//                 <Card.Header style={{ width: "100%" }}>
//                   <Row
//                     className="w-100 ms-1 bg-primary text-white py-2"
//                     onClick={() => setShowBasic(!showBasic)}
//                   >
//                     <Col sm={11} style={{ cursor: "pointer" }}>
//                       <h4 className=" text-white">Basic Details</h4>
//                     </Col>
//                     <Col sm={1} className="text-end">
//                       {showBasic === false ? (
//                         <BsChevronDown
//                           className="fs-4 fw-bold text-white"
//                           onClick={() => setShowBasic(true)}
//                           style={{ cursor: "pointer" }}
//                         />
//                       ) : (
//                         <BsChevronUp
//                           className="fs-4 fw-bold text-white"
//                           onClick={() => setShowBasic(false)}
//                           style={{ cursor: "pointer" }}
//                         />
//                       )}
//                     </Col>
//                   </Row>
//                 </Card.Header>
//                 {showBasic && (
//                   <div>
//                     <Row className="pb-3 px-4">
//                       <Col className="mt-3" sm={6}>
//                         <Form.Group>
//                           <Form.Label htmlFor="FirmName">Name</Form.Label>
//                           <Form.Control
//                             type="text"
//                             name="FirmName"
//                             placeholder={"Name"}
//                             onChange={handleChange}
//                             className="border-primary"
//                             required
//                           />
//                           <Form.Control.Feedback type="invalid">
//                             required
//                           </Form.Control.Feedback>
//                         </Form.Group>
//                       </Col>
//                       <Col className="mt-3" sm={6}>
//                         <Form.Label>Website</Form.Label>
//                         <input
//                           type="url"
//                           name="website"
//                           placeholder={"Website"}
//                           onChange={handleChange}
//                           className="w-100 p-2 border border-primary"
//                           style={{ borderRadius: "5px" }}
//                           required
//                         />
//                       </Col>
//                       <Col className="mt-3" sm={6}>
//                         <Form.Label>Logo</Form.Label>
//                         <input
//                           type="file"
//                           name="website"
//                           onChange={handleLogo}
//                           className="w-100 p-2 border border-primary"
//                           style={{ borderRadius: "5px" }}
//                         />
//                       </Col>
//                       <Col sm={6} className="mt-3">
//                         <img
//                           src={img}
//                           alt="logo"
//                           width="70px"
//                           height="70px"
//                           className="rounded-circle mt-2"
//                         />
//                       </Col>
//                       <Col className="mt-3" sm={6}>
//                         <Form.Group>
//                           <Form.Label>GST / Tax Id</Form.Label>
//                           <input
//                             type="text"
//                             name="gst_no"
//                             placeholder="GST / Tax Id"
//                             onChange={handleChange}
//                             className="w-100 p-2 border border-primary"
//                             required
//                             style={{ borderRadius: "5px" }}
//                           />
//                         </Form.Group>
//                       </Col>
//                       <Col className="mt-3" sm={6}>
//                         <Form.Group>
//                           <Form.Label>Invoice Prefix</Form.Label>
//                           <Form.Control
//                             type="text"
//                             name="invoicePrefix"
//                             placeholder="Invoice Prefix"
//                             onChange={handleChange}
//                             className="border-primary"
//                             required
//                           />
//                           <Form.Control.Feedback type="invalid">
//                             required
//                           </Form.Control.Feedback>
//                         </Form.Group>
//                       </Col>
//                     </Row>
//                   </div>
//                 )}
//               </div>
//               <div className="bg-white my-3 px-3 rounded text-dark">
//                 <Card.Header style={{ width: "100%" }}>
//                   <Row
//                     className="w-100 ms-1 bg-primary text-white py-2"
//                     onClick={() => setShowContact(!showContact)}
//                   >
//                     <Col sm={11} style={{ cursor: "pointer" }}>
//                       <h4 className=" text-white">Contact</h4>
//                     </Col>
//                     <Col sm={1} className="text-end">
//                       {showContact === false ? (
//                         <BsChevronDown
//                           className="fs-4 fw-bold text-white"
//                           onClick={() => setShowContact(true)}
//                           style={{ cursor: "pointer" }}
//                         />
//                       ) : (
//                         <BsChevronUp
//                           className="fs-4 fw-bold text-white"
//                           onClick={() => setShowContact(false)}
//                           style={{ cursor: "pointer" }}
//                         />
//                       )}
//                     </Col>
//                   </Row>
//                 </Card.Header>
//                 {showContact && (
//                   <Row className="pb-3 px-4">
//                     <Col className="mt-3" sm={6}>
//                       <Form.Group>
//                         <Form.Label htmlFor="phone">Phone</Form.Label>
//                         <Form.Control
//                           type="number"
//                           name="phone"
//                           pattern="\d{10}"
//                           maxLength="10"
//                           placeholder={"Phone"}
//                           onChange={handleChange}
//                           className="text-dark border-primary"
//                           required
//                         />
//                         <Form.Control.Feedback type="invalid">
//                           required
//                         </Form.Control.Feedback>
//                       </Form.Group>
//                       {/* <PhoneInput
//                       placeholder="Phone Number"
//                       // country="US"
//                       international
//                       defaultCountry="IN"
//                       value={value}
//                       onChange={setValue}
//                       // onChange={(e) => {
//                       //   if (e.target.value.length > 4) e.target.value = e.target.value.slice(0, 4)
//                       // }}
//                       className="text-dark px-2 py-2 border-primary" required
//                       style={{ border: "1px solid", borderRadius: "5px" }}
//                       limitMaxLength={10}
//                     /> */}
//                     </Col>
//                     <Col sm={6} className="mt-3">
//                       <Form.Group>
//                         <Form.Label htmlFor="phone">Email</Form.Label>
//                         <Form.Control
//                           type="email"
//                           name="email"
//                           pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
//                           placeholder={"Email"}
//                           onChange={handleChange}
//                           className="border-primary"
//                           required
//                         />
//                         <Form.Control.Feedback type="invalid">
//                           required
//                         </Form.Control.Feedback>
//                       </Form.Group>
//                     </Col>
//                     <Col sm={6} className="mt-3">
//                       <Form.Group>
//                         <Form.Label htmlFor="address">
//                           Address line 1
//                         </Form.Label>
//                         <Form.Control
//                           type="text"
//                           name="address1"
//                           onChange={handleAddress}
//                           placeholder={"Address"}
//                           className="border-primary"
//                           required
//                         />
//                         <Form.Control.Feedback type="invalid">
//                           required
//                         </Form.Control.Feedback>
//                       </Form.Group>
//                     </Col>
//                     <Col sm={6} className="mt-3">
//                       <Form.Label htmlFor="address">Address line 2</Form.Label>
//                       <Form.Control
//                         type="text"
//                         name="address2"
//                         onChange={handleAddress}
//                         placeholder={"Address"}
//                         className="border-primary"
//                         required
//                       />
//                       <Form.Control.Feedback type="invalid">
//                         required
//                       </Form.Control.Feedback>
//                     </Col>

//                     <Form.Group
//                       style={{ position: "relative" }}
//                       className="col-sm-6 form-group"
//                     >
//                       <div className="address-form">
//                         {/* Select Country */}
//                         <LocationSelector
//                           label="Select Country"
//                           placeholder="Select Country"
//                           apiFetch={() => getCountries()}
//                           value={country.name || ""}
//                           onChange={(selectedCountry) => {
//                             setCountry(selectedCountry);
//                             setState({});
//                             setCity({});

//                             // Update `address` and `form`
//                             const updatedAddress = {
//                               ...address,
//                               country: selectedCountry.name || "",
//                               state: "",
//                               city: "",
//                             };
//                             setAddress(updatedAddress);

//                             setForm((prevForm) => ({
//                               ...prevForm,
//                               add: {
//                                 ...prevForm.add,
//                                 ...updatedAddress,
//                               },
//                             }));
//                           }}
//                         />

//                         {/* Select State */}
//                         <LocationSelector
//                           label="Select State"
//                           placeholder="Select State"
//                           apiFetch={({ countryISO }) => getState(countryISO)}
//                           dependentValues={{ countryISO: country.iso2 }}
//                           value={state.name || ""}
//                           onChange={(selectedState) => {
//                             setState(selectedState);
//                             setCity({});

//                             // Update `address` and `form`
//                             const updatedAddress = {
//                               ...address,
//                               state: selectedState.name || "",
//                               city: "",
//                             };
//                             setAddress(updatedAddress);

//                             setForm((prevForm) => ({
//                               ...prevForm,
//                               add: {
//                                 ...prevForm.add,
//                                 ...updatedAddress,
//                               },
//                             }));
//                           }}
//                           disabled={!country.iso2}
//                         />

//                         {/* Select City */}
//                         <LocationSelector
//                           label="Select City"
//                           placeholder="Select City"
//                           apiFetch={({ countryISO, stateISO }) =>
//                             getCity(countryISO, stateISO)
//                           }
//                           dependentValues={{
//                             countryISO: country.iso2,
//                             stateISO: state.iso2,
//                           }}
//                           value={city.name || ""}
//                           onChange={(selectedCity) => {
//                             setCity(selectedCity);

//                             // Update `address` and `form`
//                             const updatedAddress = {
//                               ...address,
//                               city: selectedCity.name || "",
//                             };
//                             setAddress(updatedAddress);

//                             setForm((prevForm) => ({
//                               ...prevForm,
//                               add: {
//                                 ...prevForm.add,
//                                 ...updatedAddress,
//                               },
//                             }));
//                           }}
//                           disabled={!state.iso2}
//                         />

//                         {/* Enter Pin Code */}
//                         <Form.Group>
//                           <Form.Label>Pin Code</Form.Label>
//                           <Form.Control
//                             type="text"
//                             className="border border-primary"
//                             value={address.pinCode || ""}
//                             placeholder="Enter Pin Code"
//                             onChange={handlePincode}
//                           />
//                         </Form.Group>
//                       </div>
//                       {/* <Form.Label>Select Country</Form.Label> */}
//                       {/* <Form.Control
//                                                     type="text"
//                                                     id="autocomplete-state"
//                                                     className="border border-primary"
//                                                     value={clientCountry}
//                                                     name="state"
//                                                     placeholder="Select Country"
//                                                     onChange={handleInputChangeCountry}
//                                                     onClick={() => setIsOpenCountry(true)}
//                                                     // onBlur={() => setIsOpen(false)}
//                                                     required
//                                                 /> */}
//                       {/* <Form.Control.Feedback type="invalid">required</Form.Control.Feedback> */}

//                       {/* {isOpenCountry && (
//                                                     <>
//                                                         <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
//                                                             {
//                                                                 countries.length > 0 ? (
//                                                                     filteredCountryOptions.length > 0 ? (
//                                                                         filteredCountryOptions.map((option, i) => (
//                                                                             <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickCountry(option.country_name)}>
//                                                                                 {option.country_name}
//                                                                             </div>
//                                                                         ))
//                                                                     ) : (
//                                                                         <div className="mt-2">No match found</div>
//                                                                     )
//                                                                 ) : (
//                                                                     <div className="mt-2">Loading . . . . </div>
//                                                                 )
//                                                             }
//                                                         </div>
//                                                     </>
//                                                 )} */}
//                     </Form.Group>

//                     {/* <Form.Group style={{ position: 'relative' }} className="col-sm-6 form-group">
//                                                 <Form.Label>Select State</Form.Label>
//                                                 <Form.Control
//                                                     type="text"
//                                                     id="autocomplete-state"
//                                                     className="border border-primary"
//                                                     value={clientState}
//                                                     name="state"
//                                                     placeholder="Select State"
//                                                     onChange={handleInputChange}
//                                                     onClick={() => setIsOpen(true)}
//                                                     // onBlur={() => setIsOpen(false)}
//                                                     required
//                                                 />
//                                                 <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>

//                                                 {/* {isOpen && (
//                                                     <>
//                                                         <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
//                                                             {
//                                                                 states.length > 0 ? (
//                                                                     filteredOptions.length > 0 ? (
//                                                                         filteredOptions.map((option, i) => (
//                                                                             <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClick1(option.state_name)}>
//                                                                                 {option.state_name}
//                                                                             </div>
//                                                                         ))
//                                                                     ) : (
//                                                                         <div className="mt-2">No match found</div>
//                                                                     )
//                                                                 ) : (
//                                                                     <div className="mt-2">Select country first </div>
//                                                                 )
//                                                             }
//                                                         </div>
//                                                     </>
//                                                 )} */}
//                     {/* </Form.Group> */}

//                     {/* <Form.Group style={{ position: 'relative' }} className="col-sm-6 form-group">
//                                                 <Form.Label>Select City</Form.Label>
//                                                 <Form.Control
//                                                     type="text"
//                                                     id="autocomplete-state"
//                                                     className="border border-primary"
//                                                     value={clientCity}
//                                                     name="city"
//                                                     placeholder="Select City"
//                                                     onChange={handleInputChangeCity}
//                                                     onClick={() => setIsOpenClientCity(true)}
//                                                     // onBlur={() => setIsOpen(false)}
//                                                     required
//                                                 />
//                                                 <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
// {/* 
//                                                 {isOpenClientCity && (
//                                                     <>
//                                                         <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
//                                                             {
//                                                                 cities.length > 0 ? (
//                                                                     filteredCityOptions.length > 0 ? (
//                                                                         filteredCityOptions.map((option, i) => (
//                                                                             <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickCity(option.city_name)}>
//                                                                                 {option.city_name}
//                                                                             </div>
//                                                                         ))
//                                                                     ) : (
//                                                                         <div className="mt-2">No match found</div>
//                                                                     )
//                                                                 ) : (
//                                                                     <div className="mt-2">Select state first </div>
//                                                                 )
//                                                             }
//                                                         </div>
//                                                     </>
//                                                 )} */}
//                     {/* </Form.Group> */}

//                     {/* <Col sm={6} className="">
//                                                 <Form.Group>
//                                                     <Form.Label htmlFor="address">Pincode / Zipcode</Form.Label>
//                                                     <Form.Control type="number" name="pinCode"
//                                                         placeholder={"Pincode/Zipcode"} onChange={handleAddress} className="border-primary"
//                                                         required
//                                                     />
//                                                     <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
//                                                 </Form.Group>
//                                             </Col> */}
//                     <div className="my-3">
//                       <hr />
//                       <h4 className="text-dark">Contact Person</h4>
//                       <input
//                         type="radio"
//                         name="contectperson"
//                         className="border border-primary"
//                         // value="link"
//                         onClick={() => setContactPerson(true)}
//                         style={{ cursor: "pointer" }}
//                         defaultChecked
//                         checked={contactPerson === true}
//                       />
//                       <label
//                         className="fs-5 text-primary ms-1"
//                         onClick={() => setContactPerson(true)}
//                         style={{ cursor: "pointer", fontSize: "0.7rem" }}
//                       >
//                         Yes
//                       </label>

//                       <input
//                         type="radio"
//                         name="contectperson"
//                         className="border border-primary ms-5"
//                         // value="link"
//                         onClick={() => setContactPerson(false)}
//                         style={{ cursor: "pointer" }}
//                         checked={contactPerson === false}
//                       />
//                       <label
//                         className="fs-5 text-primary ms-1"
//                         onClick={() => setContactPerson(false)}
//                         style={{ cursor: "pointer", fontSize: "0.7rem" }}
//                       >
//                         No
//                       </label>
//                       {contactPerson && (
//                         <Row>
//                           <Col sm={6}>
//                             <Form.Label>Name</Form.Label>
//                             <input
//                               type="text"
//                               className="w-100 p-2 border border-primary"
//                               name="name"
//                               style={{ borderRadius: "5px" }}
//                               onChange={handlePerson}
//                               placeholder="Name"
//                             />
//                           </Col>
//                           <Col sm={6}>
//                             <Form.Label>Email</Form.Label>
//                             <input
//                               type="email"
//                               className="w-100 p-2 border border-primary"
//                               name="email"
//                               onChange={handlePerson}
//                               style={{ borderRadius: "5px" }}
//                               placeholder="Email"
//                             />
//                           </Col>
//                           <Col sm={6} className="mt-2">
//                             <Form.Label>Phone</Form.Label>
//                             <input
//                               type="number"
//                               className="w-100 p-2 border border border-primary"
//                               pattern="\d{10}"
//                               maxLength={10}
//                               name="phone"
//                               onChange={handlePerson}
//                               style={{ borderRadius: "5px" }}
//                               placeholder="Phone No."
//                             />
//                             {/* <PhoneInput
//                                 placeholder="Phone Number"
//                                 // country="US"
//                                 international
//                                 defaultCountry="IN"
//                                 value={contactPersonValue}
//                                 onChange={setContactPersonValue}
//                                 className="text-dark px-2 py-2 border-primary"
//                                 style={{ border: "1px solid", borderRadius: "5px" }}
//                                 limitMaxLength={10}
//                               /> */}
//                           </Col>
//                           <Col sm={6} className="mt-2">
//                             <Form.Label>Alternative Phone</Form.Label>
//                             <input
//                               type="number"
//                               className="w-100 p-2 border border-primary"
//                               pattern="\d{10}"
//                               maxLength="10"
//                               name="altPhone"
//                               onChange={handlePerson}
//                               style={{ borderRadius: "5px" }}
//                               placeholder="Alternative Phone No."
//                             />
//                             {/* <PhoneInput
//                                 placeholder="Phone Number"
//                                 // country="US"
//                                 international
//                                 defaultCountry="IN"
//                                 value={contactPersonAlterValue}
//                                 onChange={setContactPersonAlterValue}
//                                 className="text-dark px-2 py-2 border-primary"
//                                 style={{ border: "1px solid", borderRadius: "5px" }}
//                                 limitMaxLength={10}
//                               /> */}
//                           </Col>
//                           <Col sm={6} className="mt-2">
//                             <Form.Label>Mobile</Form.Label>
//                             <input
//                               type="number"
//                               className="w-100 p-2 border border-primary"
//                               pattern="\d{10}"
//                               maxLength={10}
//                               name="mobile"
//                               onChange={handlePerson}
//                               style={{ borderRadius: "5px" }}
//                               placeholder="Mobile No."
//                             />
//                             {/* <PhoneInput
//                                 placeholder="Mobile Number"
//                                 // country="US"
//                                 international
//                                 defaultCountry="IN"
//                                 value={contactPersonMobile}
//                                 onChange={setContactPersonMobile}
//                                 className="text-dark px-2 py-2 border-primary"
//                                 style={{ border: "1px solid", borderRadius: "5px" }}
//                                 limitMaxLength={10}
//                               /> */}
//                           </Col>
//                           <Col sm={6} className="mt-2">
//                             <Form.Label>Alternative Mobile</Form.Label>
//                             <input
//                               type="number"
//                               className="w-100 p-2 border border-primary"
//                               pattern="\d{10}"
//                               maxLength="10"
//                               name="altMobile"
//                               onChange={handlePerson}
//                               style={{ borderRadius: "5px" }}
//                               placeholder="Alternative Mobile No."
//                             />
//                             {/* <PhoneInput
//                                 placeholder="Alternative Mobile Number"
//                                 // country="US"
//                                 international
//                                 defaultCountry="IN"
//                                 value={contactPersonAlterMobile}
//                                 onChange={setContactPersonAlterMobile}
//                                 className="text-dark px-2 py-2 border-primary"
//                                 style={{ border: "1px solid", borderRadius: "5px" }}
//                                 limitMaxLength={10}
//                               /> */}
//                           </Col>
//                           <Col sm={6} className="mt-2">
//                                                                 <Form.Label>Address 1</Form.Label>
//                                                                 <input type="text" className="w-100 p-2 border border-primary" name="address1" onChange={handlePerson} placeholder="Addresss 1" style={{ borderRadius: "5px" }} />
//                                                             </Col> 
//                            <Col sm={6} className="mt-2">
//                                                                 <Form.Label>Address 2</Form.Label>
//                                                                 <input type="text" className="w-100 p-2 border border-primary" name="address2" onChange={handlePerson} placeholder="Address 2" style={{ borderRadius: "5px" }} />
//                                                             </Col> 
//                           {/* <Col sm={6} className="mt-3">
//                                                                 <Form.Group style={{ position: 'relative' }}>
//                                                                     <Form.Label>Select Country</Form.Label>
//                                                                     <input
//                                                                         type="text"
//                                                                         id="autocomplete-state"
//                                                                         className="w-100 p-2 border border-primary"
//                                                                         value={personCountry}
//                                                                         name="personCountry"
//                                                                         placeholder="Select Country"
//                                                                         onChange={handleChangePersonCountry}
//                                                                         onClick={() => setIsOpenPersonCountry(true)}
//                                                                         style={{ borderRadius: "5px" }}
//                                                                     /> */}
//                           {/* 
//                                                                     {isOpenPersonCountry && (
//                                                                         <>
//                                                                             <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
//                                                                                 {
//                                                                                     personCountries.length > 0 ? (
//                                                                                         filteredPersonCountries.length > 0 ? (
//                                                                                             filteredPersonCountries.map((option, i) => (
//                                                                                                 <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleClickPersonCountry(option.country_name)}>
//                                                                                                     {option.country_name}
//                                                                                                 </div>
//                                                                                             ))
//                                                                                         ) : (
//                                                                                             <div className="mt-2">No match found</div>
//                                                                                         )
//                                                                                     ) : (
//                                                                                         <div className="mt-2">Loading . . . . </div>
//                                                                                     )
//                                                                                 }
//                                                                             </div>
//                                                                         </>
//                                                                     )} */}
//                           {/* </Form.Group> */}
//                           {/* </Col> */}

//                           {/* <Col sm={6} className="mt-3">
//                                                                 <Form.Group style={{ position: 'relative' }}>
//                                                                     <Form.Label>Select State</Form.Label>
//                                                                     {/* <input
//                                                                         type="text"
//                                                                         id="autocomplete-state"
//                                                                         className="w-100 m-0 p-2 border border-primary"
//                                                                         value={personState}
//                                                                         name="personState"
//                                                                         placeholder="Select State"
//                                                                         onChange={handleChangePersonState}
//                                                                         onClick={() => setIsOpenPersonState(true)}
//                                                                         style={{ borderRadius: "5px" }}
//                                                                     /> */}

//                           {/* {isOpenPersonState && (
//                                                                         <>
//                                                                             <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
//                                                                                 {
//                                                                                     personStates.length > 0 ? (
//                                                                                         filteredPersonStates.length > 0 ? (
//                                                                                             filteredPersonStates.map((option, i) => (
//                                                                                                 <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleClickPersonState(option.state_name)}>
//                                                                                                     {option.state_name}
//                                                                                                 </div>
//                                                                                             ))
//                                                                                         ) : (
//                                                                                             <div className="mt-2">No match found</div>
//                                                                                         )
//                                                                                     ) : (
//                                                                                         <div className="mt-2">Select country first </div>
//                                                                                     )
//                                                                                 }
//                                                                             </div>
//                                                                         </>
//                                                                     )} */}
//                           {/* </Form.Group> */}
//                           {/* </Col>  */}

//                           <Col sm={6} className="mt-3">
//                             {/* <Form.Group style={{ position: 'relative' }}>
//                                                                     <Form.Label>Select City</Form.Label>
//                                                                     <input
//                                                                         type="text"
//                                                                         id="autocomplete-state"
//                                                                         className="w-100  p-2 border border-primary"
//                                                                         value={personCity}
//                                                                         name="personCountry"
//                                                                         placeholder="Select City"
//                                                                         onChange={handlechangePersonCity}
//                                                                         onClick={() => setIsOpenPersonCity(true)}
//                                                                         style={{ borderRadius: "5px" }}
//                                                                     />

//                                                                     {isOpenPersonCity && (
//                                                                         <>
//                                                                             <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
//                                                                                 {
//                                                                                     personCities.length > 0 ? (
//                                                                                         filteredPersonCities.length > 0 ? (
//                                                                                             filteredPersonCities.map((option, i) => (
//                                                                                                 <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleClickPersonCity(option.city_name)}>
//                                                                                                     {option.city_name}
//                                                                                                 </div>
//                                                                                             ))
//                                                                                         ) : (
//                                                                                             <div className="mt-2">No match found</div>
//                                                                                         )
//                                                                                     ) : (
//                                                                                         <div className="mt-2">Select state first </div>
//                                                                                     )
//                                                                                 }
//                                                                             </div>
//                                                                         </>
//                                                                     )}
//                                                                 </Form.Group> */}

//                             {/*adding address form here*/}
//                             <div className="general-location-form">
//                               <LocationSelector
//                                 label="Select Country"
//                                 placeholder="Select Country"
//                                 apiFetch={() => getCountries()}
//                                 value={country.name || ""}
//                                 onChange={(selectedCountry) => {
//                                   setCountry(selectedCountry);
//                                   setState({});
//                                   setCity({});
//                                 }}
//                               />
//                               <LocationSelector
//                                 label="Select State"
//                                 placeholder="Select State"
//                                 apiFetch={({ countryISO }) =>
//                                   getState(countryISO)
//                                 }
//                                 dependentValues={{ countryISO: country.iso2 }}
//                                 value={state.name || ""}
//                                 onChange={(selectedState) => {
//                                   setState(selectedState);
//                                   setCity({});
//                                 }}
//                                 disabled={!country.iso2}
//                               />
//                               <LocationSelector
//                                 label="Select City"
//                                 placeholder="Select City"
//                                 apiFetch={({ countryISO, stateISO }) =>
//                                   getCity(countryISO, stateISO)
//                                 }
//                                 dependentValues={{
//                                   countryISO: country.iso2,
//                                   stateISO: state.iso2,
//                                 }}
//                                 value={city.name || ""}
//                                 onChange={setCity}
//                                 disabled={!state.iso2}
//                               />
//                             </div>
//                           </Col>
//                           <Col sm={6} className="mt-3">
//                             <Form.Label htmlFor="address">
//                               Pinocde/Zipcode
//                             </Form.Label>
//                             <Form.Control
//                               type="number"
//                               name="pinCode"
//                               placeholder={"Pincode/Zipcode"}
//                               onChange={handlePersonPincode}
//                               className="border-primary"
//                             />
//                           </Col>
//                         </Row>
//                       )}
//                     </div>
//                   </Row>
//                 )}
//               </div>
//               <div
//                 className="bg-white mb-2 px-3 py-2 rounded text-dark"
//                 style={{ minHeight: "3rem" }}
//               >
//                 <Row className="mb-3">
//                   <Col sm={1} className="px-4 mt-4">
//                     <button type="submit" className="p-0 bg-none border-0 ms-3">
//                       <span
//                         onMouseEnter={handleChange}
//                         className="m-0 p-0 bg-primary py-2 px-4 text-white"
//                         style={{ borderRadius: "5px" }}
//                       >
//                         {"Add"}
//                       </span>
//                     </button>
//                   </Col>
//                 </Row>
//               </div>
//             </Form>
//           </div>
//         </Modal.Body>
//       </Modal>
//     </div>
//   );
// };

// export default Addfirmmodal;
// // import React from 'react'

// // const Addfirmmodal = () => {
// //   return (
// //     <div>
// //       hii
// //     </div>
// //   )
// // }

// // export default Addfirmmodal
import React, { useState, useEffect } from 'react'
import Card from "../../../../components/Card";
import { API } from "../../../../backend";
import { MdClear } from "react-icons/md";
import { Modal, Row, Col, Form } from "react-bootstrap";
// import { getCity, getCountries, getState } from "../Hook/CustomHooks";
import { useHistory } from "react-router-dom";
import { toast } from "react-hot-toast";
import "../btnstyle.css";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { addNewFirm } from "../Hook/firmHooks";
import axios from "axios";
import { ErrorToast, SuccessToast, WarningToast } from '../../components/toast';
import useFullPageLoader from '../Hook/useFullPageLoader';
import { addRecentActivity } from '../Hook/recentActivityHooks';

import { useLocation } from 'react-router-dom';
import CountryStateCityDropdown from '../firm/components/CountryDropdown';

const Addfirmmodal = ({ getFirms, showFirm, setShowFirm }) => {
  
   const [errors, setErrors] = useState({}); //state for contact form visibility and errors
  const location = useLocation();
  // Update orgName and showFirm only if location.state exists

  //  let orgName = location.state.orgName || orgName;
    // const showFirm = location.state.showFirm || showFirm;
    //  console.log(showFirm) //initialised show firm using location and passed from linkk in firmoptionsin firm list for fix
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
      logo: "",
      uin: "",
      tinNo: "",
      cinNo: "",
    });
  //state for firm
 

    const [form, setForm] = useState({});
    const [firmId, setFirmId] = useState("");
    const [address, setAddress] = useState({});
    const [countries, setCountries] = useState([]);
    const [states, setStates] = useState([]);
    const [cities, setCities] = useState([]);

    const [clientCountry, setClientCountry] = useState('');
    const [isOpenCountry, setIsOpenCountry] = useState(false);
    const [clientState, setClientState] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    // const [clientCity, setClientCity] = useState('');
    // const [isOpenClientCity, setIsOpenClientCity] = useState(false);

    // const [personCity, setPersonCity] = useState('');
    // const [isOpenPersonCity, setIsOpenPersonCity] = useState(false);
    const [personState, setPersonState] = useState('');
    const [isOpenPersonState, setIsOpenPersonState] = useState(false);
    const [personCountry, setPersonCountry] = useState('');
    const [isOpenPersonCountry, setIsOpenPersonCountry] = useState(false);

    const [personCountries, setPersonCountries] = useState([]);
    const [personStates, setPersonStates] = useState([]);
    const [personCities, setPersonCities] = useState([]);

    const [showBasic, setShowBasic] = useState(true);
    const [showContact, setShowContact] = useState(false);
    const [contactPerson, setContactPerson] = useState(false);
    const [person, setPerson] = useState({});
    const [selectedCountry, setSelectedtCountry] = useState('');
    const [selectedPersonCountry, setSelectedtPersonCountry] = useState('');
    const [validated, setValidated] = useState(false);
    const [loader, showLoader, hideLoader] = useFullPageLoader();

    const [logo, setLogo] = useState("");
    const [img, setImg] = useState('');

    const orgId = localStorage.getItem("orgID");
    const orgName = localStorage.getItem("orgName");
    const history = useHistory();

    const formData = new FormData();

    const datetimeString = new Date();
    const dateObject = new Date(datetimeString);

    const formattedDate = `${dateObject.getDate()}/${dateObject.getMonth() + 1}/${dateObject.getFullYear()}`;
    const formattedTime = dateObject.toLocaleTimeString();
const handleClose = () => setShowFirm(false);
const handleSubmit = () => {
  getFirms();        // refresh the firm list
  handleClose();     // close the modal after saving
};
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

    const handlePerson = (e) => {
        e.preventDefault();
        setPerson({
            ...person,
            [e.target.name]: e.target.value,
        });
        if (e.target.name === "pinCode") {
            if (e.target.value > selectedPersonCountry === "United States" ? 7 : 6) {
                e.target.value = e.target.value.slice(0, selectedPersonCountry === "United States" ? 7 : 6)
                setPerson({
                    ...person,
                    pinCode: e.target.value
                })
            }
        }


        if (e.target.name === "phone" || e.target.name === 'altPhone' || e.target.name === 'mobile' || e.target.name === 'altMobile') {
            e.target.value = e.target.value.slice(0, 10)
            setPerson({
                ...person,
                [e.target.name]: e.target.value
            })
        }
        setForm({
            ...form,
            add: { ...address },
            contectPerson: person
        });
    };

    const handleChange = (e) => {

        if (e.target.name === 'phone') {
            e.target.value = e.target.value.slice(0, 10);
            setForm({
                ...form,
                phone: e.target.value
            })
        }

        setForm({
            ...form,
            [e.target.name]: e.target.value,
            orgId: orgId,
        });
    };


    const handleLogo = (e) => {
        setLogo(e.target.files[0]);
        setImg(URL.createObjectURL(e.target.files[0]));
    };

    const handleAddress = (e) => {
        setAddress({
            ...address,
            [e.target.name]: e.target.value,
        });
        if (e.target.name === "pinCode") {
            if (e.target.value > selectedCountry === "United States" ? 7 : 6) {
                e.target.value = e.target.value.slice(0, selectedCountry === "United States" ? 7 : 6)
                setAddress({
                    ...address,

                    pinCode: Number(e.target.value)

                })
            }
        }
        setForm({
            ...form,
            add: { ...address }
        });
    };


    const handlePincode = (e) => {
        if (e.target.value.length > 6) e.target.value = e.target.value.slice(0, 6)
        setAddress({
            ...address,
            pinCode: e.target.value
        })
    }

    const handlePersonPincode = (e) => {
        if (e.target.value.length > 6) e.target.value = e.target.value.slice(0, 6)
        setPerson({
            ...person,
            pinCode: e.target.value
        })
    }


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

    const handleInputChangeCountry = (e) => {
        setClientCountry(e.target.value);

        setIsOpenCountry(true);
        setAddress({
            ...address,
            country: e.target.value
        })
    };

    const handleOptionClickCountry = (i) => {
        setClientCountry(i)
        setAddress({
            ...address,
            country: i
        })
        setIsOpenCountry(false);
    };

    const handleInputChange = (e) => {
        setClientState(e.target.value);

        setIsOpen(true);
        setAddress({
            ...address,
            state: e.target.value
        })
    };

    const handleOptionClick1 = (i) => {
        setClientState(i)
        setAddress({
            ...address,
            state: i
        })
        setIsOpen(false);
    };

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



    const handleChangePersonCountry = (e) => {
        setPersonCountry(e.target.value);

        setIsOpenPersonCountry(true);
        setPerson({
            ...person,
            country: e.target.value
        })
    };

    const handleClickPersonCountry = (i) => {
        setPersonCountry(i);
        setPerson({
            ...person,
            country: i
        })
        setIsOpenPersonCountry(false);
    };

    const handleChangePersonState = (e) => {
        setPersonState(e.target.value);

        setIsOpenPersonState(true);
        setPerson({
            ...person,
            state: e.target.value
        })
    };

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

    const handleSubmitLogo = async (id) => {
        formData.append("logo", logo);
        const url = `${API}/firm/insertlogo/${id}`;
        const config = {
            method: "patch",
            url: url,
            data: formData,
            headers: {
                "Content-Type": "application/json"
            }
        }
        try {
            const response = await axios(config);
        }
        catch (err) {
            console.log(err.message);
        }
    }

    const addFirm = async (e) => {
        e.preventDefault();
        const testForm = e.currentTarget;
        if (testForm.checkValidity() === false) {
            e.preventDefault();
            e.stopPropagation();
        }

        setValidated(true);

        if (form.name && form.email && form.phone && form.address) {
            showLoader();
            addNewFirm(form).then((response) => {
                if (response.status === 201) {

                    const activityForm = {
                        module: "firm",
                        activity: "Firm Created",
                        activityDesc: `New firm ${form?.name} with email ${form?.email} is created`,
                        createdDate: formattedDate,
                        createdTime: formattedTime
                    };

                    addRecentActivity(activityForm);

                    setFirmId(response.data.data._id);
                    SuccessToast("Firm created");
                    setTimeout(() => {
                        history.push(`/${orgName}/dashboard/firm/firm-list`);
                    }, 1000)
                } else {
                    ErrorToast("Unable to create firm");
                }
            }).catch((err) => err?.response?.data?.message ? WarningToast(err?.response?.data?.message) : ErrorToast("Something went wrong"))
        } else {
            window.scrollTo(0, 0);
            ErrorToast("Fill reqiured fields")
        }
    };

    useEffect(() => {
        firmId.length > 0 && handleSubmitLogo(firmId);
    }, [firmId])

    useEffect(() => {
  console.log('Debugging AddFirmModal:');
  console.log('Location object:', location);
  console.log('Location state:', location.state);
//   console.log('showFirm:', showFirm, ', orgName:', orgName);
}, [location.state]);


    return (
        <div
            // onClick={() =>
            //     isOpen && setIsOpen(false) || isOpenClientCity && setIsOpenClientCity(false) || isOpenCountry && setIsOpenCountry(false) ||
            //     isOpenPersonCity && setIsOpenPersonCity(false) || isOpenPersonState && setIsOpenPersonState(false) || isOpenCountry && setIsOpenCountry(false)
            // }
        >

            <Modal size="lg"show={showFirm} onHide={handleClose} >

                <Modal.Header className="bg-primary">
                    <Col sm={11} className="text-white">
                        <h4 className="text-white">Create Firm</h4>
                    </Col>
                    <Col sm={1} className="text-end text-white">
                        <MdClear className="fs-4" onClick={() => setShowFirm(false)} style={{ cursor: "pointer" }} />
                    </Col>
                </Modal.Header>
                <Modal.Body>
                    <div>
                        <Form noValidate validated={validated} onSubmit={addFirm}>
                            <div className="bg-white mb-2 px-3 rounded text-dark" style={{ minHeight: "3rem" }}>
                                <Card.Header style={{ width: "100%" }}>
                                    <Row className="w-100 ms-1 bg-primary text-white py-2" onClick={() => setShowBasic(!showBasic)}>
                                        <Col sm={11} style={{ cursor: "pointer" }}>
                                            <h4 className=" text-white">Basic Details</h4>
                                        </Col>
                                        <Col sm={1} className="text-end">
                                            {showBasic === false ? (
                                                <BsChevronDown className="fs-4 fw-bold text-white" onClick={() => setShowBasic(true)} style={{ cursor: "pointer" }} />
                                            ) : (
                                                <BsChevronUp className="fs-4 fw-bold text-white" onClick={() => setShowBasic(false)} style={{ cursor: "pointer" }} />
                                            )}
                                        </Col>
                                    </Row>
                                </Card.Header>
                                {
                                    showBasic && (
                                        <div>
                                            <Row className="pb-3 px-4">
                                                <Col className="mt-3" sm={6}>
                                                    <Form.Group>
                                                        <Form.Label htmlFor="name">Name</Form.Label>
                                                        <Form.Control type="text" name="name" placeholder={"Name"} onChange={handleChange} className="border-primary" required />
                                                        <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>
                                                <Col className="mt-3" sm={6}>
                                                    <Form.Label>Website</Form.Label>
                                                    <input type="url" name="website"
                                                        placeholder={"Website"}
                                                        onChange={handleChange} className="w-100 p-2 border border-primary"
                                                        style={{ borderRadius: "5px" }}
                                                        required
                                                    />
                                                </Col>
                                                <Col className="mt-3" sm={6}>
                                                    <Form.Label>Logo</Form.Label>
                                                    <input type="file" name="website" onChange={handleLogo} className="w-100 p-2 border border-primary" style={{ borderRadius: "5px" }} />
                                                </Col>
                                                <Col sm={6} className="mt-3">
                                                    <img src={img} alt="logo" width="70px" height="70px" className="rounded-circle mt-2" />
                                                </Col>
                                                <Col className="mt-3" sm={6}>
                                                    <Form.Group>
                                                        <Form.Label>GST / Tax Id</Form.Label>
                                                        <input type="text" name="gst_no" placeholder="GST / Tax Id" onChange={handleChange} className="w-100 p-2 border border-primary" required style={{ borderRadius: "5px" }} />
                                                    </Form.Group>
                                                </Col>
                                                <Col className="mt-3" sm={6}>
                                                    <Form.Group>
                                                        <Form.Label>Invoice Prefix</Form.Label>
                                                        <Form.Control type="text" name="invoicePrefix" placeholder="Invoice Prefix" onChange={handleChange} className="border-primary" required />
                                                        <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
                                                    </Form.Group>
                                                </Col>
                                            </Row>
                                        </div>
                                    )
                                }
                            </div>
                            <div className="bg-white my-3 px-3 rounded text-dark">
                                <Card.Header style={{ width: "100%" }}>
                                    <Row className="w-100 ms-1 bg-primary text-white py-2" onClick={() => setShowContact(!showContact)}>
                                        <Col sm={11} style={{ cursor: "pointer" }}>
                                            <h4 className=" text-white">Contact</h4>
                                        </Col>
                                        <Col sm={1} className="text-end">
                                            {showContact === false ? (
                                                <BsChevronDown className="fs-4 fw-bold text-white" onClick={() => setShowContact(true)} style={{ cursor: "pointer" }} />
                                            ) : (
                                                <BsChevronUp className="fs-4 fw-bold text-white" onClick={() => setShowContact(false)} style={{ cursor: "pointer" }} />
                                            )}
                                        </Col>
                                    </Row>
                                </Card.Header>
                                {
                                    showContact && (
                                        <Row className="pb-3 px-4">
                                            <Col className="mt-3" sm={6}>
                                                <Form.Group>
                                                    <Form.Label htmlFor="phone">Phone</Form.Label>
                                                    <Form.Control type="number" name="phone" pattern="\d{10}" maxLength="10" placeholder={"Phone"}
                                                        onChange={handleChange} className="text-dark border-primary" required
                                                    />
                                                    <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
                                                </Form.Group>

                                                {/*adding tin cin uin no.*/}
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
                              className={`w-100 p-2 text-dark border ${
                                errors.uin ? "border-danger" : "border-primary"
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

                          <Form.Group className="col-md-6 form-group">
                            <Form.Label htmlFor="tinNo">TIN No.</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="tinNo"
                              name="tinNo"
                              placeholder="TIN No."
                            //   value={firmDetails.tinNo || ""}
                            //   onChange={(e) => {
                            //     console.log(
                            //       "TIN No. Changed:",
                            //       e.target.name,
                            //       "Value:",
                            //       e.target.value
                            //     ); // Debug log
                            //     handleFirmDetailsChange(
                            //       e.target.name,
                            //       e.target.value
                            //     );
                            //   }}
                            onChange={handleChange}
                              className={`w-100 p-2 border ${
                                errors.tinNo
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

                          <Form.Group className="col-md-6 form-group">
                            <Form.Label htmlFor="cinNo">CIN No.</Form.Label>{" "}
                            <span className="text-danger">*</span>
                            <input
                              type="text"
                              id="cinNo"
                              name="cinNo"
                              placeholder="CIN No."
                            //   value={firmDetails.cinNo || ""}
                            //   onChange={(e) => {
                            //     console.log(
                            //       "CIN No. Changed:",
                            //       e.target.name,
                            //       "Value:",
                            //       e.target.value
                            //     ); // Debug log
                            //     handleFirmDetailsChange(
                            //       e.target.name,
                            //       e.target.value
                            //     );
                            //   }}
                               onChange={handleChange}
                              className={`w-100 p-2 border ${
                                errors.cinNo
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
                                                {/* <PhoneInput
                      placeholder="Phone Number"
                      // country="US"
                      international
                      defaultCountry="IN"
                      value={value}
                      onChange={setValue}
                      // onChange={(e) => {
                      //   if (e.target.value.length > 4) e.target.value = e.target.value.slice(0, 4)
                      // }}
                      className="text-dark px-2 py-2 border-primary" required
                      style={{ border: "1px solid", borderRadius: "5px" }}
                      limitMaxLength={10}
                    /> */}
                                            </Col>
                                            <Col sm={6} className="mt-3">
                                                <Form.Group>
                                                    <Form.Label htmlFor="phone">Email</Form.Label>
                                                    <Form.Control type="email" name="email" pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$"
                                                        placeholder={"Email"}
                                                        onChange={handleChange} className="border-primary" required
                                                    />
                                                    <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
                                                </Form.Group>
                                            </Col>

                                             <Col sm={6} className="mt-3">

                                                <Form.Group>
                                                    <Form.Label htmlFor="address">Address 1</Form.Label>
                                                    <Form.Control type="text" name="address1" onChange={handleAddress}
                                                        placeholder={"Address"}
                                                        className="border-primary" required
                                                    />
                                                    <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
                                                </Form.Group>

                                            </Col> 
                                             <Col sm={6} className="mt-3">

                                                <Form.Label htmlFor="address">Address 2</Form.Label>
                                                <input type="text" name="address2" onChange={handleAddress}
                                                    placeholder={"Address"}
                                                    className="w-100 p-2 border border-primary"
                                                    style={{ borderRadius: "5px" }}
                                                />

                                            </Col> 

                                            <Form.Group style={{ position: 'relative' }} className="col-sm-6 form-group">
                                                <CountryStateCityDropdown handleChange={handleAddress}/>
                                                {/* <Form.Label>Select Country</Form.Label> */}
                                                {/* <Form.Control

                                                    type="text"
                                                    id="autocomplete-state"
                                                    className="border border-primary"
                                                    value={clientCountry}
                                                    name="state"
                                                    placeholder="Select Country"
                                                    onChange={handleInputChangeCountry}
                                                    onClick={() => setIsOpenCountry(true)}
                                                    // onBlur={() => setIsOpen(false)}
                                                    required
                                                />
                                                <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>

                                                {/* {isOpenCountry && (
                                                    <>
                                                        <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                                            {
                                                                countries.length > 0 ? (
                                                                    filteredCountryOptions.length > 0 ? (
                                                                        filteredCountryOptions.map((option, i) => (
                                                                            <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickCountry(option.country_name)}>
                                                                                {option.country_name}
                                                                            </div>
                                                                        ))
                                                                    ) : (
                                                                        <div className="mt-2">No match found</div>
                                                                    )
                                                                ) : (
                                                                    <div className="mt-2">Loading . . . . </div>
                                                                )
                                                            }
                                                        </div>
                                                    </>
                                                )} */}
                                            </Form.Group>

                                            <Form.Group style={{ position: 'relative' }} className="col-sm-6 form-group">
                                                <Form.Label>Select State</Form.Label>
                                                <Form.Control
                                                    type="text"
                                                    id="autocomplete-state"
                                                    className="border border-primary"
                                                    value={clientState}
                                                    name="state"
                                                    placeholder="Select State"
                                                    onChange={handleInputChange}
                                                    onClick={() => setIsOpen(true)}
                                                    // onBlur={() => setIsOpen(false)}
                                                    required
                                                />
                                                <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>

                                                {/* {isOpen && (
                                                    <>
                                                        <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                                            {
                                                                states.length > 0 ? (
                                                                    filteredOptions.length > 0 ? (
                                                                        filteredOptions.map((option, i) => (
                                                                            <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClick1(option.state_name)}>
                                                                                {option.state_name}
                                                                            </div>
                                                                        ))
                                                                    ) : (
                                                                        <div className="mt-2">No match found</div>
                                                                    )
                                                                ) : (
                                                                    <div className="mt-2">Select country first </div>
                                                                )
                                                            }
                                                        </div>
                                                    </>
                                                )} */}
                                            </Form.Group>

                                            {/* <Form.Group style={{ position: 'relative' }} className="col-sm-6 form-group">
                                                <Form.Label>Select City</Form.Label>
                                                <Form.Control
                                                    type="text"
                                                    id="autocomplete-state"
                                                    className="border border-primary"
                                                    value={clientCity}
                                                    name="city"
                                                    placeholder="Select City"
                                                    onChange={handleInputChangeCity}
                                                    onClick={() => setIsOpenClientCity(true)}
                                                    // onBlur={() => setIsOpen(false)}
                                                    required
                                                />
                                                <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
{/* 
                                                {isOpenClientCity && (
                                                    <>
                                                        <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                                            {
                                                                cities.length > 0 ? (
                                                                    filteredCityOptions.length > 0 ? (
                                                                        filteredCityOptions.map((option, i) => (
                                                                            <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickCity(option.city_name)}>
                                                                                {option.city_name}
                                                                            </div>
                                                                        ))
                                                                    ) : (
                                                                        <div className="mt-2">No match found</div>
                                                                    )
                                                                ) : (
                                                                    <div className="mt-2">Select state first </div>
                                                                )
                                                            }
                                                        </div>
                                                    </>
                                                )} */}
                                            {/* </Form.Group> */} 

                                            <Col sm={6} className="">
                                                <Form.Group>
                                                    <Form.Label htmlFor="address">Pincode / Zipcode</Form.Label>
                                                    <Form.Control type="number" name="pinCode"
                                                        placeholder={"Pincode/Zipcode"} onChange={handleAddress} className="border-primary"
                                                        required
                                                    />
                                                    <Form.Control.Feedback type="invalid">required</Form.Control.Feedback>
                                                </Form.Group>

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
                                                <label className="fs-5 text-primary ms-1" onClick={() => setContactPerson(true)} style={{ cursor: "pointer", fontSize: "0.7rem" }}>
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
                                                <label className="fs-5 text-primary ms-1" onClick={() => setContactPerson(false)} style={{ cursor: "pointer", fontSize: "0.7rem" }}>
                                                    No
                                                </label>
                                                {
                                                    contactPerson && (
                                                        <Row>
                                                            <Col sm={6}>
                                                                <Form.Label>Name</Form.Label>
                                                                <input type="text" className="w-100 p-2 border border-primary" name="name" style={{ borderRadius: "5px" }} onChange={handlePerson} placeholder="Name" />
                                                            </Col>
                                                            <Col sm={6}>
                                                                <Form.Label>Email</Form.Label>
                                                                <input type="email" className="w-100 p-2 border border-primary" name="email" onChange={handlePerson} style={{ borderRadius: "5px" }} placeholder="Email" />
                                                            </Col>
                                                            <Col sm={6} className="mt-2">
                                                                <Form.Label>Phone</Form.Label>
                                                                <input type="number" className='w-100 p-2 border border border-primary' pattern="\d{10}" maxLength={10} name="phone" onChange={handlePerson} style={{ borderRadius: "5px" }} placeholder="Phone No." />
                                                                {/* <PhoneInput
                                placeholder="Phone Number"
                                // country="US"
                                international
                                defaultCountry="IN"
                                value={contactPersonValue}
                                onChange={setContactPersonValue}
                                className="text-dark px-2 py-2 border-primary"
                                style={{ border: "1px solid", borderRadius: "5px" }}
                                limitMaxLength={10}
                              /> */}
                                                            </Col>
                                                            <Col sm={6} className="mt-2">
                                                                <Form.Label>Alternative Phone</Form.Label>
                                                                <input type="number" className='w-100 p-2 border border-primary' pattern="\d{10}" maxLength="10" name="altPhone" onChange={handlePerson} style={{ borderRadius: "5px" }} placeholder="Alternative Phone No." />
                                                                {/* <PhoneInput
                                placeholder="Phone Number"
                                // country="US"
                                international
                                defaultCountry="IN"
                                value={contactPersonAlterValue}
                                onChange={setContactPersonAlterValue}
                                className="text-dark px-2 py-2 border-primary"
                                style={{ border: "1px solid", borderRadius: "5px" }}
                                limitMaxLength={10}
                              /> */}
                                                            </Col>
                                                            <Col sm={6} className="mt-2">
                                                                <Form.Label>Mobile</Form.Label>
                                                                <input type="number" className='w-100 p-2 border border-primary' pattern="\d{10}" maxLength={10} name="mobile" onChange={handlePerson} style={{ borderRadius: "5px" }} placeholder="Mobile No." />
                                                                {/* <PhoneInput
                                placeholder="Mobile Number"
                                // country="US"
                                international
                                defaultCountry="IN"
                                value={contactPersonMobile}
                                onChange={setContactPersonMobile}
                                className="text-dark px-2 py-2 border-primary"
                                style={{ border: "1px solid", borderRadius: "5px" }}
                                limitMaxLength={10}
                              /> */}
                                                            </Col>
                                                            <Col sm={6} className="mt-2">
                                                                <Form.Label>Alternative Mobile</Form.Label>
                                                                <input type="number" className='w-100 p-2 border border-primary' pattern="\d{10}" maxLength="10" name="altMobile" onChange={handlePerson} style={{ borderRadius: "5px" }} placeholder="Alternative Mobile No." />
                                                                {/* <PhoneInput
                                placeholder="Alternative Mobile Number"
                                // country="US"
                                international
                                defaultCountry="IN"
                                value={contactPersonAlterMobile}
                                onChange={setContactPersonAlterMobile}
                                className="text-dark px-2 py-2 border-primary"
                                style={{ border: "1px solid", borderRadius: "5px" }}
                                limitMaxLength={10}
                              /> */}
                                                            </Col>
                                                            <Col sm={6} className="mt-2">
                                                                <Form.Label>Address 1</Form.Label>
                                                                <input type="text" className="w-100 p-2 border border-primary" name="address1" onChange={handlePerson} placeholder="Addresss 1" style={{ borderRadius: "5px" }} />
                                                            </Col>
                                                            <Col sm={6} className="mt-2">
                                                                <Form.Label>Address 2</Form.Label>
                                                                <input type="text" className="w-100 p-2 border border-primary" name="address2" onChange={handlePerson} placeholder="Address 2" style={{ borderRadius: "5px" }} />
                                                            </Col>
                                                            <Col sm={6} className="mt-3">
                                                                <Form.Group style={{ position: 'relative' }}>
                                                                    <Form.Label>Select Country</Form.Label>
                                                                    <input
                                                                        type="text"
                                                                        id="autocomplete-state"
                                                                        className="w-100 p-2 border border-primary"
                                                                        value={personCountry}
                                                                        name="personCountry"
                                                                        placeholder="Select Country"
                                                                        onChange={handleChangePersonCountry}
                                                                        onClick={() => setIsOpenPersonCountry(true)}
                                                                        style={{ borderRadius: "5px" }}
                                                                    />
{/* 
                                                                    {isOpenPersonCountry && (
                                                                        <>
                                                                            <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                                                                {
                                                                                    personCountries.length > 0 ? (
                                                                                        filteredPersonCountries.length > 0 ? (
                                                                                            filteredPersonCountries.map((option, i) => (
                                                                                                <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleClickPersonCountry(option.country_name)}>
                                                                                                    {option.country_name}
                                                                                                </div>
                                                                                            ))
                                                                                        ) : (
                                                                                            <div className="mt-2">No match found</div>
                                                                                        )
                                                                                    ) : (
                                                                                        <div className="mt-2">Loading . . . . </div>
                                                                                    )
                                                                                }
                                                                            </div>
                                                                        </>
                                                                    )} */}
                                                                </Form.Group>
                                                            </Col>

                                                            <Col sm={6} className="mt-3">
                                                                <Form.Group style={{ position: 'relative' }}>
                                                                    <Form.Label>Select State</Form.Label>
                                                                    <input
                                                                        type="text"
                                                                        id="autocomplete-state"
                                                                        className="w-100 m-0 p-2 border border-primary"
                                                                        value={personState}
                                                                        name="personState"
                                                                        placeholder="Select State"
                                                                        onChange={handleChangePersonState}
                                                                        onClick={() => setIsOpenPersonState(true)}
                                                                        style={{ borderRadius: "5px" }}
                                                                    />

                                                                    {/* {isOpenPersonState && (
                                                                        <>
                                                                            <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                                                                {
                                                                                    personStates.length > 0 ? (
                                                                                        filteredPersonStates.length > 0 ? (
                                                                                            filteredPersonStates.map((option, i) => (
                                                                                                <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleClickPersonState(option.state_name)}>
                                                                                                    {option.state_name}
                                                                                                </div>
                                                                                            ))
                                                                                        ) : (
                                                                                            <div className="mt-2">No match found</div>
                                                                                        )
                                                                                    ) : (
                                                                                        <div className="mt-2">Select country first </div>
                                                                                    )
                                                                                }
                                                                            </div>
                                                                        </>
                                                                    )} */}
                                                                </Form.Group>
                                                            </Col>

                                                            <Col sm={6} className="mt-3">
                                                                {/* <Form.Group style={{ position: 'relative' }}>
                                                                    <Form.Label>Select City</Form.Label>
                                                                    <input
                                                                        type="text"
                                                                        id="autocomplete-state"
                                                                        className="w-100  p-2 border border-primary"
                                                                        value={personCity}
                                                                        name="personCountry"
                                                                        placeholder="Select City"
                                                                        onChange={handlechangePersonCity}
                                                                        onClick={() => setIsOpenPersonCity(true)}
                                                                        style={{ borderRadius: "5px" }}
                                                                    />

                                                                    {isOpenPersonCity && (
                                                                        <>
                                                                            <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                                                                {
                                                                                    personCities.length > 0 ? (
                                                                                        filteredPersonCities.length > 0 ? (
                                                                                            filteredPersonCities.map((option, i) => (
                                                                                                <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleClickPersonCity(option.city_name)}>
                                                                                                    {option.city_name}
                                                                                                </div>
                                                                                            ))
                                                                                        ) : (
                                                                                            <div className="mt-2">No match found</div>
                                                                                        )
                                                                                    ) : (
                                                                                        <div className="mt-2">Select state first </div>
                                                                                    )
                                                                                }
                                                                            </div>
                                                                        </>
                                                                    )}
                                                                </Form.Group> */}
                                                            </Col>
                                                            <Col sm={6} className="mt-3">
                                                                <Form.Label htmlFor="address">Pinocde/Zipcode</Form.Label>
                                                                <Form.Control type="number" name="pinCode"
                                                                    placeholder={"Pincode/Zipcode"} onChange={handlePerson} className="border-primary"
                                                                />
                                                            </Col>
                                                        </Row>
                                                    )
                                                }
                                            </div>
                                        </Row>
                                    )
                                }
                            </div>
                            <div className="bg-white mb-2 px-3 py-2 rounded text-dark" style={{ minHeight: "3rem" }}>
                                <Row className="mb-3">
                                    <Col sm={1} className="px-4 mt-4">
                                        <button type="submit" className="p-0 bg-none border-0 ms-3">
                                            <span onMouseEnter={handleChange} className="m-0 p-0 bg-primary py-2 px-4 text-white" style={{ borderRadius: "5px" }}>{'Add'}</span>
                                        </button>
                                    </Col>
                                </Row>
                            </div>
                        </Form>
                    </div>
                </Modal.Body>
            </Modal>
        </div>
    )
}

export default Addfirmmodal

