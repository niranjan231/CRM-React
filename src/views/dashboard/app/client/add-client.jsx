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
// import { getFirmList } from "../Hook/firmHooks";
import OurFirms from "../firm/components/OurFirms";
import CountryStateCityDropdown from "../firm/components/CountryDropdown";

const AddClient = () => {
  const { id } = useParams();
  // const [formData, setFormData] = useState({
  //   address: {}, // Initialize address
  //   contactPerson: {},
  //   // Other fields...
  // });
  const [basicDetails, setBasicDetails] = useState({
    clientFirmName: "",
    firstName: "",
    lastName: "",
    website: "",
    email: "",
    phone: "",
    address: {
      address1: "",
      address2: "",
      city: "",
      state: "",
      pinCode: "",
      country: "",
    },
    taxId: "",
    tinNo: "",
    cinNo: "",
    orgId: "",
    firmId: "",
  });

  const [contactDetails, setContactDetails] = useState({
    contactPerson: {
      name: "",
      email: "",
      phone: "",
     
      altPhone: "",
      
      address1: "",
      address2: "",
      city: "",
      state: "",
      country: "",
      pinCode: null,
    },
  });
  console.log("Initial contactDetails:", contactDetails);

  const [allFirms, setAllFirms] = useState([]);

  const [personCountries, setPersonCountries] = useState([]);
  const [personStates, setPersonStates] = useState([]);
  const [personCities, setPersonCities] = useState([]);

  const [singleClient, setSingleClient] = useState({});
  const [singleClientAdd, setSingleClientAdd] = useState({});
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const [contactPersonDetails, setContactPersonDetails] = useState({});
  const [contactPerson, setContactPerson] = useState(false);
  const [isContactFormVisible, setIsContactFormVisible] = useState(false);
  const [person, setPerson] = useState({});
  const [validated, setValidated] = useState(false);

  const orgId = localStorage.getItem("orgID");
  const orgName = localStorage.getItem("orgName");
  const history = useHistory();
  // const navigate = useNavigate();

  const datetimeString = new Date();
  const dateObject = new Date(datetimeString);

  const formattedDate = `${dateObject.getDate()}/${
    dateObject.getMonth() + 1
  }/${dateObject.getFullYear()}`;
  const formattedTime = dateObject.toLocaleTimeString();

  const [errors, setErrors] = useState({}); //errors state for error

  useEffect(() => {
    getFirmList().then((response) => {
      console.log(response.status, "status in update lead for get all firms");
      if (response.status === 200) {
        setAllFirms(response.data.firms);
      } else setAllFirms([]);
    });
  }, []);
  const handleChange = () => {};
  //  const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   // Log raw field details
  //   console.log("Field Name:", name, "Raw Value:", value, "Type before processing:", typeof value);

  //   // Process specific fields
  //   const processedValue = name === "phone" ? Number(value.slice(0, 10)) || "" : value;

  //   console.log(
  //     "Processed Field:",
  //     name,
  //     "Value:",
  //     processedValue,
  //     "Type after processing:",
  //     typeof processedValue
  //   );

  //   // Update the formData state
  //   setFormData((prevState) => {
  //     const updatedData = { ...prevState, [name]: processedValue };
  //     console.log("Updated formData:", updatedData);
  //     return updatedData;
  //   });
  // };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   console.log(
  //     "Field Name:",
  //     name,
  //     "Raw Value:",
  //     value,
  //     "Type before processing:",
  //     typeof value
  //   );

  //   // Process specific fields like phone and pinCode
  //   const processedValue = [
  //     "phone",
  //     "mobile",
  //     "altPhone",
  //     "altMobile",
  //     "pinCode",
  //   ].includes(name)
  //     ? Number(value.slice(0, 10)) || ""
  //     : value;

  //   console.log(
  //     "Processed Field:",
  //     name,
  //     "Value:",
  //     processedValue,
  //     "Type after processing:",
  //     typeof processedValue
  //   );

  //   // Update `formData` state dynamically
  //   setFormData((prevState) => {
  //     const updatedData = { ...prevState };

  //     // Check if the field belongs to `address`
  //     if (
  //       [
  //         "address1",
  //         "address2",
  //         "pinCode",
  //         "city",
  //         "state",
  //         "country",
  //       ].includes(name)
  //     ) {
  //       updatedData.address = {
  //         ...prevState.address,
  //         [name]: processedValue,
  //       };
  //     }
  //     // Ensure email and phone fields are updated in root state, not under `contactPerson`
  //     else if (
  //       !["email", "phone", "mobile", "altPhone", "altMobile"].includes(name) &&
  //       [
  //         "name",
  //         "address1",
  //         "address2",
  //         "city",
  //         "state",
  //         "pinCode",
  //         "country",
  //       ].includes(name)
  //     ) {
  //       updatedData.contactPerson = {
  //         ...prevState.contactPerson,
  //         [name]: processedValue,
  //       };
  //     } else {
  //       updatedData[name] = processedValue;
  //     }

  //     console.log("Updated formData:", updatedData);
  //     return updatedData;
  //   });
  // };

  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   console.log(
  //     "Field Name:",
  //     name,
  //     "Raw Value:",
  //     value,
  //     "Type before processing:",
  //     typeof value
  //   );

  //   // Process specific fields like phone and pinCode
  //   const processedValue = [
  //     "phone",
  //     "mobile",
  //     "altPhone",
  //     "altMobile",
  //     "pinCode",
  //   ].includes(name)
  //     ? Number(value.slice(0, 10)) || ""
  //     : value;

  //   console.log(
  //     "Processed Field:",
  //     name,
  //     "Value:",
  //     processedValue,
  //     "Type after processing:",
  //     typeof processedValue
  //   );

  //   // Dynamically update the formData state
  //   setFormData((prevState) => {
  //     const updatedData = { ...prevState };

  //     // Check if the field belongs to the address group
  //     if (
  //       [
  //         "address1",
  //         "address2",
  //         "pinCode",
  //         "city",
  //         "state",
  //         "country",
  //       ].includes(name)
  //     ) {
  //       updatedData.address = {
  //         ...prevState.address,
  //         [name]: processedValue,
  //       };
  //     }
  //     // Check if the field belongs to the contactPerson group
  //     else if (
  //       ["name", "email", "phone", "mobile", "altPhone", "altMobile"].includes(
  //         name
  //       )
  //     ) {
  //       updatedData.contactPerson = {
  //         ...prevState.contactPerson,
  //         [name]: processedValue,
  //       };
  //     }
  //     // Handle all other fields
  //     else {
  //       updatedData[name] = processedValue;
  //     }

  //     console.log("Updated formData:", updatedData);
  //     return updatedData;
  //   });
  // };
  // const handleChange = (e) => {
  //   const { name, value } = e.target;

  //   console.log(
  //     "Field Name:",
  //     name,
  //     "Raw Value:",
  //     value,
  //     "Type before processing:",
  //     typeof value
  //   );

  //   // Process specific fields to restrict input length and type
  //   const processedValue = [
  //     "phone",
  //     "mobile",
  //     "altPhone",
  //     "altMobile",
  //     "pinCode",
  //   ].includes(name)
  //     ? value.slice(0, 10).replace(/\D/g, "") // Restrict to 10 digits, remove non-numeric characters
  //     : value;

  //   console.log(
  //     "Processed Field:",
  //     name,
  //     "Value:",
  //     processedValue,
  //     "Type after processing:",
  //     typeof processedValue
  //   );

  //   setFormData((prevState) => {
  //     const updatedData = { ...prevState };

  //     // Grouping fields by their context
  //     if (
  //       [
  //         "address1",
  //         "address2",
  //         "pinCode",
  //         "city",
  //         "state",
  //         "country",
  //       ].includes(name)
  //     ) {
  //       // Update `address` fields
  //       updatedData.address = {
  //         ...prevState.address,
  //         [name]: processedValue,
  //       };
  //     } else if (
  //       ["name", "email", "phone", "mobile", "altPhone", "altMobile"].includes(
  //         name
  //       )
  //     ) {
  //       // Update `contactPerson` fields
  //       updatedData.contactPerson = {
  //         ...prevState.contactPerson,
  //         [name]: processedValue,
  //       };
  //     } else {
  //       // Update all other fields
  //       updatedData[name] = processedValue;
  //     }

  //     console.log("Updated formData:", updatedData);
  //     return updatedData;
  //   });
  // };
  // Handle change for basic details
  const handleBasicDetailsChange = (e) => {
    const { name, value } = e.target;
    console.log("Field Name:", name);
    console.log("Input Value Before Processing:", value);

    // Check if the field is an address or a numeric field
    const isAddressField = [
      "address1",
      "address2",
      "city",
      "state",
      "pinCode",
      "country",
    ].includes(name);
    const isNumberField = ["pinCode"].includes(name);

    // Sanitize numeric input
    const processedValue = isNumberField
      ? parseInt(value.replace(/\D/g, ""), 10) || ""
      : value;

    console.log("Processed Value:", processedValue);

    setBasicDetails((prevState) => {
      if (isAddressField) {
        return {
          ...prevState,
          address: {
            ...prevState.address,
            [name]: processedValue,
          },
        };
      } else {
        return {
          ...prevState,
          [name]: processedValue,
        };
      }
    });
  };

  // Handle change for contact person details
  const handlePerson = (e) => {
    const { name, value } = e.target;

    console.log("Field Name:", name);
    console.log("Input Value Before Processing:", value);

    // Identify numeric fields
    const isNumberField = [
     
      "pinCode",
    ].includes(name);

    // Process and convert to number if it's a numeric field
    const processedValue = isNumberField
      ? parseInt(
          value.replace(/\D/g, "").slice(0, name === "pinCode" ? 6 : 10),
          10
        ) || 0
      : value;

    console.log("Processed Value (Final):", processedValue);

    setContactDetails((prevState) => {
      const updatedState = {
        ...prevState,
        contactPerson: {
          ...prevState.contactPerson,
          [name]: processedValue,
        },
      };
      console.log("Updated State in setContactDetails:", updatedState);
      return updatedState;
    });
  };

  // const handlePerson = (e) => {
  //   e.preventDefault();
  //   const { name, value } = e.target;

  //   // Determine if the field needs to be a number
  //   const isNumberField = [
  //     "phone",
  //     "altPhone",
  //     "mobile",
  //     "altMobile",
  //     "pinCode",
  //   ].includes(name);
  //   let processedValue = value;

  //   // Handle number-specific fields with constraints
  //   if (isNumberField) {
  //     processedValue = value.slice(0, name === "pinCode" ? 6 : 10); // Limit pinCode to 6 digits and phone fields to 10 digits
  //     processedValue = processedValue ? Number(processedValue) || "" : ""; // Convert to number or set to an empty string
  //   }

  //   // Update `person` state
  //   setPerson((prevPerson) => ({
  //     ...prevPerson,
  //     [name]: processedValue,
  //   }));

  //   // Update `formData` with the modified `person` state
  //   setFormData((prevFormData) => ({
  //     ...prevFormData,
  //     contactPerson: {
  //       ...prevFormData.contactPerson,
  //       [name]: processedValue,
  //     },
  //   }));

  //   console.log("Updated person state:", person);
  //   console.log("Updated formData state:", formData);
  // };

  // const handleAddress = (e) => {
  //   setAddress({
  //     ...address,
  //     [e.target.name]: e.target.value,
  //   });
  //   if (e.target.name === "pinCode") {
  //     if (e.target.value > selectedCountry === "United States" ? 7 : 6) {
  //       e.target.value = e.target.value.slice(0, selectedCountry === "United States" ? 7 : 6)
  //       setAddress({
  //         ...address,
  //         pinCode: e.target.value
  //       })
  //     }
  //   }
  //   setFormData({
  //     ...formData,
  //     add: { ...address }
  //   });
  // };

  // useEffect(() => {
  //   getCountries().then((res) => {
  //     setCountries(res);
  //   });
  // }, []);

  // useEffect(() => {
  //   if (address.country) {
  //     getState(address.country).then((res) => {
  //       setStates(res);
  //     });
  //   }
  // }, [address.country]);

  // useEffect(() => {
  //   if (address.state) {
  //     getCity(address.state).then((res) => {
  //       setCities(res);
  //     });
  //   }
  // }, [address.state]);

  // useEffect(() => {
  //   getCountries().then((res) => {
  //     setPersonCountries(res);
  //   });
  // }, []);

  // useEffect(() => {
  //   if (person.country) {
  //     getState(person.country).then((res) => {
  //       setPersonStates(res);
  //     });
  //   }
  // }, [person.country]);

  // useEffect(() => {
  //   if (person.state) {
  //     getCity(person.state).then((res) => {
  //       setPersonCities(res);
  //     });
  //   }
  // }, [person.state]);

  // const handleInputChangeCountry = (e) => {
  //   setClientCountry(e.target.value);

  //   setIsOpenCountry(true);
  //   setAddress({
  //     ...address,
  //     country: e.target.value
  //   })
  // };

  // const handleOptionClickCountry = (i) => {
  //   setClientCountry(i)
  //   setAddress({
  //     ...address,
  //     country: i
  //   })
  //   setIsOpenCountry(false);
  // };

  // const handleInputChange = (e) => {
  //   setClientState(e.target.value);

  //   setIsOpen(true);
  //   setAddress({
  //     ...address,
  //     state: e.target.value
  //   })
  // };

  // const handleOptionClick1 = (i) => {
  //   setClientState(i)
  //   setAddress({
  //     ...address,
  //     state: i
  //   })
  //   setIsOpen(false);
  // };

  // const handleInputChangeCity = (e) => {
  //   setClientCity(e.target.value);

  //   setIsOpenClientCity(true);
  //   setAddress({
  //     ...address,
  //     city: e.target.value
  //   })
  // };

  // const handleOptionClickCity = (i) => {
  //   setClientCity(i)
  //   setAddress({
  //     ...address,
  //     city: i
  //   })
  //   setIsOpenClientCity(false);
  // };

  // const filteredCountryOptions = countries.filter((option) =>
  //   (option.country_name).toLowerCase().includes(clientCountry.toLowerCase())
  // );

  // const filteredOptions = states.filter((option) =>
  //   (option.state_name).toLowerCase().includes(clientState.toLowerCase())
  // );

  // const filteredCityOptions = cities.filter((option) =>
  //   (option.city_name).toLowerCase().includes(clientCity.toLowerCase())
  // );

  // const handleChangePersonCountry = (e) => {
  //   setPersonCountry(e.target.value);

  //   setIsOpenPersonCountry(true);
  //   setPerson({
  //     ...person,
  //     country: e.target.value
  //   })
  // };

  // const handleClickPersonCountry = (i) => {
  //   setPersonCountry(i);
  //   setPerson({
  //     ...person,
  //     country: i
  //   })
  //   setIsOpenPersonCountry(false);
  // };

  // const handleChangePersonState = (e) => {
  //   setPersonState(e.target.value);

  //   setIsOpenPersonState(true);
  //   setPerson({
  //     ...person,
  //     state: e.target.value
  //   })
  // };

  // const handleClickPersonState = (i) => {
  //   setPersonState(i)
  //   setPerson({
  //     ...person,
  //     state: i
  //   })
  //   setIsOpenPersonState(false);
  // };

  // const handlechangePersonCity = (e) => {
  //   setPersonCity(e.target.value);

  //   setIsOpenPersonCity(true);
  //   setPerson({
  //     ...person,
  //     city: e.target.value
  //   })
  // };

  // const handleClickPersonCity = (i) => {
  //   setPersonCity(i)
  //   setPerson({
  //     ...person,
  //     city: i
  //   })
  //   setIsOpenPersonCity(false);
  // };

  // const filteredPersonCountries = personCountries.filter((option) =>
  //   (option.country_name).toLowerCase().includes(personCountry.toLowerCase())
  // );

  // const filteredPersonStates = personStates.filter((option) =>
  //   (option.state_name).toLowerCase().includes(personState.toLowerCase())
  // );

  // const filteredPersonCities = personCities.filter((option) =>
  //   (option.city_name).toLowerCase().includes(personCity.toLowerCase())
  // );

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const testForm = e.currentTarget;

  //   // Check form validity
  //   console.log("Checking form validity...");
  //   if (testForm.checkValidity() === false) {
  //     e.stopPropagation();
  //     console.error("Form validation failed.");
  //     setValidated(true); // Apply validation styles
  //     return;
  //   }

  //   setValidated(true);
  //   console.log("Form validated successfully.");

  //   // Fetch firmId from localStorage
  //   // const firmId = localStorage.getItem("firmId");
  //   // console.log("Fetched firmId from localStorage:", firmId);

  //   // Add firmId to formData
  //   const formDataWithFirmId = { ...formData };
  //   console.log("Form data on submit (with firmId):", formDataWithFirmId);

  //   // Validate required fields
  //   if (formDataWithFirmId.firstName) {
  //     console.log(
  //       "Required fields present:",
  //       "firstName =", formDataWithFirmId.firstName,
  //       ", add =", formDataWithFirmId.add
  //     );

  //     // Determine the client name
  //     const clientName = formDataWithFirmId?.clientFirmName
  //       ? formDataWithFirmId?.clientFirmName
  //       : `${formDataWithFirmId?.firstName} ${formDataWithFirmId?.lastName}`;
  //     console.log("Client name determined:", clientName);

  //     try {
  //       console.log("Calling addClient API with formData:", formDataWithFirmId);
  //       const response = await addClient(formDataWithFirmId);

  //       // Handle API response
  //       console.log("Response from addClient API:", response);
  //       if (response.status === 201) {
  //         console.log("Client added successfully. Preparing activityForm...");
  //         const activityForm = {
  //           module: "client",
  //           activity: "Client Added",
  //           activityDesc: `New client ${clientName} is added`,
  //           createdDate: formattedDate,
  //           createdTime: formattedTime,
  //         };

  //         console.log("Adding recent activity:", activityForm);
  //         addRecentActivity(activityForm);

  //         console.log("Displaying success toast and redirecting...");
  //         SuccessToast("Client added");
  //         setTimeout(() => {
  //           history.push(`/${orgName}/dashboard/client/client-list`);
  //         }, 1000);
  //       } else if (response.status === 400) {
  //         console.error("API returned error 400:", response.message);
  //         ErrorToast(response.message);
  //       }
  //     } catch (err) {
  //       console.error("Error occurred during addClient API call:", err);
  //       err?.response?.data?.message
  //         ? WarningToast(err?.response?.data?.message)
  //         : ErrorToast("Something went wrong");
  //     }
  //   } else {
  //     console.warn("Required fields missing:", {
  //       firstName: formDataWithFirmId.firstName,
  //       add: formDataWithFirmId.add,
  //     });
  //     window.scrollTo(0, 0);
  //     ErrorToast("Fill required fields");
  //   }
  // };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   const testForm = e.currentTarget;

  //   // Check form validity
  //   console.log("Checking form validity...");
  //   if (testForm.checkValidity() === false) {
  //     e.stopPropagation();
  //     setValidated(true); // Apply validation styles

  //     // Debugging form validation failure
  //     console.error("Form validation failed.");
  //     console.group("Validation Errors");
  //     for (let i = 0; i < testForm.elements.length; i++) {
  //       const element = testForm.elements[i];
  //       if (!element.validity.valid) {
  //         console.error(
  //           `Field validation failed: [name="${element.name}"] [value="${element.value}"]`
  //         );
  //         console.error("Validation issue(s):", element.validity);
  //       }
  //     }
  //     console.groupEnd();

  //     return;
  //   }

  //   setValidated(true);
  //   console.log("Form validated successfully.");

  //   // Fetch firmId from localStorage
  //   const formDataWithFirmId = { ...formData };
  //   console.log("Form data on submit (with firmId):", formDataWithFirmId);

  //   // Validate required fields
  //   if (formDataWithFirmId.firstName) {
  //     console.log(
  //       "Required fields present:",
  //       "firstName =",
  //       formDataWithFirmId.firstName,
  //       ", add =",
  //       formDataWithFirmId.add
  //     );

  //     // Determine the client name
  //     const clientName = formDataWithFirmId?.clientFirmName
  //       ? formDataWithFirmId?.clientFirmName
  //       : `${formDataWithFirmId?.firstName} ${formDataWithFirmId?.lastName}`;
  //     console.log("Client name determined:", clientName);

  //     try {
  //       console.log("Calling addClient API with formData:", formDataWithFirmId);
  //       const response = await addClient(formDataWithFirmId);

  //       // Handle API response
  //       console.log("Response from addClient API:", response);
  //       if (response.status === 201) {
  //         console.log("Client added successfully. Preparing activityForm...");
  //         const activityForm = {
  //           module: "client",
  //           activity: "Client Added",
  //           activityDesc: `New client ${clientName} is added`,
  //           createdDate: formattedDate,
  //           createdTime: formattedTime,
  //         };

  //         console.log("Adding recent activity:", activityForm);
  //         addRecentActivity(activityForm);

  //         console.log("Displaying success toast and redirecting...");
  //         SuccessToast("Client added");
  //         setTimeout(() => {
  //           history.push(`/${orgName}/dashboard/client/client-list`);
  //         }, 1000);
  //       } else if (response.status === 400) {
  //         console.error("API returned error 400:", response.message);
  //         ErrorToast(response.message);
  //       }
  //     } catch (err) {
  //       console.error("Error occurred during addClient API call:", err);
  //       err?.response?.data?.message
  //         ? WarningToast(err?.response?.data?.message)
  //         : ErrorToast("Something went wrong");
  //     }
  //   } else {
  //     console.warn("Required fields missing:", {
  //       firstName: formDataWithFirmId.firstName,
  //       add: formDataWithFirmId.add,
  //     });
  //     window.scrollTo(0, 0);
  //     ErrorToast("Fill required fields");
  //   }
  // };
  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   console.log("Form submission initiated with formData:", formData); // Log initial form data

  //   const newErrors = {};

  //   // Validation logic with debugging
  //   if (!formData.firstName) {
  //     newErrors.firstName = "First Name is required.";
  //     console.log("First Name Error:", newErrors.firstName);
  //   }
  //   if (!formData.lastName) {
  //     newErrors.lastName = "Last Name is required.";
  //     console.log("Last Name Error:", newErrors.lastName);
  //   }
  //   if (!formData.clientFirmName) {
  //     newErrors.clientFirmName = "Firm Name is required.";
  //     console.log("Firm Name Error:", newErrors.clientFirmName);
  //   }
  //   if (!formData.website) {
  //     newErrors.website = "Website is required.";
  //     console.log("Website Error:", newErrors.website);
  //   }
  //   if (!formData.email) {
  //     newErrors.email = "Email is required.";
  //     console.log("Email Error:", newErrors.email);
  //   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  //     newErrors.email = "Invalid email format.";
  //     console.log("Email Format Error:", newErrors.email);
  //   }
  //   if (!formData.phone) {
  //     newErrors.phone = "Phone is required.";
  //     console.log("Phone Error:", newErrors.phone);
  //   } else if (!/^\d{10}$/.test(formData.phone)) {
  //     newErrors.phone = "Phone number must be 10 digits.";
  //     console.log("Phone Format Error:", newErrors.phone);
  //   }
  //   if (!formData.tinNo) {
  //     newErrors.tinNo = "TIN No. is required.";
  //     console.log("TIN No. Error:", newErrors.tinNo);
  //   }
  //   if (!formData.cinNo) {
  //     newErrors.cinNo = "CIN No. is required.";
  //     console.log("CIN No. Error:", newErrors.cinNo);
  //   }
  //   if (!formData.taxId) {
  //     newErrors.taxId = "GST / Tax ID is required.";
  //     console.log("GST / Tax ID Error:", newErrors.taxId);
  //   }
  //   if (!formData.firmId) {
  //     newErrors.firmId = "Firm selection is required.";
  //     console.log("Firm Selection Error:", newErrors.firmId);
  //   }
  //   if (!formData.address.address1) {
  //     newErrors.address1 = "Address Line 1 is required.";
  //     console.log("Address 1 Error:", newErrors.address1);
  //   }
  //   if (!formData.address.address2) {
  //     newErrors.address2 = "Address Line 2 is required.";
  //     console.log("Address 2 Error:", newErrors.address2);
  //   }
  //   if (!formData.address.pinCode) {
  //     newErrors.pinCode = "Pincode / Zipcode is required.";
  //     console.log("Pin Code Error:", newErrors.pinCode);
  //   }

  //   // Log newErrors object
  //   console.log("Validation Errors Object:", newErrors);

  //   // Check for errors and prevent form submission if any exist
  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors);
  //     console.log(
  //       "Errors detected. Form submission aborted. Errors:",
  //       newErrors
  //     );
  //     return;
  //   }

  //   // No errors, proceed with form submission
  //   setErrors({});
  //   console.log("No errors found. Form submitted successfully.", formData);
  //   console.log("No errors found. Preparing to make API call with formData:", formData);

  // // API call logic
  // try {
  //   console.log("Calling addClient API with formData:", formData);

  //   const response = await addClient(formData); // Make API call

  //   console.log("Response from addClient API:", response);

  //   if (response.status === 201) {
  //     console.log("Client added successfully. Preparing activityForm...");

  //     const formattedDate = new Date().toLocaleDateString();
  //     const formattedTime = new Date().toLocaleTimeString();

  //     const activityForm = {
  //       module: "client",
  //       activity: "Client Added",
  //       activityDesc: `New client ${formData.clientFirmName} is added`,
  //       createdDate: formattedDate,
  //       createdTime: formattedTime,
  //     };

  //     console.log("Adding recent activity:", activityForm);
  //     await addRecentActivity(activityForm); // Assuming this is another API call

  //     console.log("Displaying success toast and redirecting...");
  //     SuccessToast("Client added");

  //     setTimeout(() => {
  //       history.push(`/${orgName}/dashboard/client/client-list`);
  //     }, 1000);
  //   } else if (response.status === 400) {
  //     console.error("API returned error 400:", response.message);
  //     ErrorToast(response.message);
  //   }
  // } catch (err) {
  //   console.error("Error occurred during addClient API call:", err);
  //   const errorMessage = err?.response?.data?.message || "Something went wrong";
  //   ErrorToast(errorMessage);
  // }
  // };
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const newErrors = {};

  //   // Validation logic
  //   if (!formData.firstName) newErrors.firstName = "First Name is required.";
  //   if (!formData.lastName) newErrors.lastName = "Last Name is required.";
  //   if (!formData.clientFirmName)
  //     newErrors.clientFirmName = "Firm Name is required.";
  //   if (!formData.website) newErrors.website = "Website is required.";
  //   if (!formData.email) {
  //     newErrors.email = "Email is required.";
  //   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
  //     newErrors.email = "Invalid email format.";
  //   }
  //   if (!formData.phone) {
  //     newErrors.phone = "Phone is required.";
  //   } else if (!/^\d{10}$/.test(formData.phone)) {
  //     newErrors.phone = "Phone number must be 10 digits.";
  //   }
  //   if (!formData.tinNo) newErrors.tinNo = "TIN No. is required.";
  //   if (!formData.cinNo) newErrors.cinNo = "CIN No. is required.";
  //   if (!formData.taxId) newErrors.taxId = "GST / Tax ID is required.";
  //   if (!formData.firmId) newErrors.firmId = "Firm selection is required.";
  //   if (!formData.address.address1)
  //     newErrors.address1 = "Address Line 1 is required.";
  //   if (!formData.address.address2)
  //     newErrors.address1 = "Address Line 2 is required.";
  //   if (!formData.address.pinCode)
  //     newErrors.pinCode = "Pincode / Zipcode is required.";
  //   // Country, State, and City validation
  //   if (!formData.address.country) newErrors.country = "Country is required.";
  //   if (!formData.address.state) newErrors.state = "State is required.";
  //   if (!formData.address.city) newErrors.city = "City is required.";

  //   // If validation fails, set errors and abort submission
  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors);
  //     console.warn("Validation errors detected:", newErrors);
  //     return;
  //   }

  //   // Proceed with form submission
  //   setErrors({});
  //   console.log(
  //     "No errors found. Preparing to make API call with formData:",
  //     formData
  //   );

  //   // API call logic
  //   try {
  //     console.log("Calling addClient API with formData:", formData);

  //     const response = await addClient(formData); // Make API call

  //     console.log("Response from addClient API:", response);

  //     if (response.status === 201) {
  //       console.log("Client added successfully. Preparing activityForm...");

  //       const formattedDate = new Date().toLocaleDateString();
  //       const formattedTime = new Date().toLocaleTimeString();

  //       const activityForm = {
  //         module: "client",
  //         activity: "Client Added",
  //         activityDesc: `New client ${formData.clientFirmName} is added`,
  //         createdDate: formattedDate,
  //         createdTime: formattedTime,
  //       };

  //       console.log("Adding recent activity:", activityForm);
  //       await addRecentActivity(activityForm); // Assuming this is another API call

  //       console.log("Displaying success toast and redirecting...");
  //       SuccessToast("Client added");

  //       setTimeout(() => {
  //         history.push(`/${orgName}/dashboard/client/client-list`);
  //       }, 1000);
  //     } else if (response.status === 400) {
  //       console.error("API returned error 400:", response.message);
  //       ErrorToast(response.message);
  //     }
  //   } catch (err) {
  //     console.error("Error occurred during addClient API call:", err);
  //     const errorMessage =
  //       err?.response?.data?.message || "Something went wrong";
  //     ErrorToast(errorMessage);
  //   }
  // };
  // Utility function to filter out null or undefined fields from an object
  const filterNullValues = (obj) => {
    return Object.fromEntries(
      Object.entries(obj).filter(
        ([_, value]) => value !== null && value !== undefined
      )
    );
  };
  // const handleSubmit = async (e) => {
  //   e.preventDefault();

  //   const newErrors = {};

  //   // Validation logic for basicDetails
  //   if (!basicDetails.firstName)
  //     newErrors.firstName = "First Name is required.";
  //   if (!basicDetails.lastName) newErrors.lastName = "Last Name is required.";
  //   if (!basicDetails.clientFirmName)
  //     newErrors.clientFirmName = "Firm Name is required.";
  //   if (!basicDetails.website) newErrors.website = "Website is required.";
  //   if (!basicDetails.email) {
  //     newErrors.email = "Email is required.";
  //   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(basicDetails.email)) {
  //     newErrors.email = "Invalid email format.";
  //   }
  //   if (!basicDetails.phone) {
  //     newErrors.phone = "Phone is required.";
  //   } else if (!/^\d{10}$/.test(String(basicDetails.phone))) {
  //     newErrors.phone = "Phone number must be 10 digits.";
  //   }
  //   if (!basicDetails.tinNo) newErrors.tinNo = "TIN No. is required.";
  //   if (!basicDetails.cinNo) newErrors.cinNo = "CIN No. is required.";
  //   if (!basicDetails.taxId) newErrors.taxId = "GST / Tax ID is required.";
  //   if (!basicDetails.firmId) newErrors.firmId = "Firm selection is required.";
  //   if (!basicDetails.address.address1)
  //     newErrors.address1 = "Address Line 1 is required.";
  //   if (!basicDetails.address.address2)
  //     newErrors.address2 = "Address Line 2 is required.";
  //   if (!basicDetails.address.pinCode)
  //     newErrors.pinCode = "Pincode / Zipcode is required.";
  //   if (!basicDetails.address.country)
  //     newErrors.country = "Country is required.";
  //   if (!basicDetails.address.state) newErrors.state = "State is required.";
  //   if (!basicDetails.address.city) newErrors.city = "City is required.";

  //   // If validation fails, set errors and abort submission
  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors);
  //     console.warn("Validation errors detected:", newErrors);
  //     return;
  //   }

  //   // Proceed with form submission
  //   setErrors({});
  //   console.log("No errors found. Preparing to make API call.");

  //   // Debug contactDetails state before payload preparation
  //   console.log("Contact Details State Before Submission:", contactDetails);

  //   // Prepare final payload
  //   const finalPayload = {
  //     ...basicDetails,
  //     address: basicDetails.address,
  //     contactPerson: contactDetails.contactPerson, // Ensure this is passed correctly
  //   };

  //   // Debug final payload before API call
  //   console.log("Final Payload to API:", finalPayload);

  //   // API call logic
  //   try {
  //     console.log("Calling addClient API with payload:", finalPayload);

  //     const response = await addClient(finalPayload); // Make API call

  //     console.log("Response from addClient API:", response);

  //     if (response.status === 201) {
  //       console.log("Client added successfully. Preparing activityForm...");

  //       const formattedDate = new Date().toLocaleDateString();
  //       const formattedTime = new Date().toLocaleTimeString();

  //       const activityForm = {
  //         module: "client",
  //         activity: "Client Added",
  //         activityDesc: `New client ${basicDetails.clientFirmName} is added`,
  //         createdDate: formattedDate,
  //         createdTime: formattedTime,
  //       };

  //       console.log("Adding recent activity:", activityForm);
  //       await addRecentActivity(activityForm); // Assuming this is another API call

  //       console.log("Displaying success toast and redirecting...");
  //       SuccessToast("Client added");

  //       setTimeout(() => {
  //         history.push(`/${orgName}/dashboard/client/client-list`);
  //       }, 1000);
  //     } else if (response.status === 400) {
  //       console.error("API returned error 400:", response.message);
  //       ErrorToast(response.message);
  //     }
  //   } catch (err) {
  //     console.error("Error occurred during addClient API call:", err);
  //     const errorMessage =
  //       err?.response?.data?.message || "Something went wrong";
  //     ErrorToast(errorMessage);
  //   }
  // };
  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {};

    // Validation logic remains the same
    if (!basicDetails.firstName)
      newErrors.firstName = "First Name is required.";
    if (!basicDetails.lastName) newErrors.lastName = "Last Name is required.";
    if (!basicDetails.clientFirmName)
      newErrors.clientFirmName = "Firm Name is required.";
    if (!basicDetails.website) newErrors.website = "Website is required.";
    if (!basicDetails.email) {
      newErrors.email = "Email is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(basicDetails.email)) {
      newErrors.email = "Invalid email format.";
    }
    if (!basicDetails.phone) {
      newErrors.phone = "Phone is required.";
    } else if (/[^0-9]/.test(basicDetails.phone)) {
      newErrors.phone = "Phone number must not contain special characters.";
    }
    {
      /*removed digit length*/
    }

    if (!basicDetails.firmId) newErrors.firmId = "Firm selection is required.";
    if (!basicDetails.address.address1)
      newErrors.address1 = "Address Line 1 is required.";
    if (!basicDetails.address.address2)
      newErrors.address2 = "Address Line 2 is required.";
    if (!basicDetails.address.pinCode)
      newErrors.pinCode = "Pincode / Zipcode is required.";
    if (!basicDetails.address.country)
      newErrors.country = "Country is required.";
    if (!basicDetails.address.state) newErrors.state = "State is required.";
    if (!basicDetails.address.city) newErrors.city = "City is required.";

    // If validation fails, set errors and abort submission
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      console.warn("Validation errors detected:", newErrors);
      return;
    }

    // Reset errors
    setErrors({});
    console.log("Validation passed. Proceeding with API call.");

    // Filter null or undefined values from contactDetails.contactPerson
    const filteredContactPerson = filterNullValues(
      contactDetails.contactPerson
    );

    // Prepare the final payload
    const finalPayload = {
      ...basicDetails,
      address: basicDetails.address,
      contactPerson: filteredContactPerson, // Use filtered contactPerson object
    };

    console.log("Final Payload to API:", finalPayload);

    // API call logic
    try {
      const response = await addClient(finalPayload);

      if (response.status === 201) {
        console.log("Client successfully added.");

        const formattedDate = new Date().toLocaleDateString();
        const formattedTime = new Date().toLocaleTimeString();

        const activityForm = {
          module: "client",
          activity: "Client Added",
          activityDesc: `New client ${basicDetails.clientFirmName} is added`,
          createdDate: formattedDate,
          createdTime: formattedTime,
        };

        // console.log("Adding recent activity:", activityForm);
        // await addRecentActivity(activityForm);

        SuccessToast("Client added successfully!");

        setTimeout(() => {
        history.push(`/${encodeURIComponent(orgName)}/dashboard/client/client-list`);

        }, 1000);
      } else if (response.status === 400) {
        console.error("Error 400 received:", response.message);
        ErrorToast(response.message);
      }
    } catch (err) {
  console.error("Error during API call:", err);

  let errorMessage = "Something went wrong";

  if (err?.response?.data?.message) {
    if (typeof err.response.data.message === "string") {
      errorMessage = err.response.data.message; // Use the message if it's a string
    } else if (typeof err.response.data.message === "object") {
      errorMessage = JSON.stringify(err.response.data.message); // Convert object to string
    } else if (Array.isArray(err.response.data.message)) {
      errorMessage = err.response.data.message.join(", "); // Join array elements into a single string
    }
  }

  ErrorToast(errorMessage); //changed error handling to handle both obects and array
}

  };
  const handleUpdate = async (e) => {
    e.preventDefault();
    await fetch(`${API}/client/update/${id}`, {
      method: "PATCH",
      mode: "cors",
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
      },
      // body: JSON.stringify(formData),
    })
      .then((res) => res.json())
      .then((response) => {
        if (response) {
          SuccessToast("Client Update");
          setTimeout(() => {
            history.push(`/${orgName}/dashboard/client/client-list`);
          }, 1000);
        } else {
          ErrorToast("Something went wrong");
        }
      })
      .catch((err) => ErrorToast(err.message));
  };

  useEffect(() => {
    const handleResize = setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  });

  // const handleSearch = (value, cb) => {
  //   let tempOptions = [...states, { state_name: "" }];
  //   tempOptions = tempOptions.filter((item) =>
  //     item["state_name"]?.toLowerCase().includes(value.toLowerCase())
  //   );

  //   cb(tempOptions);
  // };

  return (
    <div className="form-wrapper"
    // onClick={() =>
    //   isOpen && setIsOpen(false) || isOpenClientCity && setIsOpenClientCity(false) || isOpenCountry && setIsOpenCountry(false) ||
    //   isOpenPersonCity && setIsOpenPersonCity(false) || isOpenPersonState && setIsOpenPersonState(false) || isOpenCountry && setIsOpenCountry(false)
    // }
    >
      <Toaster />
      <SubHeader title="Add Client" />
      <Form className="p-4 form-css">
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
                      {singleClient.email ? "Update Client" : "New Client"}
                    </h4>
                  </div>
                </Card.Header>
                <Card.Body>
                  <div className="new-user-info">
                    <Form
                      noValidate
                      validated={validated}
                      // onSubmit={handleSubmit}
                      // method="POST"
                    >
                      <div className="row text-dark">
                        {/* <Col sm={6}>
                          <Form.Group className="form-group">
                            <Form.Label htmlFor="firstName">
                              First Name *
                            </Form.Label>
                            <Form.Control
                              type="text"
                              id="firstName"
                              name="firstName"
                              placeholder="First Name"
                              value={basicDetails.firstName || ""}
                              onChange={handleBasicDetailsChange}
                              className={`w-100 p-2 text-dark border ${
                                errors.firstName
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              required
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.firstName && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.firstName}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        <Form.Group className="form-group">
                          <Form.Label htmlFor="lastName">Last Name</Form.Label>
                          <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            placeholder="Last Name"
                            value={basicDetails.lastName || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 text-dark border ${
                              errors.lastName
                                ? "border-danger"
                                : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
                          />
                          {errors.lastName && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.lastName}
                            </div>
                          )}
                        </Form.Group>

                        <Form.Group className="form-group">
                          <Form.Label htmlFor="clientFirmName">
                            Firm Name
                          </Form.Label>
                          <input
                            type="text"
                            id="firmName"
                            name="clientFirmName"
                            placeholder="Firm Name"
                            value={basicDetails.clientFirmName || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 text-dark border ${
                              errors.clientFirmName
                                ? "border-danger"
                                : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
                          />
                          {errors.clientFirmName && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.clientFirmName}
                            </div>
                          )}
                        </Form.Group>

                        <Col sm={6} className="mb-2">
                          <Form.Label htmlFor="website">Website</Form.Label>
                          <input
                            type="text"
                            id="website"
                            name="website"
                            placeholder="Website"
                            value={basicDetails.website || ""}
                            onChange={handleBasicDetailsChange}
                            className={`p-2 w-100 text-dark border ${
                              errors.website
                                ? "border-danger"
                                : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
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

                        <Col sm={6}>
                          <Form.Label htmlFor="email">Email</Form.Label>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Client Email"
                            value={basicDetails.email || ""}
                            onChange={handleBasicDetailsChange}
                            className={`p-2 w-100 text-dark border ${
                              errors.email ? "border-danger" : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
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

                        <Col sm={6}>
                          <Form.Label htmlFor="phone">Phone *</Form.Label>
                          <Form.Control
                            type="text"
                            id="phone"
                            name="phone"
                            placeholder="Phone"
                            value={basicDetails.phone}
                            onChange={handleBasicDetailsChange}
                            className={`p-2 w-100 text-dark border ${
                              errors.phone ? "border-danger" : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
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

                        <Form.Group className="col-md-6 form-group">
                          <Form.Label htmlFor="address">TIN No.</Form.Label>
                          <input
                            type="text"
                            id="tinNo"
                            name="tinNo"
                            placeholder="TIN No."
                            value={basicDetails.tinNo || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 border ${
                              errors.tinNo ? "border-danger" : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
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
                          <Form.Label htmlFor="address">CIN No.</Form.Label>
                          <input
                            type="text"
                            id="cinNo"
                            name="cinNo"
                            placeholder="CIN No."
                            value={basicDetails.cinNo || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 border ${
                              errors.cinNo ? "border-danger" : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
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

                        <Form.Group className="col-md-6 form-group">
                          <Form.Label htmlFor="address">
                            GST / Tax Id
                          </Form.Label>
                          <input
                            type="text"
                            id="taxId"
                            name="taxId"
                            placeholder="GST / Tax Id"
                            value={basicDetails.taxId || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 border ${
                              errors.taxId ? "border-danger" : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
                          />
                          {errors.taxId && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.taxId}
                            </div>
                          )}
                        </Form.Group>

                        <Form.Group className="col-md-6 form-group">
                          <Form.Label htmlFor="address">Our Firm</Form.Label>
                          <select
                            name="firmId"
                            value={basicDetails.firmId || ""}
                            onChange={handleBasicDetailsChange}
                            className={`p-2 w-100 text-dark border ${
                              errors.firmId ? "border-danger" : "border-primary"
                            }`}
                            style={{ background: "#fff", borderRadius: "5px" }}
                          >
                            <option value="">Select Firm</option>
                            {allFirms.map((data, index) => (
                              <option value={data._id} key={index}>
                                {data.FirmName}
                              </option>
                            ))}
                          </select>
                          {errors.firmId && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.firmId}
                            </div>
                          )}
                        </Form.Group>

                        <Form.Group className="col-md-6 form-group">
                          <Row className="g-3">
                            <Col sm={6} className="mt-2">
                              <Form.Label>Street Address</Form.Label>
                              <input
                                type="text"
                                name="address1"
                                value={basicDetails.address.address1 || ""}
                                onChange={handleBasicDetailsChange}
                                placeholder="Address Line 1"
                                className={`w-100 p-2 border ${
                                  errors.address1
                                    ? "border-danger"
                                    : "border-primary"
                                }`}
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
                            <Col sm={6} className="mt-2">
                              <Form.Label>Main Address</Form.Label>
                              <input
                                type="text"
                                name="address2"
                                value={basicDetails.address.address2 || ""}
                                onChange={handleBasicDetailsChange}
                                placeholder="Address Line 2"
                                className={`w-100 p-2 border ${
                                  errors.address2
                                    ? "border-danger"
                                    : "border-primary"
                                }`}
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
                            <Col sm={6} className="mt-3">
                              <Form.Label htmlFor="address">
                                Pincode / Zipcode
                              </Form.Label>
                              <input
                                type="number"
                                name="pinCode"
                                value={basicDetails.address.pinCode || ""}
                                onChange={handleBasicDetailsChange}
                                placeholder="Pincode / Zipcode"
                                className={`w-100 p-2 border ${
                                  errors.pinCode
                                    ? "border-danger"
                                    : "border-primary"
                                }`}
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
                          </Row>
                        </Form.Group>

                        <Form.Group className="col-md-6 form-group">
                          <Col sm={6}>
                            <CountryStateCityDropdown
                              handleChange={handleBasicDetailsChange}
                              value={{
                                country: basicDetails.address.country || "",
                                state: basicDetails.address.state || "",
                                city: basicDetails.address.city || "",
                              }}
                            />
                            {errors.country && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.country}
                              </div>
                            )}
                            {errors.state && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.state}
                              </div>
                            )}
                            {errors.city && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.city}
                              </div>
                            )}
                          </Col>
                        </Form.Group> */}
                        <Col sm={6}>
                          <Form.Group className="form-group">
                            <Form.Label htmlFor="firstName">
                              First Name 
                            </Form.Label>{" "}
                            <span className="text-danger ms-1">*</span>
                            <Form.Control
                              type="text"
                              id="firstName"
                              name="firstName"
                              placeholder="First Name"
                              value={basicDetails.firstName || ""}
                              onChange={handleBasicDetailsChange}
                              className={`w-100 p-2 text-dark border ${
                                errors.firstName
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              required
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.firstName && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.firstName}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                        <Col sm={6}>
                          <Form.Group className="form-group">
                            <Form.Label htmlFor="lastName">
                              Last Name
                            </Form.Label>{" "}
                            <span className="text-danger ms-1">*</span>
                            <input
                              type="text"
                              id="lastName"
                              name="lastName"
                              placeholder="Last Name"
                              value={basicDetails.lastName || ""}
                              onChange={handleBasicDetailsChange}
                              className={`w-100 p-2 text-dark border ${
                                errors.lastName
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.lastName && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.lastName}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                        <Col sm={6}>
                          <Form.Group className="form-group">
                            <Form.Label htmlFor="clientFirmName">
                              Firm Name
                            </Form.Label>{" "}
                            <span className="text-danger ms-1">*</span>
                            <input
                              type="text"
                              id="firmName"
                              name="clientFirmName"
                              placeholder="Firm Name"
                              value={basicDetails.clientFirmName || ""}
                              onChange={handleBasicDetailsChange}
                              className={`w-100 p-2 text-dark border ${
                                errors.clientFirmName
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            />
                            {errors.clientFirmName && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.clientFirmName}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                        <Col sm={6} className="mb-2">
                          <Form.Label htmlFor="website">Website</Form.Label>{" "}
                          <span className="text-danger ms-1">*</span>
                          <input
                            type="text"
                            id="website"
                            name="website"
                            placeholder="Website"
                            value={basicDetails.website || ""}
                            onChange={handleBasicDetailsChange}
                            className={`p-2 w-100 text-dark border ${
                              errors.website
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

                        <Col sm={6}>
                          <Form.Label htmlFor="email">Email</Form.Label>{" "}
                          <span className="text-danger ms-1">*</span>
                          <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Client Email"
                            value={basicDetails.email || ""}
                            onChange={handleBasicDetailsChange}
                            className={`p-2 w-100 text-dark border ${
                              errors.email ? "border-danger" : "border-primary"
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

                        <Col sm={6}>
                          <Form.Label htmlFor="phone">Phone </Form.Label>{" "}
                          <span className="text-danger ms-1">*</span>
                          <Form.Control
                            type="text"
                            id="phone"
                            name="phone"
                            placeholder="Phone"
                            value={basicDetails.phone || ""}
                            onChange={handleBasicDetailsChange}
                            className={`p-2 w-100 text-dark border ${
                              errors.phone ? "border-danger" : "border-primary"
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
                        <Col sm={6}>
                          <Form.Label htmlFor="tinno">TIN No.</Form.Label>
                          <input
                            type="text"
                            id="tinNo"
                            name="tinNo"
                            placeholder="TIN No."
                            value={basicDetails.tinNo || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 border ${
                              errors.tinNo ? "border-danger" : "border-primary"
                            }`}
                            style={{
                              background: "#fff",
                              borderRadius: "5px",
                            }}
                          />
                        </Col>
                        <Col sm={6}>
                          <Form.Label htmlFor="address">CIN No.</Form.Label>
                          <input
                            type="text"
                            id="cinNo"
                            name="cinNo"
                            placeholder="CIN No."
                            value={basicDetails.cinNo || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 border ${
                              errors.tinNo ? "border-danger" : "border-primary"
                            }`}
                            style={{
                              background: "#fff",
                              borderRadius: "5px",
                            }}
                          />
                        </Col>
                        <Col sm={6} className="mt-2">
                       
                            <Form.Label htmlFor="address">Our Firm</Form.Label>   <span className="text-danger ms-1">*</span>
                            <select
                              name="firmId"
                              value={basicDetails.firmId || ""}
                              onChange={handleBasicDetailsChange}
                              className={`w-100 p-2 text-dark border ${
                                errors.firmId
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              style={{
                                background: "#fff",
                                borderRadius: "5px",
                              }}
                            >
                              <option value="">Select Firm</option>
                              {allFirms.map((data, index) => (
                                <option value={data._id} key={index}>
                                  {data.FirmName}
                                </option>
                              ))}
                            </select>
                            {errors.firmId && (
                              <div
                                className="text-danger mt-1"
                                style={{ fontSize: "0.85rem" }}
                              >
                                {errors.firmId}
                              </div>
                            )}
                       
                        </Col>
                        <Col sm={6} className="mt-2">
                          <Form.Label htmlFor="uin">UIN No.</Form.Label>
                          <input
                            type="text"
                            id="uinNo"
                            name="uinNo"
                            placeholder="UIN No."
                            value={basicDetails.uinNo || ""}
                            onChange={handleBasicDetailsChange}
                            className={`w-100 p-2 border ${
                              errors.tinNo ? "border-danger" : "border-primary"
                            }`}
                            style={{
                              background: "#fff",
                              borderRadius: "5px",
                            }}
                          />
                        </Col>
                        <Col sm={6} className="mt-2">
                          <Form.Label>Street Address</Form.Label>{" "}
                          <span className="text-danger ms-1">*</span>
                          <input
                            type="text"
                            name="address1"
                            value={basicDetails.address.address1 || ""}
                            onChange={handleBasicDetailsChange}
                            placeholder="Address Line 1"
                            className={`w-100 p-2 border ${
                              errors.address1
                                ? "border-danger"
                                : "border-primary"
                            }`}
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
                        <Col sm={6} className="mt-2">
                          <Form.Label>Main Address</Form.Label>{" "}
                          <span className="text-danger ms-1">*</span>
                          <input
                            type="text"
                            name="address2"
                            value={basicDetails.address.address2 || ""}
                            onChange={handleBasicDetailsChange}
                            placeholder="Address Line 2"
                            className={`w-100 p-2 border ${
                              errors.address2
                                ? "border-danger"
                                : "border-primary"
                            }`}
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
                              <Col sm={6} className="mt-3">
                              <Form.Label htmlFor="address">
                                Pincode / Zipcode
                              </Form.Label>
                              <input
                                type="number"
                                name="pinCode"
                                value={basicDetails.address.pinCode || ""}
                                onChange={handleBasicDetailsChange}
                                placeholder="Pincode / Zipcode"
                                className={`w-100 p-2 border ${
                                  errors.pinCode
                                    ? "border-danger"
                                    : "border-primary"
                                }`}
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
                            </Col> {/*added pincode field*/}
                        <Col sm={6} className="mt-4">
                          <CountryStateCityDropdown
                            handleChange={handleBasicDetailsChange}
                            value={{
                              country: basicDetails.address.country || "",
                              state: basicDetails.address.state || "",
                              city: basicDetails.address.city || "",
                            }}
                          />
                          {errors.country && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.country}
                            </div>
                          )}
                          {errors.state && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.state}
                            </div>
                          )}
                          {errors.city && (
                            <div
                              className="text-danger mt-1"
                              style={{ fontSize: "0.85rem" }}
                            >
                              {errors.city}
                            </div>
                          )}
                        </Col>

                        <div className="my-3">
                          <hr />
                          <h4 className="text-dark">Contact Person</h4>
                          <Form.Check.Input
                            type="radio"
                            name="contactPersonToggle"
                            className="border border-primary"
                            onChange={() => {
                              setContactPerson(true); // Update global state
                              setIsContactFormVisible(true); // Update local visibility state
                            }}
                            style={{ cursor: "pointer" }}
                            checked={isContactFormVisible}
                          />
                          <label
                            className="fs-5 text-primary ms-1"
                            style={{ cursor: "pointer", fontSize: "0.7rem" }}
                          >
                            Yes
                          </label>

                          <Form.Check.Input
                            type="radio"
                            name="contactPersonToggle"
                            className="border border-primary ms-5"
                            onChange={() => {
                              setContactPerson(false); // Update global state
                              setIsContactFormVisible(false); // Update local visibility state
                            }}
                            style={{ cursor: "pointer" }}
                            checked={!isContactFormVisible}
                          />
                          <label
                            className="fs-5 text-primary ms-1"
                            style={{ cursor: "pointer", fontSize: "0.7rem" }}
                          >
                            No
                          </label>

                          {isContactFormVisible && (
                            <Row>
                              {/* Name */}
                              <Col sm={6}>
                                <Form.Label>Name</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="name"
                                  value={
                                    contactDetails.contactPerson.name || ""
                                  }
                                  onChange={(e) => {
                                    console.log("Name Field Change Detected");
                                    handlePerson(e);
                                  }}
                                  placeholder="Name"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>

                              {/* Email */}
                              <Col sm={6}>
                                <Form.Label>Email</Form.Label>
                                <Form.Control
                                  type="email"
                                  name="email"
                                  value={
                                    contactDetails.contactPerson.email || ""
                                  }
                                  onChange={(e) => {
                                    console.log("Email Field Change Detected");
                                    handlePerson(e);
                                  }}
                                  placeholder="Email"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>

                              {/* Phone */}
                              <Col sm={6}>
                                <Form.Label>Phone</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="phone"
                                  value={
                                    contactDetails.contactPerson.phone || ""
                                  }
                                  onChange={(e) => {
                                    console.log("Phone Field Change Detected");
                                    handlePerson(e);
                                  }}
                                  placeholder="Phone"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>

                              {/* Mobile */}
                              <Col sm={6}>
                                <Form.Label>Mobile</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="mobile"
                                  value={
                                    contactDetails.contactPerson.mobile || ""
                                  }
                                  onChange={(e) => {
                                    console.log("Mobile Field Change Detected");
                                    handlePerson(e);
                                  }}
                                  placeholder="Mobile"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>

                              {/* Alternative Phone */}
                              <Col sm={6}>
                                <Form.Label>Alternative Phone</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="altPhone"
                                  value={
                                    contactDetails.contactPerson.altPhone || ""
                                  }
                                  onChange={(e) => {
                                    console.log(
                                      "Alternative Phone Field Change Detected"
                                    );
                                    handlePerson(e);
                                  }}
                                  placeholder="Alternative Phone"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>

                              {/* Alternative Mobile */}
                              <Col sm={6}>
                                <Form.Label>Alternative Mobile</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="altMobile"
                                  value={
                                    contactDetails.contactPerson.altMobile || ""
                                  }
                                  onChange={(e) => {
                                    console.log(
                                      "Alternative Mobile Field Change Detected"
                                    );
                                    handlePerson(e);
                                  }}
                                  placeholder="Alternative Mobile"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>

                              {/* Address Line 1 */}
                              <Col sm={6}>
                                <Form.Label>Address Line 1</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="address1"
                                  value={
                                    contactDetails.contactPerson.address1 || ""
                                  }
                                  onChange={(e) => {
                                    console.log(
                                      "Address Line 1 Field Change Detected"
                                    );
                                    handlePerson(e);
                                  }}
                                  placeholder="Address Line 1"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>

                              {/* Address Line 2 */}
                              <Col sm={6}>
                                <Form.Label>Address Line 2</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="address2"
                                  value={
                                    contactDetails.contactPerson.address2 || ""
                                  }
                                  onChange={(e) => {
                                    console.log(
                                      "Address Line 2 Field Change Detected"
                                    );
                                    handlePerson(e);
                                  }}
                                  placeholder="Address Line 2"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                              </Col>
                              <Col sm={6} className="mt-2">
                                <Form.Label>Pincode / Zipcode</Form.Label>
                                <Form.Control
                                  type="text"
                                  name="pinCode"
                                  value={
                                    contactDetails.contactPerson?.pinCode || ""
                                  }
                                  onChange={handlePerson}
                                  placeholder="Pincode / Zipcode"
                                  className="w-100 p-2 border border-primary"
                                  style={{ borderRadius: "5px" }}
                                />
                                {errors.contactPerson?.pinCode && (
                                  <div
                                    className="text-danger mt-1"
                                    style={{ fontSize: "0.85rem" }}
                                  >
                                    {errors.contactPerson.pinCode}
                                  </div>
                                )}
                              </Col>

                              <Row>
                                <Col sm={12}>
                                  <Form.Label>
                                    Country, State, and City
                                  </Form.Label>
                                  <CountryStateCityDropdown
                                    handleChange={(e) => {
                                      console.log(
                                        "Country/State/City Field Change Detected:",
                                        e
                                      );
                                      handlePerson(e);
                                    }}
                                    value={{
                                      country:
                                        contactDetails.contactPerson.country ||
                                        "",
                                      state:
                                        contactDetails.contactPerson.state ||
                                        "",
                                      city:
                                        contactDetails.contactPerson.city || "",
                                    }}
                                  />
                                  {contactDetails.errors && (
                                    <>
                                      {contactDetails.errors.country && (
                                        <div
                                          className="text-danger mt-1"
                                          style={{ fontSize: "0.85rem" }}
                                        >
                                          {contactDetails.errors.country}
                                        </div>
                                      )}
                                      {contactDetails.errors.state && (
                                        <div
                                          className="text-danger mt-1"
                                          style={{ fontSize: "0.85rem" }}
                                        >
                                          {contactDetails.errors.state}
                                        </div>
                                      )}
                                      {contactDetails.errors.city && (
                                        <div
                                          className="text-danger mt-1"
                                          style={{ fontSize: "0.85rem" }}
                                        >
                                          {contactDetails.errors.city}
                                        </div>
                                      )}
                                    </>
                                  )}
                                </Col>
                              </Row>
                            </Row>
                          )}
                        </div>
                      </div>
                      <div className="w-100 d-flex justify-content-start align-items-center mt-3">
                        <button
                          type="submit"
                          className="bg-primary rounded-5 cursor-pointer py-2 px-4 text-white"
                          onClick={handleSubmit}
                        >
                          Add Client
                        </button>
                      </div>
                    </Form>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </div>
      </Form>
    </div>
  );
};

export default AddClient;
// import React from 'react'

// const AddClient = () => {
//   return (
//     <div>

//     </div>
//   )
// }

// export default AddClient;
