import React, { useState, useEffect, useRef } from "react";
import { useHistory } from "react-router-dom";
import { Row, Col, Form } from "react-bootstrap";
import Card from "../../../../components/Card";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import { createLead } from "../Hook/leadHooks";
import TimezoneSelect from "react-timezone-select";
import { getCity, getCountries, getState } from "../Hook/CustomHooks";
import { fetchUsersApi, getOrgDept, getOrgDetails } from "../Hook/orgHooks";
import { getUsersByDept } from "../Hook/userHooks";
import { ErrorToast, SuccessToast, WarningToast } from "../../components/toast";
import { getAllFirms } from "../Hook/firmHooks";
import { getAllUsers } from "../Hook/userHooks";
import { getAllOrg } from "../Hook/orgHooks";
import { useParams } from "react-router-dom";
import CountryStateCityDropdown from "../firm/components/CountryDropdown";
import useFullPageLoader from "../Hook/useFullPageLoader";
const AddLead = () => {
  const [loader, showLoader, hideLoader] = useFullPageLoader();
  const initData = {
    status: "New",
    title: "",
    clientFName: "",
    clientLName: "",
    clientEmail: "",
    clientPhone: "",
    clientAddress: "",
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    stage: "New",
    estimatedWorth: 0, // Default as a number
    createdDate: new Date().toISOString(),
    closureDate: "",
    nextAction: "", // Default empty string for next action
    pipeline: {
      department: "",
      userType: "",
    },
    orgDetails: {
      orgName: "",
      orgEmail: "",
      orgPhone: "",
    },
    description: "",
  };
  const [form, setForm] = useState(initData);
  const [validated, setValidated] = useState(false);
  const [selectedTimezone, setSelectedTimezone] = useState(
    Intl.DateTimeFormat().resolvedOptions().timeZone
  );

  const [allFirms, setAllFirms] = useState([]);

  // const [countries, setCountries] = useState([]);
  // const [states, setStates] = useState([]);
  // const [cities, setCities] = useState([]);

  // const [Orgcountries, setOrgCountries] = useState([]);
  // const [orgStates, setOrgStates] = useState([]);
  // const [orgCities, setOrgCities] = useState([]);

  const [clientCountry, setClientCountry] = useState("");
  const [isOpenCountry, setIsOpenCountry] = useState(false);
  const [clientState, setClientState] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [clientCity, setClientCity] = useState("");
  const [isOpenClientCity, setIsOpenClientCity] = useState(false);
  // const [orgDept, setOrgDept] = useState([]);
  const [allUsers, setAllUsers] = useState("");

  const initialClientAddress = Object.freeze({
    lineOne: "",
    lineTwo: "",
    country: "",
    state: "",
    city: "",
    code: "",
  });
  const [clientAddress, setClientAddress] = useState(initialClientAddress);

  // const initialPipeline = Object.freeze({
  //   department: '',
  //   userType: '',
  //   assignTo: '',
  // })

  const [department, setDepartment] = useState("");
  const [userType, setUserType] = useState("");

  // const [orgCountry, setOrgCountry] = useState('');
  // const [isOpenOrgCountry, setIsOpenOrgCountry] = useState(false);
  // const [orgState, setOrgState] = useState('');
  // const [isOpenOrgState, setIsOpenOrgState] = useState(false);
  // const [orgCity, setOrgCity] = useState('');
  // const [isOpenOrgCity, setIsOpenOrgCity] = useState(false);
  // const initialOrgAddress = Object.freeze({
  //   orgLineOne: '',
  //   orgLineTwo: '',
  //   orgCountry: "",
  //   orgState: "",
  //   orgDistrict: "",
  // });

  const initialOrgDetails = Object.freeze({
    orgName: "",
    orgEmail: "",
    orgPhone: "",
  });

  // const [orgAddress, setOrgAddress] = useState(initialOrgAddress);
  const [orgDetails, setOrgDetails] = useState(initialOrgDetails);
  const [singleData, setSingleData] = useState("");
  const [details, setDetails] = useState([]);
  const [allAssignees, setAllAssignees] = useState([]);
  const [assignedTo, setAssignedTo] = useState("");
  const [isOpenAssigneeList, setIsOpenAssigneeList] = useState(false);
  const [filteredAssigneeOptions, setFilteredAssigneeOptions] = useState([]);
  const dropdownRef = useRef(null); // Ref for dropdown containe
  const [leadStage, setLeadStage] = useState("New");
  const [allStages, setAllStages] = useState([]);
  const [allPipelines, setAllPipelines] = useState([]);
  const [formStep, setFormStep] = useState(1);

  const orgId = localStorage.getItem("orgID");
  const orgName = localStorage.getItem("orgName");
  const { firmId } = useParams(); // Extract firmId from URL parameters
  const history = useHistory();
  const [errors, setErrors] = useState({});

  const stagesEnum = [
    "New",
    "Contacted",
    "Qualified",
    "Demo",
    "ProposalSent",
    "Negotiation",
    "Won",
    "Lost",
    "Converted",
  ];

  const departmenRef = useRef(null);
  const userTypeRef = useRef(null);
  const todayDate = new Date().toISOString().split("T")[0]; // Get today's date in 'YYYY-MM-DD' format //date for calendar

  let pipelineObj = {
    department: "",
    userType: "",
  };

  const getFirms = async () => {
    getAllFirms((firms) => {
      console.log("Firms fetched:", firms);

      if (firms?.length > 0) {
        const updatedFirms = firms.map((firm, index) => ({
          ...firm,
          key: firm._id || `firm-${index}`,
        }));
        console.log("Updated firms:", updatedFirms);

        setDetails(updatedFirms); // Update the details with fetched firms

        // Set data for the first firm by default
        console.log("Default firm ID on page load:", updatedFirms[0]._id);
      } else {
        console.log("No firms available.");
        setDetails([]); // Fallback to an empty array
      }
    });
  };
  // const getUsers = async () => {
  //   // setLoading(true);

  //   try {
  //     const response = await fetchUsersApi();
  //     console.log("Fetched users:", response);

  //     const users = response?.data?.users || []; // Assuming response has a 'users' key
  //     console.log("Users from response:", users);

  //     if (Array.isArray(users) && users.length > 0) {
  //       setAllUsers(users);

  //       const firstUser = users[0];
  //       setSingleData(firstUser);

  //       localStorage.setItem("allUsers", JSON.stringify(users));
  //       console.log("Users saved to localStorage:", users);
  //     } else {
  //       console.warn("No users found in response.");
  //       setAllUsers([]);
  //     }
  //   } catch (error) {
  //     console.error("Error fetching users:", error);
  //   } finally {
  //     // setLoading(false);
  //   }
  // };
  const getUsers = async () => {
    try {
      // Fetch data
      const response = await fetchUsersApi();
      console.log("Fetched users:", response);

      // Extract users from the correct path
      const users = response?.users || [];
      console.log("Users from response:", users);

      // Validate users (ensure essential fields exist)
      const validUsers = users.filter(
        (user) => user?.email && user?.name && user?.role
      );

      if (validUsers.length > 0) {
        setAllUsers(validUsers); // Save to state
        setSingleData(validUsers[0]); // Use first user as singleData
        localStorage.setItem("organizationUsers", JSON.stringify(validUsers)); // Save to localStorage
        console.log("Valid users saved to localStorage:", validUsers);
      } else {
        console.warn("No valid users found in response.");
        setAllUsers([]); // Clear state if no valid users
      }
    } catch (error) {
      console.error("Error fetching users:", error.message || error);
    }
  };

  //changed mapping in get users to set them in assignee
  useEffect(() => {
    getFirms();
  }, []);
  useEffect(() => {
    getUsers();
  }, []);

  useEffect(() => {
    getOrgDetails().then((response) => {
      if (response.status === 200) {
        setAllStages(response.data.data.orgLeadStages);
        setAllPipelines(response.data.data.orgDept);
      }
    });
  }, []);

  useEffect(() => {
    getOrgDept().then((response) => {
      if (response.status === 200) {
        // setOrgDept(response.data.data);
      } else {
        console.log("unable to fetch data");
      }
    });
  }, []);

  useEffect(() => {
    getUsersByDept(department).then((response) => {
      if (response.status === 200) {
        setAllAssignees(response.data.data);
      }
    });
  }, [department]);

  // useEffect(() => {
  //   getCountries().then((res) => {
  //     setCountries(res);
  //   });
  // }, []);

  // useEffect(() => {
  //   if (clientAddress.country) {
  //     getState(clientAddress.country).then((res) => {
  //       setStates(res);
  //     });
  //   }
  // }, [clientAddress.country]);

  // useEffect(() => {
  //   if (clientAddress.state) {
  //     getCity(clientAddress.state).then((res) => {
  //       setCities(res);
  //     });
  //   }
  // }, [clientAddress.state]);

  // useEffect(() => {
  //   getCountries().then((res) => {
  //     setOrgCountries(res);
  //   });
  // }, []);

  // useEffect(() => {
  //   if (orgAddress.orgCountry) {
  //     getState(orgAddress.orgCountry).then((res) => {
  //       setOrgStates(res);
  //     });
  //   }
  // }, [orgAddress.orgCountry]);

  // useEffect(() => {
  //   if (orgAddress.orgState) {
  //     getCity(orgAddress.orgState).then((res) => {
  //       setOrgCities(res);
  //     });
  //   }
  // }, [orgAddress.orgState]);

  const handleInputChangeCountry = (e) => {
    //   setClientCountry(e.target.value);
    //   setIsOpenCountry(true);
    //   setClientAddress({
    //     ...clientAddress,
    //     country: e.target.value
    //   })
  };

  // const handleOptionClickCountry = (i) => {
  //   setClientCountry(i)
  //   setClientAddress({
  //     ...clientAddress,
  //     country: i
  //   })
  //   setIsOpenCountry(false);
  // };

  const handleInputChange = (e) => {
    //   setClientState(e.target.value);
    //   setIsOpen(true);
    //   setClientAddress({
    //     ...clientAddress,
    //     state: e.target.value
    //   })
  };

  // const handleOptionClick1 = (i) => {
  //   setClientState(i)
  //   setClientAddress({
  //     ...clientAddress,
  //     state: i
  //   })
  //   setIsOpen(false);
  // };

  const handleInputChangeCity = (e) => {
    //   setClientCity(e.target.value);
    //   setIsOpenClientCity(true);
    //   setClientAddress({
    //     ...clientAddress,
    //     city: e.target.value
    //   })
  };

  // const handleOptionClickCity = (i) => {
  //   setClientCity(i)
  //   setClientAddress({
  //     ...clientAddress,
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

  // const handleInputChangeOrgCountry = (e) => {
  //   setOrgCountry(e.target.value);

  //   setIsOpenOrgCountry(true);
  //   setOrgAddress({
  //     ...orgAddress,
  //     orgCountry: e.target.value
  //   })
  // };

  // const handleOptionClickOrgCountry = (i) => {
  //   setOrgCountry(i)
  //   setOrgAddress({
  //     ...orgAddress,
  //     orgCountry: i
  //   })
  //   setIsOpenOrgCountry(false);
  // };

  // const handleInputChangeOrgState = (e) => {
  //   setOrgState(e.target.value);

  //   setIsOpenOrgState(true);
  //   setOrgAddress({
  //     ...orgAddress,
  //     orgState: e.target.value
  //   })
  // };

  // const handleOptionClickOrgState = (i) => {
  //   setOrgState(i)
  //   setOrgAddress({
  //     ...orgAddress,
  //     orgState: i
  //   })
  //   setIsOpenOrgState(false);
  // };

  // const handleInputChangeOrgCity = (e) => {
  //   setOrgCity(e.target.value);

  //   setIsOpenOrgCity(true);
  //   setOrgAddress({
  //     ...orgAddress,
  //     orgCity: e.target.value
  //   })
  // };

  // const handleOptionClickOrgCity = (i) => {
  //   setOrgCity(i)
  //   setOrgAddress({
  //     ...orgAddress,
  //     orgDistrict: i
  //   })
  //   setIsOpenOrgCity(false);
  // };

  // const filteredOrgCountryOptions = Orgcountries.filter((option) =>
  //   (option.country_name).toLowerCase().includes(orgCountry.toLowerCase())
  // );

  // const filteredStateOptions = orgStates.filter((option) =>
  //   (option.state_name).toLowerCase().includes(orgState.toLowerCase())
  // );

  // const filteredOrgCityOptions = orgCities.filter((option) =>
  //   (option.city_name).toLowerCase().includes(orgCity.toLowerCase())
  // );
  const handleInputChangeAssignee = (e) => {
    const value = e.target.value;
    setAssignedTo(value);

    // Filter users based on input
    const filteredUsers = allUsers.filter((user) =>
      `${user.user.firstName} ${user.user.lastName}`
        .toLowerCase()
        .includes(value.toLowerCase())
    );
    setFilteredAssigneeOptions(filteredUsers);
  };
  const handleOptionClickAssignee = (name) => {
    setAssignedTo(name);
    setIsOpenAssigneeList(false);
  };
  useEffect(() => {
    setFilteredAssigneeOptions(allUsers); // Initially, show all users
  }, [allUsers]);

  // const filteredAssigneeOptions = allAssignees.filter((option) =>
  //   option.name.toLowerCase().includes(assignedTo.toLowerCase())
  // );
  const formatDate = (isoDate) => {
    if (!isoDate) return ""; // Handle empty case
    const date = new Date(isoDate);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
  };
  //format date function added for sending date correctly
  const handleClientAddress = (e) => {
    // if (e.target.name === 'code') {
    //   if ((e.target.value > clientAddress.clientCountry) === 'United States' ? 7 : 6) {
    //     e.target.value = e.target.value.slice(0, clientAddress.clientCountry === 'United States' ? 7 : 6)
    //     setClientAddress({
    //       ...clientAddress,
    //       code: e.target.value
    //     })
    //   }
    // }
    // setClientAddress({
    //   ...clientAddress,
    //   [e.target.name]: e.target.value
    // })
  };

  // const handleChangeOrgAddress = (e) => {
  //   if (e.target.name === 'orgCountry') {
  //     setOrgAddress({
  //       ...orgAddress,
  //       orgCountry: orgCountry
  //     })
  //   } else if (e.target.name === 'orgState') {
  //     setOrgAddress({
  //       ...orgAddress,
  //       orgState: orgState
  //     })
  //   } else if (e.target.name === 'orgCity') {
  //     setOrgAddress({
  //       ...orgAddress,
  //       orgCity: orgCity
  //     })
  //   }
  //   setOrgAddress({
  //     ...orgAddress,
  //     [e.target.name]: e.target.value,
  //   })
  // };

  // const handleChangeOrgDetails = (e) => {
  //   setOrgDetails({
  //     ...orgDetails,
  //     [e.target.name]: e.target.value,
  //     orgAddress: orgAddress
  //   })
  // }

  const handleChangePipeline = () => {
    pipelineObj.department = departmenRef.current.value;
    pipelineObj.userType = userTypeRef.current.value;

    setForm({
      ...form,
      pipeline: pipelineObj,
    });
  };

  // const handleChange = (e) => {
  //   e.preventDefault();
  //   if (e.target.name === "pinCode") {
  //     if (e.target.value > form.orgCountry === "United States" ? 7 : 6) {
  //       e.target.value = e.target.value.slice(
  //         0,
  //         form.orgCountry === "United States" ? 7 : 6
  //       );
  //       setForm({
  //         ...form,
  //         pinCode: e.target.value,
  //       });
  //     }
  //   }

  //   setForm({
  //     ...form,
  //     [e.target.name]: e.target.value,
  //     status: "New",
  //     // pipeline: {
  //     //   department: department,
  //     //   assignTo: assignedTo,
  //     //   userType: userType,
  //     // },
  //     // clientAddress: clientAddress,
  //     orgDetails: orgDetails,
  //     stage: leadStage,
  //     timezone: selectedTimezone.label,
  //     orgId: orgId,
  //     delete: false,
  //   });
  // };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   !form.title ||
  //   form.title === "" ||
  //   !form.createdDate ||
  //   form.createdDate === ""
  //     ? setFormStep(1)
  //     : (!form.clientFName || !form.orgName) &&
  //       !form.clientEmail &&
  //       setFormStep(2);

  //   setValidated(true);
  //   if (
  //     form.title &&
  //     form.createdDate &&
  //     form.clientEmail &&
  //     (form.clientFName || form.orgName)
  //   ) {
  //     createLead(form)
  //       .then((response) => {
  //         if (response.status === 200) {
  //           SuccessToast("Lead Created Successfully");
  //           history.push(`/${orgName}/dashboard/lead/lead-list`);
  //         } else if (response.status === 400) {
  //           ErrorToast("Unable to create lead");
  //         }
  //       })
  //       .catch((err) =>
  //         err?.response?.data?.message
  //           ? WarningToast(err?.response?.data?.message)
  //           : ErrorToast("Something went wrong")
  //       );
  //   } else {
  //     window.scrollTo(0, 0);
  //     ErrorToast("Fill all the required fields");
  //   }
  // };
  //handle submit commented out for now and dummy handle submit added
  // const handleChange = (e) => {
  //   e.preventDefault();

  //   const { name, value } = e.target;

  //   // Handle pinCode validation
  //   if (name === "pinCode") {
  //     const maxLength = form.orgCountry === "United States" ? 7 : 6;
  //     if (value.length > maxLength) {
  //       e.target.value = value.slice(0, maxLength); // Trim to max length
  //     }
  //   }

  //   // Update the form state
  //   setForm((prevForm) => ({
  //     ...prevForm,
  //     client: {
  //       ...prevForm.client, // Preserve other fields in the client object
  //       [name]: name === "pinCode" ? e.target.value : value, // Update specific field
  //     },
  //     status: "New",
  //     orgDetails: orgDetails,
  //     stage: leadStage,
  //     timezone: selectedTimezone.label,
  //     orgId: orgId,
  //     delete: false,
  //   }));
  // };
  //   const handleChange = (e) => {
  //   e.preventDefault();

  //   const { name, value } = e.target;

  //   setForm((prevForm) => {
  //     // Handle specific fields that should be updated at the root level
  //     if (name === "closureDate" || name === "createdDate") {
  //       return {
  //         ...prevForm,
  //         [name]: value, // Update directly at the root level
  //       };
  //     }

  //     // Handle pinCode validation
  //     if (name === "pinCode") {
  //       const maxLength = prevForm.orgCountry === "United States" ? 7 : 6;
  //       const trimmedValue = value.slice(0, maxLength); // Trim to max length
  //       return {
  //         ...prevForm,
  //         client: {
  //           ...prevForm.client,
  //           [name]: trimmedValue, // Update pinCode in client object
  //         },
  //       };
  //     }

  //     // Default case: Update other fields inside the client object
  //     return {
  //       ...prevForm,
  //       client: {
  //         ...prevForm.client,
  //         [name]: value, // Update specific field in client
  //       },
  //       status: "New",
  //       orgDetails: orgDetails,
  //       stage: leadStage,
  //       timezone: selectedTimezone.label,
  //       orgId: orgId,
  //       delete: false,
  //     };
  //   });
  // };
  // const handleChange = (e) => {
  //   e.preventDefault();

  //   const { name, value } = e.target;

  //   setForm((prevForm) => {
  //     // Handle specific fields that should be updated at the root level
  //     if (["closureDate", "createdDate", "description", "title"].includes(name)) {
  //       return {
  //         ...prevForm,
  //         [name]: value, // Update directly at the root level
  //       };
  //     }

  //     // Handle pinCode validation
  //     if (name === "pinCode") {
  //       const maxLength = prevForm.orgCountry === "United States" ? 7 : 6;
  //       const trimmedValue = value.slice(0, maxLength); // Trim to max length
  //       return {
  //         ...prevForm,
  //         client: {
  //           ...prevForm.client,
  //           [name]: trimmedValue, // Update pinCode in client object
  //         },
  //       };
  //     }

  //     // Default case: Update other fields inside the client object
  //     return {
  //       ...prevForm,
  //       client: {
  //         ...prevForm.client,
  //         [name]: value, // Update specific field in client
  //       },
  //       status: "New",
  //       orgDetails: orgDetails,
  //       stage: leadStage,
  //       timezone: selectedTimezone.label,
  //       orgId: orgId,
  //       delete: false,
  //     };
  //   });
  // };

  // const handleChange = (e) => {
  //   e.preventDefault();

  //   const { name, value } = e.target;

  //   setForm((prevForm) => ({
  //     ...prevForm,
  //     [name]: value,
  //   }));
  // };
  const handleChange = (e) => {
    e.preventDefault();

    const { name, value } = e.target;

    setForm((prevForm) => ({
      ...prevForm,
      [name]: value,
    }));
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const payload = {
  //     title: form.title || "Untitled", // Default title
  //     description: form.description || "",
  //     client: {
  //       firstName: form.clientFName || "",
  //       lastName: form.clientLName || "",
  //       email: form.clientEmail || "",
  //       phone: form.clientPhone || "",
  //       address: {
  //         line1: form.addressLine1 || "",
  //         city: form.city || "",
  //         state: form.state || "",
  //         country: form.country || "",
  //         postalCode: form.postalCode || "",
  //       },
  //     },
  //     estimatedWorth: form.estimatedWorth ? Number(form.estimatedWorth) : 0,
  //     currency: form.currency || "INR",
  //     stage: form.stage || "New",
  //     status: form.status || "New",
  //     pipeline: form.pipeline || { department: "", userType: "" },
  //     tags: form.tags || [],
  //     timezone:
  //       form.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
  //     closureDate: form.closureDate || null,
  //     interactions: [
  //       {
  //         type: form.interactionType || "call",
  //         description: form.interactionDescription || "No description provided",
  //       },
  //     ],
  //     notes: form.notes || "",
  //     priority: form.priority || "Medium",
  //     followUpDate: form.followUpDate || null,
  //     nextAction: form.nextAction || "Follow Up Later",
  //     customNextAction: form.customNextAction || "",
  //     firmId: firmId || "",
  //     orgId: orgId || "",
  //   };

  //   // Debug payload before sending
  //   console.log("Payload to API:", payload);

  //   createLead(firmId, payload)
  //     .then((response) => {
  //       console.log(response.code, "responsestatus");
  //       if (response.code === 201) {
  //         SuccessToast("Lead Created Successfully");
  //         history.push(`/${orgName}/dashboard/lead/lead-list`);
  //       } else {
  //         ErrorToast("Unable to create lead");
  //       }
  //     })
  //     .catch((err) => {
  //       const errorMessage =
  //         err?.response?.data?.message || "Something went wrong";
  //       ErrorToast(errorMessage);
  //     });
  // };
  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   const payload = {
  //     title: form.title || "Untitled", // Default title
  //     description: form.description || "",
  //     client: {
  //       firstName: form.clientFName || "",
  //       lastName: form.clientLName || "",
  //       email: form.clientEmail || "",
  //       phone: form.clientPhone || "",
  //       address: {
  //         line1: form.addressLine1 || "",
  //         line2:form.addressLine2||"",
  //         city: form.city || "",
  //         state: form.state || "",
  //         country: form.country || "",
  //         postalCode: form.postalCode || "",
  //       },
  //     },
  //     estimatedWorth: form.estimatedWorth ? Number(form.estimatedWorth) : 0,
  //     currency: form.currency || "INR",
  //     stage: form.stage || "New",
  //     status: form.status || "New",
  //     pipeline: form.pipeline || { department: "", userType: "" },
  //     tags: form.tags || [],
  //     timezone:
  //       form.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
  //     closureDate: form.closureDate || null,
  //     interactions: [
  //       {
  //         type: form.interactionType || "call",
  //         description: form.interactionDescription || "No description provided",
  //       },
  //     ],
  //     notes: form.notes || "",
  //     priority: form.priority || "Medium",
  //     followUpDate: form.followUpDate || null,
  //     nextAction: form.nextAction || "Follow Up Later",
  //     customNextAction: form.customNextAction || "",
  //     firmId: firmId || "",
  //     orgId: orgId || "",
  //   };

  //   // Debug payload before sending
  //   console.log("Payload to API:", payload);

  //   createLead(firmId, payload)
  //     .then((response) => {
  //       console.log(response.code, "responsestatus");
  //       if (response.code === 201) {
  //         SuccessToast("Lead Created Successfully");
  //         history.push(`/${orgName}/dashboard/lead/lead-list`);
  //       } else {
  //         ErrorToast("Unable to create lead");
  //       }
  //     })
  //     .catch((err) => {
  //       const errorMessage =
  //         err?.response?.data?.message || "Something went wrong";
  //       ErrorToast(errorMessage);
  //     });
  // };
  // const handleSubmit = (e) => {
  //   e.preventDefault();

  //   const payload = {
  //     title: form.title || "Untitled", // Default title
  //     description: form.description || "",
  //     client: {
  //       firstName: form.clientFName || "",
  //       lastName: form.clientLName || "",
  //       email: form.clientEmail || "",
  //       phone: form.clientPhone || "",
  //       address: {
  //         line1: clientAddress.lineOne || "",
  //         line2: clientAddress.lineTwo || "",
  //         postalCode: clientAddress.code || "",
  //         city: form.city || "",
  //         state: form.state || "",
  //         country: form.country || "",
  //       },
  //     },
  //     estimatedWorth: form.estimatedWorth ? Number(form.estimatedWorth) : 0,
  //     currency: form.currency || "INR",
  //     stage: form.stage || "New",
  //     status: form.status || "New",
  //     pipeline: form.pipeline || { department: "", userType: "" },
  //     tags: form.tags || [],
  //     timezone:
  //       form.timezone || Intl.DateTimeFormat().resolvedOptions().timeZone,
  //     closureDate: form.closureDate || null,
  //     interactions: [
  //       {
  //         type: form.interactionType || "call",
  //         description: form.interactionDescription || "No description provided",
  //       },
  //     ],
  //     notes: form.notes || "",
  //     priority: form.priority || "Medium",
  //     followUpDate: form.followUpDate || null,
  //     nextAction: form.nextAction || "Follow Up Later",
  //     customNextAction: form.customNextAction || "",
  //     firmId: firmId || "",
  //     orgId: orgId || "",
  //   };

  //   // Debug payload before sending
  //   console.log("Payload to API:", payload);

  //   // createLead(firmId, payload)
  //   //   .then((response) => {
  //   //     if (response.code === 201) {
  //   //       SuccessToast("Lead Created Successfully");
  //   //       history.push(`/${orgName}/dashboard/lead/lead-list`);
  //   //     } else {
  //   //        // Handle non-201 responses
  //   //   const errorMessage = error.response.data.message || "Unable to create lead";
  //   //   ErrorToast(errorMessage);
  //   //     }
  //   //   })
  //   //   .catch((err) => {
  //   //     const errorMessage =
  //   //       err?.response?.data?.message || "Something went wrong";
  //   //     ErrorToast(errorMessage);
  //   //   });
  //   createLead(firmId, payload)
  //     .then((response) => {
  //       if (response.success !== false && response.code === 201) {
  //         SuccessToast("Lead Created Successfully");
  //         history.push(`/${orgName}/dashboard/lead/lead-list`);
  //       } else {
  //         // Show the error message directly from the API response
  //         const errorMessage = response.error || "Unable to create lead";
  //         ErrorToast(errorMessage);
  //       }
  //     })
  //     .catch((err) => {
  //       // Fallback in case of unexpected error handling issues
  //       const errorMessage =
  //         err?.response?.data?.message || err.message || "Something went wrong";
  //       ErrorToast(errorMessage);
  //     });
  // };
  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    // Validate Step 1 - Lead Info
    if (!form.title?.trim()) newErrors.title = "Title is required.";
    if (!form.firmId) newErrors.firmId = "Firm is required.";
    if (!form.interactions || !form.interactions[0]?.type)
      newErrors.interactions = "Interaction type is required.";
    if (!form.stage) newErrors.stage = "Stage is required.";
    if (!form.createdDate) newErrors.createdDate = "Created Date is required.";
    if (!form.closureDate) newErrors.closureDate = "Closure Date is required.";

    // Validate Step 2 - Client Info
    if (!form.clientFName?.trim())
      newErrors.clientFName = "First name is required.";
    if (!form.clientLName?.trim())
      newErrors.clientLName = "Last name is required.";
    if (!form.clientEmail?.trim()) newErrors.clientEmail = "Email is required.";
    if (!form.clientPhone?.trim()) newErrors.clientPhone = "Phone is required.";
    if (!form.nextAction?.trim())
      newErrors.nextAction = "Next action is required.";

    // Validate Step 3 - Description
    if (!form.description?.trim())
      newErrors.description = "Description is required.";

    // If errors exist, update state and stop submission
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors); // assumes you’re using `const [errors, setErrors] = useState({})`
      return;
    }

    // If all validations pass, build payload
    const payload = {
      title: form.title,
      description: form.description,
      client: {
        firstName: form.clientFName,
        lastName: form.clientLName,
        email: form.clientEmail,
        phone: form.clientPhone,
        address: {
          line1: clientAddress.lineOne || "",
          line2: clientAddress.lineTwo || "",
          postalCode: clientAddress.code || "",
          city: form.city || "",
          state: form.state || "",
          country: form.country || "",
        },
      },
      estimatedWorth: form.estimatedWorth ? Number(form.estimatedWorth) : 0,
      currency: form.currency || "INR",
      stage: form.stage,
      status: form.status || "New",
      pipeline: form.pipeline || { department: "", userType: "" },
      tags: form.tags || [],
      timezone:
        selectedTimezone?.value ||
        Intl.DateTimeFormat().resolvedOptions().timeZone,
      closureDate: form.closureDate,
      interactions: [
        {
          type: form.interactionType,
          description: form.interactionDescription || "No description provided",
        },
      ],
      notes: form.notes || "",
      priority: form.priority || "Medium",
      followUpDate: form.followUpDate || "",
      nextAction: form.nextAction,
      customNextAction: form.customNextAction || "",
      firm: firmId || "",
      orgId: orgId || "",
    };

    // Submit the payload
    showLoader(); // Optional: trigger loading spinner

    createLead(firmId, payload)
      .then((response) => {
        if (response.success !== false && response.code === 201) {
          SuccessToast("Lead Created Successfully");
          history.push(`/${orgName}/dashboard/lead/lead-list`);
        } else {
          const errorMessage = response.error || "Unable to create lead";
          ErrorToast(errorMessage);
        }
      })
      .catch((err) => {
        const errorMessage =
          err?.response?.data?.message || err.message || "Something went wrong";
        ErrorToast(errorMessage);
      })
      .finally(() => {
        hideLoader(); // Optional: hide loading spinner
      });
  };

  console.log("form", form);
  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpenAssigneeList(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div
      className="form-wrapper"
      // <div onClick={() =>
      // (isOpen && setIsOpen(false)) || (isOpenClientCity && setIsOpenClientCity(false)) || (isOpenCountry && setIsOpenCountry(false)) ||
      // (isOpenOrgState && setIsOpenOrgState(false)) || (isOpenOrgCity && setIsOpenOrgCity(false)) || (isOpenOrgCountry && setIsOpenOrgCountry(false)) ||
      // (isOpenAssigneeList && setIsOpenAssigneeList(false))
      // }
    >
      <SubHeader title="Add Lead" />
      <div className="form-css">
        <Row style={{ marginTop: "-3%", width: "100vw", maxWidth: "90vw" }}>
          <Col className="text-dark mx-3 d-flex justify-content-center align-items-center w-100 ">
            <Form noValidate validated={validated}>
              <div
                className="w-100 bg-white rounded "
                style={{ minWidth: "75vw" }}
              >
                {formStep === 1 && (
                  <Card className="mb-0 mt-5">
                    <Card.Header>
                      <div className="header-title">
                        <h4 className="card-title text-primary fw-bold">
                          About Lead
                        </h4>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        {/* Title */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="title">
                              Title <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="title"
                              placeholder="Lead Title"
                              value={form.title}
                              className={`border ${
                                errors.title
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              onChange={handleChange}
                            />
                            {errors.title && (
                              <div className="text-danger mt-1">
                                {errors.title}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Firm */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="firmId">
                              Firm <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <select
                              name="firmId"
                              value={form.firmId}
                              onChange={handleChange}
                              className={`w-100 p-2 bg-white ${
                                errors.firmId
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              style={{ borderRadius: "5px" }}
                            >
                              <option value="">Select Firm</option>
                              {details.map((firm, index) => (
                                <option
                                  key={firm._id || `firm-${index}`}
                                  value={firm._id}
                                >
                                  {firm.FirmName || "Unnamed Firm"}
                                </option>
                              ))}
                            </select>
                            {errors.firmId && (
                              <div className="text-danger mt-1">
                                {errors.firmId}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Interaction Type */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label>
                              Interaction Type{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Select
                              name="interactions"
                              className={
                                errors.interactions
                                  ? "border-danger"
                                  : "border-primary"
                              }
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  interactions: [
                                    {
                                      type: e.target.value,
                                      description: form.description || "",
                                      date: new Date().toISOString(),
                                    },
                                  ],
                                }))
                              }
                              value={form.interactions?.[0]?.type || ""}
                            >
                              <option value="">Select Interaction Type</option>
                              <option value="call">Call</option>
                              <option value="email">Email</option>
                              <option value="meeting">Meeting</option>
                              <option value="note">Note</option>
                              <option value="other">Other</option>
                            </Form.Select>
                            {errors.interactions && (
                              <div className="text-danger mt-1">
                                {errors.interactions}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        {/* Assignee */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group style={{ position: "relative" }}>
                            <Form.Label htmlFor="assignTo">
                              Assign To{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <input
                              type="text"
                              className={`mt-1 p-2 w-100 ${
                                errors.assignTo
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              value={assignedTo}
                              name="assignTo"
                              placeholder="Select Assignee"
                              onChange={handleInputChangeAssignee}
                              onClick={() => setIsOpenAssigneeList(true)}
                              autoComplete="off"
                              style={{ borderRadius: "5px" }}
                            />
                            {errors.assignTo && (
                              <div className="text-danger mt-1">
                                {errors.assignTo}
                              </div>
                            )}
                            {isOpenAssigneeList && (
                              <div
                                ref={dropdownRef}
                                style={{
                                  maxHeight: "15rem",
                                  position: "absolute",
                                  top: "4.5rem",
                                  width: "100%",
                                  zIndex: "999",
                                  background: "white",
                                  overflowY: "scroll",
                                }}
                                className="border px-3 py-2 border-2 d-flex flex-column"
                              >
                                {allUsers.length > 0 ? (
                                  filteredAssigneeOptions.length > 0 ? (
                                    filteredAssigneeOptions.map((option, i) => {
                                      console.log(
                                        `🔍 Option ${i} name:`,
                                        option?.name
                                      );

                                      return (
                                        <div
                                          className="mt-2"
                                          style={{ cursor: "pointer" }}
                                          key={option._id}
                                          onClick={() =>
                                            handleOptionClickAssignee(
                                              `${option?.name} `
                                            )
                                          }
                                        >
                                          {option?.name ??
                                            "❌ Name not found"}
                                        </div>
                                      );
                                    })
                                  ) : (
                                    <div className="mt-2">No match found</div>
                                  )
                                ) : (
                                  <div className="mt-2">No users found</div>
                                )}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Estimated Worth */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="estimatedWorth">
                              Estimated Worth{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <input
                              type="number"
                              name="estimatedWorth"
                              value={form.estimatedWorth || ""}
                              onChange={(e) => {
                                const value = e.target.value;
                                setForm((prevState) => ({
                                  ...prevState,
                                  estimatedWorth:
                                    value === "" ? 0 : Number(value),
                                }));
                              }}
                              className={`w-100 p-2 ${
                                errors.estimatedWorth
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              placeholder="Estimated Worth"
                              style={{ borderRadius: "5px" }}
                            />
                            {errors.estimatedWorth && (
                              <div className="text-danger mt-1">
                                {errors.estimatedWorth}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Stage */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="stage">
                              Stage <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <select
                              name="stage"
                              value={form.stage}
                              onChange={handleChange}
                              className={`w-100 p-2 bg-white ${
                                errors.stage
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              style={{ borderRadius: "5px" }}
                            >
                              {stagesEnum.map((stage, index) => (
                                <option key={index} value={stage}>
                                  {stage}
                                </option>
                              ))}
                            </select>
                            {errors.stage && (
                              <div className="text-danger mt-1">
                                {errors.stage}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                      </Row>

                      <Row>
                        {/* Created Date */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="createdDate">
                              Created Date{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Control
                              type="date"
                              name="createdDate"
                              value={formatDate(form.createdDate)}
                              min={todayDate}
                              className={
                                errors.createdDate
                                  ? "border-danger"
                                  : "border-primary"
                              }
                              onChange={handleChange}
                            />
                            {errors.createdDate && (
                              <div className="text-danger mt-1">
                                {errors.createdDate}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Closure Date */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="closureDate">
                              Closure Date{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Control
                              type="date"
                              name="closureDate"
                              value={
                                form.closureDate
                                  ? formatDate(form.closureDate)
                                  : ""
                              }
                              min={todayDate}
                              className={
                                errors.closureDate
                                  ? "border-danger"
                                  : "border-primary"
                              }
                              onChange={handleChange}
                            />
                            {errors.closureDate && (
                              <div className="text-danger mt-1">
                                {errors.closureDate}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                )}
                {formStep === 2 && (
                  <Card className="mb-0 mt-5 ">
                    <Card.Header>
                      <div className="header-title">
                        <h4 className="card-title text-primary fw-bold">
                          Client
                        </h4>
                      </div>
                    </Card.Header>

                    <Card.Body>
                      {/* Row 1 */}
                      <Row className="g-3">
                        {/* Client First Name */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label htmlFor="clientFName">
                              Client First Name{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="clientFName"
                              value={form.clientFName}
                              onChange={handleChange}
                              placeholder="Client first name"
                              className={`border ${
                                errors.clientFName
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                            />
                            {errors.clientFName && (
                              <div className="text-danger mt-1">
                                {errors.clientFName}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Client Last Name */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label htmlFor="clientLName">
                              Client Last Name{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="clientLName"
                              value={form.clientLName}
                              onChange={handleChange}
                              placeholder="Client last name"
                              className={`border ${
                                errors.clientLName
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                            />
                            {errors.clientLName && (
                              <div className="text-danger mt-1">
                                {errors.clientLName}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Client Email */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label htmlFor="clientEmail">
                              Client Email{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Control
                              type="email"
                              name="clientEmail"
                              value={form.clientEmail}
                              onChange={handleChange}
                              placeholder="Client Email"
                              className={`border ${
                                errors.clientEmail
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                            />
                            {errors.clientEmail && (
                              <div className="text-danger mt-1">
                                {errors.clientEmail}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                      </Row>

                      {/* Row 2 */}
                      <Row className="g-3 mt-1">
                        {/* Client Phone */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label htmlFor="clientPhone">
                              Client Phone{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="clientPhone"
                              value={form.clientPhone}
                              onChange={handleChange}
                              placeholder="Client Phone"
                              className={`border ${
                                errors.clientPhone
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                            />
                            {errors.clientPhone && (
                              <div className="text-danger mt-1">
                                {errors.clientPhone}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        {/* Time Zone (optional) */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label htmlFor="timezone">
                              Time Zone
                            </Form.Label>
                            <TimezoneSelect
                              value={selectedTimezone}
                              onChange={setSelectedTimezone}
                              className="border border-primary rounded w-100"
                            />
                          </Form.Group>
                        </Col>

                        {/* Next Action */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label htmlFor="nextAction">
                              Next Action{" "}
                              <span className="text-danger ms-1">*</span>
                            </Form.Label>
                            <Form.Select
                              className={`w-100 ${
                                errors.nextAction
                                  ? "border-danger"
                                  : "border-primary"
                              }`}
                              value={form.nextAction}
                              name="nextAction"
                              onChange={(e) =>
                                setForm((prev) => ({
                                  ...prev,
                                  nextAction: e.target.value,
                                }))
                              }
                            >
                              <option value="">Select Next Action</option>
                              <option value="Call Lead">Call Lead</option>
                              <option value="Send Email">Send Email</option>
                              <option value="Schedule Meeting">
                                Schedule Meeting
                              </option>
                              <option value="Demo">Demo</option>
                              <option value="Send Proposal">
                                Send Proposal
                              </option>
                              <option value="Negotiate">Negotiate</option>
                              <option value="Close Deal">Close Deal</option>
                              <option value="Follow Up Later">
                                Follow Up Later
                              </option>
                              <option value="Collect Documents">
                                Collect Documents
                              </option>
                              <option value="Other">Other</option>
                            </Form.Select>
                            {errors.nextAction && (
                              <div className="text-danger mt-1">
                                {errors.nextAction}
                              </div>
                            )}
                          </Form.Group>
                        </Col>
                      </Row>

                      {/* Row 3 */}
                      <Row className="g-3 mt-1">
                        {/* Address Line 1 */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label>Address Line 1</Form.Label>
                            <Form.Control
                              type="text"
                              name="lineOne"
                              value={clientAddress.lineOne || ""}
                              onChange={(e) =>
                                setClientAddress((prev) => ({
                                  ...prev,
                                  lineOne: e.target.value,
                                }))
                              }
                              placeholder="Address Line 1"
                              className="border border-primary"
                            />
                          </Form.Group>
                        </Col>

                        {/* Address Line 2 */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label>Address Line 2</Form.Label>
                            <Form.Control
                              type="text"
                              name="lineTwo"
                              value={clientAddress.lineTwo || ""}
                              onChange={(e) =>
                                setClientAddress((prev) => ({
                                  ...prev,
                                  lineTwo: e.target.value,
                                }))
                              }
                              placeholder="Address Line 2"
                              className="border border-primary"
                            />
                          </Form.Group>
                        </Col>

                        {/* Pincode */}
                        <Col sm={12} md={4}>
                          <Form.Group>
                            <Form.Label htmlFor="pincode">
                              Pincode / Zipcode
                            </Form.Label>
                            <Form.Control
                              type="number"
                              name="code"
                              value={clientAddress.code || ""}
                              onChange={(e) =>
                                setClientAddress((prev) => ({
                                  ...prev,
                                  code: e.target.value,
                                }))
                              }
                              placeholder="Pincode / Zipcode"
                              className="border border-primary"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      {/* Row 4 - Country/State/City */}
                      <Row className="g-3 mt-1">
                        <CountryStateCityDropdown
                          handleChange={handleChange}
                          errors={errors}
                          clientAddress={clientAddress}
                        />
                      </Row>
                    </Card.Body>
                  </Card>
                )}

                {formStep === 3 && (
                  <Card className="mt-5">
                    <Card.Header>
                      <div className="header-title">
                        <h4 className="card-title text-primary fw-bold">
                          Description
                        </h4>
                      </div>
                    </Card.Header>

                    <Card.Body>
                      <Row className="mt-3">
                        <Form.Group>
                          <Form.Label>
                            Description{" "}
                            <span className="text-danger ms-1">*</span>
                          </Form.Label>
                          <textarea
                            rows={5}
                            name="description"
                            placeholder="Description"
                            className={`w-100 px-3 form-control ${
                              errors.description
                                ? "border-danger"
                                : "border-primary"
                            }`}
                            value={form.description}
                            onChange={handleChange}
                            style={{ borderRadius: "5px" }}
                          ></textarea>
                          {errors.description && (
                            <div className="text-danger mt-1">
                              {errors.description}
                            </div>
                          )}
                        </Form.Group>
                      </Row>
                    </Card.Body>
                  </Card>
                )}
                {/* <div className=" d-flex justify-content-center align-items-center bg-white rounded p-2">
                {formStep !== 1 ? (
                  <span
                    className="bg-primary text-white text-center fs-5 w-5 p-2 rounded"
                    onClick={() => setFormStep(formStep - 1)}
                    style={{ minWidth: "100px", cursor: "pointer" }}
                  >
                    Previous
                  </span>
                ) : null}
                {formStep === 3 ? (
                  <span
                    className="bg-primary text-white text-center fs-5 w-5 p-2 rounded"
                    onClick={handleSubmit}
                    style={{ minWidth: "100px", cursor: "pointer" }}
                  >
                    Add Lead
                  </span>
                ) : (
                  <span
                    className="bg-primary text-white text-center fs-5 w-5 p-2 rounded"
                    onClick={() => setFormStep(formStep + 1)}
                    onMouseOver={handleChange}
                    style={{ minWidth: "100px", cursor: "pointer" }}
                  >
                    Next
                  </span>
                )}
              </div> */}

                {/* <div className="p-0" style={{ marginLeft: "50%", borderLeft: "3px solid red", height: "3rem" }}></div> */}
              </div>
              {/* Sticky Footer Buttons */}
              <div
                style={{
                  position: "sticky",
                  bottom: "2rem", // ⬅️ shifts buttons slightly *up* from the bottom
                  background: "white",
                  padding: "1rem",
                  zIndex: 10,
                }}
                className="d-flex justify-content-center"
              >
                {formStep !== 1 && (
                  <span
                    className="bg-primary text-white text-center fs-5 w-5  p-2 rounded"
                    onClick={() => setFormStep(formStep - 1)}
                    style={{ minWidth: "100px", cursor: "pointer" }}
                  >
                    Previous
                  </span>
                )}
                <div style={{ width: "1rem" }} />
                {formStep === 3 ? (
                  <span
                    className="bg-primary text-white text-center fs-5 w-5 p-2 rounded"
                    onClick={handleSubmit}
                    style={{ minWidth: "100px", cursor: "pointer" }}
                  >
                    Add Lead
                  </span>
                ) : (
                  <span
                    className="bg-primary text-white text-center fs-5 w-5 p-2 rounded"
                    onClick={() => setFormStep(formStep + 1)}
                    style={{ minWidth: "100px", cursor: "pointer" }}
                  >
                    Next
                  </span>
                )}
              </div>
            </Form>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default AddLead;
// import React, { useEffect, useState } from "react";
// import { Form, Button, Alert } from "react-bootstrap";
// import { createLead } from "../Hook/leadHooks";

// const AddLeadForm = () => {
//   const [firmId, setFirmId] = useState(null);
//   const today = new Date().toISOString().split("T")[0]; // Today's date in yyyy-mm-dd format

//   const enumNextActionValues = [
//     "Call Lead",
//     "Send Email",
//     "Schedule Meeting",
//     "Demo",
//     "Send Proposal",
//     "Negotiate",
//     "Close Deal",
//     "Follow Up Later",
//     "Collect Documents",
//     "Other",
//   ];

//   const initialLeadData = {
//     title: "",
//     description: "",
//     client: {
//       firstName: "",
//       lastName: "",
//       email: "",
//       phone: "",
//       address: {
//         line1: "",
//         city: "",
//         state: "",
//         country: "",
//         postalCode: "",
//       },
//     },
//     estimatedWorth: "",
//     currency: "INR",
//     stage: "New",
//     status: "New",
//     pipeline: {
//       department: "Sales",
//       userType: "Inside Sales",
//     },
//     tags: [],
//     timezone: "Asia/Kolkata",
//     closureDate: "",
//     followUpDate: "",
//     interactions: [],
//     notes: "",
//     priority: "High",
//     nextAction: "",
//     customNextAction: "",
//   };

//   const [leadData, setLeadData] = useState(initialLeadData);
//   const [loading, setLoading] = useState(false);
//   const [success, setSuccess] = useState("");
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const storedFirmId = localStorage.getItem("firmId");
//     if (storedFirmId) {
//       setFirmId(storedFirmId);
//     } else {
//       setError("Firm ID not found. Please log in again.");
//     }
//   }, []);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setLeadData((prev) => ({
//       ...prev,
//       [name]: name === "estimatedWorth" ? Number(value) : value.trim(),
//     }));
//   };

//   const handleNestedChange = (section, name, value) => {
//     setLeadData((prev) => ({
//       ...prev,
//       [section]: {
//         ...prev[section],
//         [name]: value,
//       },
//     }));
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setError("");
//     setSuccess("");

//     if (
//       !leadData.title ||
//       !leadData.client.firstName ||
//       !leadData.client.email ||
//       !leadData.estimatedWorth ||
//       !leadData.closureDate ||
//       !leadData.followUpDate ||
//       !leadData.nextAction
//     ) {
//       setError("Please fill all required fields.");
//       return;
//     }

//     if (!firmId) {
//       setError("Firm ID is required to create a lead.");
//       return;
//     }

//     const sanitizedData = {
//       ...leadData,
//       title: leadData.title.trim(),
//       client: {
//         ...leadData.client,
//         firstName: leadData.client.firstName.trim(),
//         email: leadData.client.email.trim(),
//       },
//     };

//     setLoading(true);
//     try {
//       const res = await createLead(firmId, sanitizedData);
//       if (res && res.status==="201") {
//         setSuccess("Lead created successfully!");
//         setLeadData(initialLeadData);
//       } else {
//         throw new Error("Invalid response from API.");
//       }
//     } catch (err) {
//       setError("Failed to create lead. Please try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="add-lead-form">
//       {success && <Alert variant="success">{success}</Alert>}
//       {error && <Alert variant="danger">{error}</Alert>}
//       <Form onSubmit={handleSubmit}>
//         <Form.Group controlId="title" className="mb-3">
//           <Form.Label>Title</Form.Label>
//           <Form.Control
//             type="text"
//             name="title"
//             value={leadData.title}
//             onChange={handleChange}
//             required
//           />
//         </Form.Group>

//         <Form.Group controlId="description" className="mb-3">
//           <Form.Label>Description</Form.Label>
//           <Form.Control
//             as="textarea"
//             name="description"
//             value={leadData.description}
//             onChange={handleChange}
//             rows={3}
//           />
//         </Form.Group>

//         <Form.Group controlId="clientFirstName" className="mb-3">
//           <Form.Label>Client First Name</Form.Label>
//           <Form.Control
//             type="text"
//             name="firstName"
//             value={leadData.client.firstName}
//             onChange={(e) =>
//               handleNestedChange("client", "firstName", e.target.value)
//             }
//             required
//           />
//         </Form.Group>

//         <Form.Group controlId="clientEmail" className="mb-3">
//           <Form.Label>Client Email</Form.Label>
//           <Form.Control
//             type="email"
//             name="email"
//             value={leadData.client.email}
//             onChange={(e) =>
//               handleNestedChange("client", "email", e.target.value)
//             }
//             required
//           />
//         </Form.Group>

//         <Form.Group controlId="estimatedWorth" className="mb-3">
//           <Form.Label>Estimated Worth (INR)</Form.Label>
//           <Form.Control
//             type="number"
//             name="estimatedWorth"
//             value={leadData.estimatedWorth}
//             onChange={handleChange}
//             required
//           />
//         </Form.Group>

//         <Form.Group controlId="nextAction" className="mb-3">
//           <Form.Label>Next Action</Form.Label>
//           <Form.Select
//             name="nextAction"
//             value={leadData.nextAction}
//             onChange={handleChange}
//             required
//           >
//             <option value="">Select an Action</option>
//             {enumNextActionValues.map((action, index) => (
//               <option key={index} value={action}>
//                 {action}
//               </option>
//             ))}
//           </Form.Select>
//         </Form.Group>

//         <Form.Group controlId="closureDate" className="mb-3">
//           <Form.Label>Closure Date</Form.Label>
//           <Form.Control
//             type="date"
//             name="closureDate"
//             value={leadData.closureDate}
//             min={today}
//             onChange={handleChange}
//             required
//           />
//         </Form.Group>

//         <Form.Group controlId="followUpDate" className="mb-3">
//           <Form.Label>Follow-Up Date</Form.Label>
//           <Form.Control
//             type="date"
//             name="followUpDate"
//             value={leadData.followUpDate}
//             min={today}
//             onChange={handleChange}
//             required
//           />
//         </Form.Group>

//         <Form.Group controlId="priority" className="mb-3">
//           <Form.Label>Priority</Form.Label>
//           <Form.Select
//             name="priority"
//             value={leadData.priority}
//             onChange={handleChange}
//           >
//             <option value="High">High</option>
//             <option value="Medium">Medium</option>
//             <option value="Low">Low</option>
//           </Form.Select>
//         </Form.Group>

//         <Button type="submit" variant="primary" disabled={loading}>
//           {loading ? "Saving..." : "Save Lead"}
//         </Button>
//       </Form>
//     </div>
//   );
// };

// export default AddLeadForm;
