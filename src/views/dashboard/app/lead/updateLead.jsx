import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Row, Col, Form, Button } from "react-bootstrap";
import Card from "../../../../components/Card";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import TimezoneSelect from "react-timezone-select";
import { getLeadById, updateLead } from "../Hook/leadHooks";
import { getCity, getCountries, getState } from "../Hook/CustomHooks";
import { getAllFirms } from "../Hook/firmHooks";
import { getOrgDept } from "../Hook/orgHooks";
import { getUsersByDept } from "../Hook/userHooks";
import { ErrorToast, SuccessToast, WarningToast } from "../../components/toast";
import { useHistory } from "react-router-dom";
import { getOrgDetails } from "../Hook/orgHooks";
import { useRef } from "react";

const UpdateLead = () => {
  const { id } = useParams();

  const STAGE_ENUM = {
    NEW: "New",
    WON: "Won",
    LOST: "Lost",
    HOLD: "Hold",
  };
  const [closureDate, setClosureDate] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [selectedTimezone, setSelectedTimezone] = useState("");

  const initData = {
    title: "",
    description: "",
    client: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      address: {
        line1: "",
        city: "",
        state: "",
        country: "",
        postalCode: "",
      },
    },
    estimatedWorth: null,
    currency: "",
    stage: null,
    status: "",
    pipeline: {
      department: "",
      userType: "",
    },
    tags: [],
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    closureDate: "",
    interactions: [
      {
        type: "",
        description: "",
      },
    ],
    notes: "",
    priority: "",
    followUpDate: "",
    nextAction: "",
    customNextAction: "",
    firmId: "",
  };
  const [form, setForm] = useState(initData);
  //   console.log("Initial data (initData):", initData);
  // console.log("Stage in initData:", initData.stage, typeof initData.stage);

  const [singleLead, setSingleLead] = useState({});
  const [allStages, setAllStages] = useState([]);
  const [allFirms, setAllFirms] = useState([]);
  const [orgDept, setOrgDept] = useState([]);
  const [countries, setCountries] = useState([]);
  const [states, setStates] = useState([]);
  const [cities, setCities] = useState([]);
  const [Orgcountries, setOrgCountries] = useState([]);
  const [orgStates, setOrgStates] = useState([]);
  const [orgCities, setOrgCities] = useState([]);
  const [estimatedWorth, setEstimatedWorth] = useState(0); // Initialize as a number

  // const initialClientAddress = Object.freeze({
  //   country: "",
  //   state: "",
  //   city: "",
  // });
  // const [clientAddress, setClientAddress] = useState(initialClientAddress);

  // const [clientLineOne, setClientLineOne] = useState('');
  // const [clientLineTwo, setClientLineTwo] = useState('');
  // const [clientPinCode, setClientPinCode] = useState('');
  // const [clientCountry, setClientCountry] = useState('');
  // const [isOpenCountry, setIsOpenCountry] = useState(false);
  // const [clientState, setClientState] = useState('');
  // const [isOpen, setIsOpen] = useState(false);
  // const [clientCity, setClientCity] = useState('');
  // const [isOpenClientCity, setIsOpenClientCity] = useState(false);

  // const initialOrgAddress = Object.freeze({
  //   orgCountry: "",
  //   orgState: "",
  //   orgCity: "",
  // })
  // Define valid stage values

  // console.log("Enum Values:", STAGE_ENUM);
  const [organizationName, setOrganizationName] = useState("");
  const [orgEmail, setOrgEmail] = useState("");
  const [orgPhone, setOrgPhone] = useState("");
  const [orgLineOne, setOrgLineOne] = useState("");
  const [orgLineTwo, setOrgLineTwo] = useState("");
  // const [orgPinCode, setOrgPinCode] = useState('');
  // const [orgCountry, setOrgCountry] = useState('');
  // const [isOpenOrgCountry, setIsOpenOrgCountry] = useState(false);
  // const [orgState, setOrgState] = useState('');
  // const [isOpenOrgState, setIsOpenOrgState] = useState(false);
  // const [orgCity, setOrgCity] = useState('');
  // const [isOpenOrgCity, setIsOpenOrgCity] = useState(false);
  const [stage, setStage] = useState(STAGE_ENUM.NEW); // Default to "New"

  const [assignedTo, setAssignedTo] = useState("");
  const [department, setDepartment] = useState("");
  const [userType, setUserType] = useState("");
  const [isOpenAssigneeList, setIsOpenAssigneeList] = useState(false);

  const [allAssignees, setAllAssignees] = useState([]);
  const [formStep, setFormStep] = useState(1);

  const [disabledBtn, setDisabledBtn] = useState(false);

  const orgName = localStorage.getItem("orgName");
  const history = useHistory();

  const departmenRef = useRef(null);
  const userTypeRef = useRef(null);

  let pipelineObj = {
    department: "",
    userType: "",
  };
  const sanitizeLeadData = (lead) => {
  const allowedKeys = [
    "title",
    "description",
    "client",
    "estimatedWorth",
    "currency",
    
    "status",
    "pipeline",
    "tags",
    "timezone",
    "closureDate",
   
    "notes",
    "priority",
    "followUpDate",
    "nextAction",
    "customNextAction",
    "firmId",
  ];

  // Filter and return only allowed keys
  return Object.keys(lead)
    .filter((key) => allowedKeys.includes(key))
    .reduce((sanitized, key) => {
      sanitized[key] = lead[key];
      return sanitized;
    }, {});
};


 useEffect(() => {
  console.log("id in get lead by id in update lead", id);

  getLeadById(id)
    .then((response) => {
      console.log(response, "response in get lead by id");
      if (response.status === 200) {
        const sanitizedLead = sanitizeLeadData(response.data.lead);
        setForm(sanitizedLead);

        console.log(
          typeof sanitizedLead.stage,
          "type of stage coming from backend"
        );
      }
    })
    .catch(
      (err) =>
        err?.response?.data?.message &&
        WarningToast(err?.response?.data?.message)
    );
}, []);


  useEffect(() => {
    getAllFirms(setAllFirms).then((response) => {
      
      // console.log(response, "response in get all firms");
      // console.log(allFirms, "response in get all firms");
      console.log(response.status, "status in update lead for get all firms");
      if (response.status === 200) {
        // console.log(response.data.data, "inside get all firms in update lead");
        setAllFirms(response.data.firms);
        
      } else setAllFirms([]);
    });
  }, []);

  useEffect(() => {
    getOrgDept().then((response) => {
      if (response.status === 200) {
        setOrgDept(response.data.data);
      }
    });
  }, []);

  // useEffect(() => {
  //   getOrgDetails().then((response) => {
  //     if (response.status === 200) {
  //       setAllStages(response.data.data.orgLeadStages);
  //       // setAllPipelines(response.data.data.orgDept);
  //     }
  //   });
  // }, []);

  useEffect(() => {
    getUsersByDept(department).then((response) => {
      if (response.status === 200) {
        setAllAssignees(response.data.data);
      }
    });
  }, [department]);

  useEffect(() => {
    getCountries().then((res) => {
      setCountries(res);
    });
  }, []);
  useEffect(() => {
    console.log("id in get lead by id in update lead", id);
    getLeadById(id)
      .then((response) => {
        console.log(response, "response in get lead by id");

        if (response.status === 200) {
          const lead = response.data.lead;

          // Validate and typecast the stage
          const validatedStage = Object.values(STAGE_ENUM).includes(lead.stage)
            ? lead.stage
            : null; // Assign null or a default value if invalid

          setSingleLead({
            ...lead,
            stage: validatedStage,
          });

          console.log(
            "Typecasted stage:",
            validatedStage,
            typeof validatedStage
          );
        }
      })
      .catch(
        (err) =>
          err?.response?.data?.message &&
          WarningToast(err?.response?.data?.message)
      );
  }, [id]);

  // useEffect(() => {
  //   if (form.clientCountry) {
  //     getState(form.clientCountry).then((res) => {
  //       setStates(res);
  //     });
  //   }
  // }, [form.clientCountry]);

  // useEffect(() => {
  //   if (form.clientState) {
  //     getCity(form.clientState).then((res) => {
  //       setCities(res);
  //     });
  //   }
  // }, [form.clientState]);

  // useEffect(() => {
  //   getCountries().then((res) => {
  //     setOrgCountries(res);
  //   });
  // }, []);

  // useEffect(() => {
  //   if (form.orgCountry) {
  //     getState(form.orgCountry).then((res) => {
  //       setOrgStates(res);
  //     });
  //   }
  // }, [form.orgCountry]);

  // useEffect(() => {
  //   if (form.orgState) {
  //     getCity(form.orgState).then((res) => {
  //       setOrgCities(res);
  //     });
  //   }
  // }, [form.orgState]);

  // const handleInputChangeCountry = (e) => {
  //   setClientCountry(e.target.value);

  //   setIsOpenCountry(true);
  //   setClientAddress({
  //     ...clientAddress,
  //     country: e.target.value
  //   })
  // };

  // const handleOptionClickCountry = (i) => {
  //   setClientCountry(i)
  //   setClientAddress({
  //     ...clientAddress,
  //     country: i
  //   })
  //   setIsOpenCountry(false);
  // };

  // const handleInputChange = (e) => {
  //   setClientState(e.target.value);

  //   setIsOpen(true);
  //   setClientAddress({
  //     ...clientAddress,
  //     state: e.target.value
  //   })
  // };

  // const handleOptionClick1 = (i) => {
  //   setClientState(i)
  //   setClientAddress({
  //     ...clientAddress,
  //     state: i
  //   })
  //   setIsOpen(false);
  // };

  // const handleInputChangeCity = (e) => {
  //   setClientCity(e.target.value);

  //   setIsOpenClientCity(true);
  //   setClientAddress({
  //     ...clientAddress,
  //     city: e.target.value
  //   })
  // };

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
  //   setForm({
  //     ...form,
  //     orgCountry: e.target.value
  //   })
  // };

  // const handleOptionClickOrgCountry = (i) => {
  //   setOrgCountry(i)
  //   setForm({
  //     ...form,
  //     orgCountry: i
  //   })
  //   setIsOpenOrgCountry(false);
  // };

  // const handleInputChangeOrgState = (e) => {
  //   setOrgState(e.target.value);

  //   setIsOpenOrgState(true);
  //   setForm({
  //     ...form,
  //     orgState: e.target.value
  //   })
  // };

  // const handleOptionClickOrgState = (i) => {
  //   setOrgState(i)
  //   setForm({
  //     ...form,
  //     orgState: i
  //   })
  //   setIsOpenOrgState(false);
  // };

  // const handleInputChangeOrgCity = (e) => {
  //   setOrgCity(e.target.value);

  //   setIsOpenOrgCity(true);
  //   setForm({
  //     ...form,
  //     orgDistrict: e.target.value
  //   })
  // };

  // const handleOptionClickOrgCity = (i) => {
  //   setOrgCity(i)
  //   setForm({
  //     ...form,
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
    setAssignedTo(e.target.value);
    setIsOpenAssigneeList(true);
  };

  const handleOptionClickAssignee = (i) => {
    setAssignedTo(`${i?.firstName} ${i?.lastName}`);
    setForm({
      ...form,
      assignTo: {
        userId: i._id,
        usserName: `${i?.firstName} ${i?.lastName}`,
      },
    });
    setIsOpenAssigneeList(false);
  };

  const filteredAssigneeOptions = allAssignees.filter((option) =>
    option.toLowerCase().includes(assignedTo.toLowerCase())
  );

  // const handleOrgPinCode = (e) => {
  //   if ((e.target.value > orgCountry) === 'United States' ? 7 : 6) {
  //     e.target.value = e.target.value.slice(0, orgCountry === 'United States' ? 7 : 6)
  //     setOrgPinCode(e.target.value);
  //   }
  // }
  const formatToMMDDYYYY = (dateString) => {
    const date = new Date(dateString);
    const month = (date.getMonth() + 1).toString().padStart(2, "0"); // Months are 0-based
    const day = date.getDate().toString().padStart(2, "0");
    const year = date.getFullYear();
    return `${month}/${day}/${year}`;
  };

  const handleChangePipeline = () => {
    // console.log("departmentref", departmenRef.current.value);
    // console.log("userref", userTypeRef.current.value);

    pipelineObj.department = departmenRef.current.value;
    pipelineObj.userType = userTypeRef.current.value;

    setForm({
      ...form,
      pipeline: pipelineObj,
    });
  };

  // console.log("form", form);

  const handleChange = (e) => {
     e.preventDefault();
  const { name, value } = e.target;
  if (!name || value === undefined) {
    console.warn("Undefined field or value:", { name, value });
    return;
  }console.log(`Field: ${name}, Value: ${value}, Type: ${typeof value}`);
    setForm((prevForm) => {
      // Handle specific fields
      if (name === "stage") {
  const stageKey = Object.keys(STAGE_ENUM).find(key => STAGE_ENUM[key] === value);
  
  if (stageKey) {
    console.log("Valid stage value:", value, "Enum Key:", stageKey);
    return {
      ...prevForm,
      stage: stageKey, // Store as the enum key
    };
  } else {
    console.error(`Invalid stage value: ${value}`);
    return prevForm; // Ignore invalid value
  }
}

      // Handle client fields
      if (["firstName", "lastName", "email", "phone"].includes(name)) {
        return {
          ...prevForm,
          client: {
            ...prevForm.client,
            [name]: value,
          },
        };
      }

      // Handle client address fields
      if (["line1", "city", "state", "country", "postalCode"].includes(name)) {
        return {
          ...prevForm,
          client: {
            ...prevForm.client,
            address: {
              ...prevForm.client.address,
              [name]: value,
            },
          },
        };
      }

      // Handle pipeline fields
      if (["department", "userType"].includes(name)) {
        return {
          ...prevForm,
          pipeline: {
            ...prevForm.pipeline,
            [name]: value,
          },
        };
      }

      // Handle estimatedWorth field
      if (name === "estimatedWorth") {
        return {
          ...prevForm,
          [name]: Number(value), // Parse value to a number
        };
      }

      // Default case: handle all other fields at the root level
      return {
        ...prevForm,
        [name]: value,
      };
    });
  };

  const handleUpdate = (e) => {
    e.preventDefault();
    setDisabledBtn(true);

    updateLead(form)
      .then((response) => {
        console.log(response.status,"status in update lead")
        
        // console.log("updateleadcalled");
        if (response.status === 200) {
          SuccessToast("Lead updated successfully");
          setDisabledBtn(false);
          setTimeout(() => {
            history.push(`/${orgName}/dashboard/lead/lead-details/${id}`);
          }, 2000);
        } else {
          ErrorToast("Unable to update lead");
          setDisabledBtn(false);
        }
      })
      .catch((err) => {
        // console.error("Full Error Object:", err); // Log the entire error object
        // console.error("Response Data:", err?.response?.data); // Log the response data
        // console.error("Error Message:", err?.response?.data?.message); // Log the error message
        err?.response?.data?.message
          ? WarningToast(err?.response?.data?.message)
          : ErrorToast("Something went wrong");
        setDisabledBtn(false);
      });
  };

  return (
    <div
      className="m-0 p-0"
      //  onClick={() => {
      //   (isOpenCountry && setIsOpenCountry(false)) || (isOpen && setIsOpen(false)) || (isOpenClientCity && setIsOpenClientCity(false)) ||
      //     (isOpenOrgCountry && setIsOpenOrgCountry(false)) || (isOpenOrgState && setIsOpenOrgState(false)) || (isOpenOrgCity && setIsOpenOrgCity(false))
      // }}
    >
      <SubHeader title="Update Lead" />
      <div>
        <Row className="text-dark" style={{ marginTop: "-3%" }}>
          <Col
            sm={4}
            className="w-25 rounded"
            style={{ height: "100%", marginLeft: "1rem" }}
          >
            <Col sm={12} className="px-2 rounded bg-white">
              <Row className="py-2">
                <h5
                  className="text-primary"
                  style={{ fontWeight: "550", textAlign: "left" }}
                >
                  About Lead
                </h5>
              </Row>
              <Row className="py-1">
                {/* <Col md={4} sm={12} style={{ fontWeight: "550" }}>Title:
                </Col>
                <Col>{singleLead.title}</Col> */}
              </Row>
              <Row className="py-1">
                {/* <Col md={4} sm={12} style={{ fontWeight: "550" }}>Closure Date:</Col>
                <Col>{singleLead.closureDate}</Col> */}
              </Row>
              {/* <Row className="py-1">
                <Col md={4} sm={12} style={{ fontWeight: "550" }}>
                  Created At:
                </Col>
                <Col>{formatToMMDDYYYY(singleLead.createdAt)}</Col>
              </Row> */}
              <Row className="py-1">
                <Col md={4} sm={12} style={{ fontWeight: "550" }}>
                  Stage:
                </Col>
                <Col>{singleLead.stage}</Col>
              </Row>
              <Row className="py-1">
                <Col md={4} sm={12} style={{ fontWeight: "550" }}>
                  Estimated Worth:
                </Col>
                <Col>{singleLead.estimatedWorth}</Col>
              </Row>
            </Col>
            <Col sm={12} className="mt-2 px-2 rounded bg-white">
              <Row className="py-2">
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  About Client
                </h5>
              </Row>
              <Row className="py-1">
                <Col md={4} sm={12}>
                  <div style={{ fontWeight: "550" }}>Name: </div>
                </Col>
                <Col>
                  {singleLead?.client?.firstName === undefined
                    ? ""
                    : singleLead?.client?.firstName +
                        singleLead?.client?.lastName ===
                      undefined
                    ? ""
                    : singleLead?.client?.lastName}
                </Col>
              </Row>
              <Row className="py-1">
                <Col md={4} sm={12}>
                  <div style={{ fontWeight: "550" }}>Email: </div>
                </Col>
                <Col>{singleLead?.client?.email}</Col>
              </Row>
              <Row className="py-1">
                <Col md={4} sm={12}>
                  <div style={{ fontWeight: "550" }}>Phone: </div>
                </Col>
                <Col>{singleLead.clientPhone}</Col>
              </Row>
            </Col>
            <Col sm={12} className="mt-2 px-2 rounded bg-white">
              <Row className="py-2">
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  About Organization
                </h5>
              </Row>
              <Row className="py-1">
                <Col md={4} sm={12}>
                  <div style={{ fontWeight: "550" }}>Name: </div>
                </Col>
                <Col>
                  {singleLead.orgDetails === undefined ||
                  singleLead.orgDetails.orgName === undefined
                    ? ""
                    : singleLead.orgDetails.orgName}
                </Col>
              </Row>
              <Row className="py-1">
                <Col md={4} sm={12}>
                  <div style={{ fontWeight: "550" }}>Email: </div>
                </Col>
                <Col>
                  {singleLead.orgDetails === undefined ||
                  singleLead.orgDetails.orgEmail === undefined
                    ? ""
                    : singleLead.orgDetails.orgEmail}
                </Col>
              </Row>
              <Row className="py-1">
                <Col md={4} sm={12}>
                  <div style={{ fontWeight: "550" }}>Phone: </div>
                </Col>
                <Col>
                  {singleLead.orgDetails === undefined ||
                  singleLead.orgDetails.orgPhone === undefined
                    ? ""
                    : singleLead.orgDetails.orgPhone}
                </Col>
              </Row>
            </Col>
          </Col>
          <Col className="text-dark me-3">
            <form onSubmit={handleUpdate}>
              <Col>
                {formStep === 1 ? (
                  <Card className="mb-0">
                    <Card.Header>
                      <div className="header-title">
                        <h4 className="card-title text-primary fw-bold">
                          About Lead
                        </h4>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Label htmlFor="title">Title</Form.Label>
                          <Form.Control
                            type="text"
                            className="border border-primary"
                            defaultValue={singleLead.title}
                            name="title"
                            onChange={handleChange}
                          />
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="firm">Firm</Form.Label>
                            <Form.Select
                              name="firmId"
                              onChange={handleChange}
                              className="w-100 p-2 bg-white border border-primary"
                              style={{ borderRadius: "5px" }}
                            >
                              <option>Select Firm</option>
                              {allFirms.map((firm) => (
                                <option value={firm._id} key={firm._id}>
                                  {firm.FirmName}
                                </option>
                              ))}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label>Pipeline</Form.Label>
                            <Form.Select
                              defaultValue={department}
                              ref={departmenRef}
                              onChange={handleChangePipeline}
                              className="w-100 p-2 bg-white border border-primary"
                              style={{ borderRadius: "5px" }}
                            >
                              <option>Select Pipeline</option>
                              {orgDept.length > 0 ? (
                                orgDept.map((data, index) =>
                                  data.length > 0 ? (
                                    <option key={index}>{data}</option>
                                  ) : null
                                )
                              ) : (
                                <option>No Pipeline Found</option>
                              )}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        {/* <Col className="mt-3" sm={12} md={6} lg={4}>
                            <Form.Group style={{ position: 'relative' }}>
                              <Form.Label htmlFor="assignTo">Assign To</Form.Label>
                              <input type="text" className="mt-1 p-2 w-100 border border-primary" value={assignedTo} placeholder="Select Assignee"
                                onChange={handleInputChangeAssignee} onClick={() => setIsOpenAssigneeList(true)} autoComplete='off' style={{ borderRadius: '5px' }}
                              />
                              {isOpenAssigneeList && (
                                <>
                                  <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                    {
                                      allAssignees.length > 0 ? (
                                        filteredAssigneeOptions.length > 0 ? (
                                          filteredAssigneeOptions.map((option, i) => (
                                            <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickAssignee(option.name)}>
                                              {option}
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
                              )}
                            </Form.Group>
                          </Col> */}
                        {/* <Col className="mt-3" sm={12} md={6} lg={4}>
                            <Form.Label htmlFor="userType">User Type</Form.Label>
                            <Form.Control type="text" ref={userTypeRef} onChange={handleChangePipeline} defaultValue={singleLead.userType} className="border border-primary" />
                          </Col> */}

                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group style={{ position: "relative" }}>
                            <Form.Label htmlFor="assignTo">
                              Assign To
                            </Form.Label>
                            <input
                              type="text"
                              id="autocomplete-state"
                              className="mt-1 p-2 w-100 border border-primary"
                              value={assignedTo}
                              name="assignTo"
                              placeholder="Select Assignee"
                              onChange={handleInputChangeAssignee}
                              onClick={() => setIsOpenAssigneeList(true)}
                              autoComplete="off"
                              style={{ borderRadius: "5px" }}
                              required
                            />
                            {isOpenAssigneeList && (
                              <div
                                style={{
                                  maxHeight: "15rem",
                                  position: "absolute",
                                  top: "4.5rem",
                                  width: "100%",
                                  zIndex: "999",
                                  border: "black",
                                  background: "white",
                                  overflowY: "scroll",
                                }}
                                className="border px-3 py-2 border-2 d-flex flex-column"
                              >
                                {allAssignees.length > 0 ? (
                                  filteredAssigneeOptions.length > 0 ? (
                                    filteredAssigneeOptions.map((option, i) => (
                                      <div
                                        className="mt-2 cursor-ppointer"
                                        onClick={() =>
                                          handleOptionClickAssignee(option)
                                        }
                                        key={i}
                                      >
                                        {option?.firstName} {option?.lastName}
                                      </div>
                                    ))
                                  ) : (
                                    <div className="mt-2">No match found</div>
                                  )
                                ) : (
                                  <div className="mt-2">
                                    No assignees found{" "}
                                  </div>
                                )}
                              </div>
                            )}
                          </Form.Group>
                        </Col>

                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="stage">Stage</Form.Label>
                            <Form.Select
                              name="stage"
                              onChange={handleChange}
                              value={form.stage || singleLead.stage}
                              className="border border-primary"
                            >
                              <option value="" disabled>
                                Select Stage
                              </option>
                              {Object.entries(STAGE_ENUM).map(
                                ([key, value]) => (
                                  <option key={key} value={value}>
                                    {value}
                                  </option>
                                )
                              )}
                            </Form.Select>
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="estimatedWorth">
                              Estimated Worth
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="estimatedWorth"
                              defaultValue={singleLead.estimatedWorth}
                              className="border border-primary"
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        {/* <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="createdDate">
                              Created Date
                            </Form.Label>
                            <Form.Control
                              type="date"
                              name="createdDate"
                              defaultValue={formatToMMDDYYYY(
                                singleLead.createdAt
                              )}
                              className="border border-primary"
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col> */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          {/* <Form.Label htmlFor="closureDate">
                            Closure Date
                          </Form.Label> */}
                          <Form.Control
                            type="date"
                            className="border border-primary"
                            defaultValue={formatToMMDDYYYY(
                              singleLead.closureDate
                            )}
                            name="closureDate"
                            onChange={handleChange}
                          />
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                ) : formStep === 2 ? (
                  <Card className="mb-0">
                    <Card.Header>
                      <div className="header-title">
                        <h4 className="card-title text-primary fw-bold">
                          Client
                        </h4>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          <Form.Group>
                            <Form.Label htmlFor="clientFirstName">
                              Client First Name
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="clientFirstName"
                              defaultValue={singleLead?.client?.firstName}
                              className="border border-primary"
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          <Form.Group>
                            <Form.Label htmlFor="clientLastName">
                              Client Last Name
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="client.lastName"
                              defaultValue={singleLead?.client?.lastName}
                              className="border border-primary"
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          <Form.Group>
                            <Form.Label htmlFor="clientEmail">
                              Client Email
                            </Form.Label>
                            <Form.Control
                              type="email"
                              name="clientEmail"
                              defaultValue={singleLead?.client?.email}
                              className="border border-primary"
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          <Form.Group>
                            <Form.Label htmlFor="clientPhone">
                              Client Phone
                            </Form.Label>
                            <Form.Control
                              type="text"
                              name="clientPhone"
                              defaultValue={singleLead?.client?.phone}
                              className="border border-primary"
                              onChange={handleChange}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row sm={12}>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="timezone">
                              Time Zone
                            </Form.Label>
                            <TimezoneSelect
                              defaultInputValue={singleLead.timezone}
                              value={selectedTimezone}
                              onChange={setSelectedTimezone}
                              className="border border-primary rounded"
                            />
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          {/* <Form.Group>
                              <Form.Label>Address Line 1</Form.Label>
                              <input type="text" name="lineOne" value={clientLineOne} onChange={(e) => setClientLineOne(e.target.value)} className="border border-primary p-2 w-100" placeholder="Address Line 1" style={{ borderRadius: '5px' }} />
                            </Form.Group> */}
                        </Col>

                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          {/* <Form.Group>
                              <Form.Label>Address Line 2</Form.Label>
                              <input type="text" name="lineTwo" value={clientLineTwo} onChange={(e) => setClientLineTwo(e.target.value)} className="border border-primary p-2 w-100" placeholder="Address Line 2" style={{ borderRadius: '5px' }} />
                            </Form.Group> */}
                        </Col>
                      </Row>
                      <Row>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          {/* <Form.Group style={{ position: 'relative' }}>
                              <Form.Label htmlFor="clientCountry">Select Country</Form.Label>
                              <Form.Control type="text" id="autocomplete-state" className="border border-primary" value={clientCountry} name="clientCountry" placeholder="Select Country"
                                onChange={handleInputChangeCountry} onClick={() => setIsOpenCountry(true)} autoComplete='off'
                              />
                              {isOpenCountry && (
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
                              )}
                            </Form.Group> */}
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          {/* <Form.Group style={{ position: 'relative' }}>
                              <Form.Label htmlFor="clientState">Select State</Form.Label>
                              <Form.Control type="text" id="autocomplete-state" className="border border-primary" value={clientState} name="clientState" placeholder="Select State"
                                onChange={handleInputChange} onClick={() => setIsOpen(true)} autoComplete='off'
                              />
                              {isOpen && (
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
                              )}
                            </Form.Group> */}
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          {/* <Form.Group style={{ position: 'relative' }}>
                              <Form.Label htmlFor="clientCity">Select City</Form.Label>
                              <Form.Control type="text" id="autocomplete-state" className="border border-primary" value={clientCity} name="clientCity" placeholder="Select City"
                                onChange={handleInputChangeCity} onClick={() => setIsOpenClientCity(true)} autoComplete='off'
                              />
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
                              )}
                            </Form.Group> */}
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={3}>
                          {/* <Form.Group>
                              <Form.Label>Pincode / Zipcode</Form.Label>
                              <input type="text" name="code" value={clientPinCode} onChange={(e) => setClientPinCode(e.target.value)} className="border border-primary p-2 w-100" placeholder="Pincode / Zipcode" style={{ borderRadius: '5px' }} />
                            </Form.Group> */}
                        </Col>
                      </Row>
                    </Card.Body>
                  </Card>
                ) : formStep === 3 ? (
                  <Card className="mb-0">
                    <Card.Header>
                      <div className="header-title">
                        <h4 className="card-title text-primary fw-bold">
                          Organization
                        </h4>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="orgName">
                              Organization Name
                            </Form.Label>
                            <input
                              type="text"
                              onChange={(e) =>
                                setOrganizationName(e.target.value)
                              }
                              className="border border-primary w-100 p-2"
                              value={organizationName}
                              placeholder="NA"
                              style={{ borderRadius: "5px" }}
                            />
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="orgEmail">Email</Form.Label>
                            <input
                              type="text"
                              value={orgEmail}
                              onChange={(e) => setOrgEmail(e.target.value)}
                              className="border border-primary w-100 p-2"
                              placeholder="Email"
                              style={{ borderRadius: "5px" }}
                            />
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="orgPhone">
                              Phone No.
                            </Form.Label>
                            <input
                              type="number"
                              value={orgPhone}
                              onChange={(e) => setOrgPhone(e.target.value)}
                              className="border border-primary w-100 p-2"
                              placeholder="Phone No."
                              style={{ borderRadius: "5px" }}
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label>Address Line 1</Form.Label>
                            <input
                              type="text"
                              name="line1"
                              value={orgLineOne}
                              onChange={(e) => setOrgLineOne(e.target.value)}
                              className="border border-primary w-100 p-2"
                              placeholder="Address Line 1"
                              style={{ borderRadius: "5px" }}
                            />
                          </Form.Group>
                        </Col>
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          <Form.Group>
                            <Form.Label htmlFor="address2">
                              Address Line 2
                            </Form.Label>
                            <input
                              type="text"
                              value={orgLineTwo}
                              onChange={(e) => setOrgLineTwo(e.target.value)}
                              className="border border-primary w-100 p-2"
                              placeholder="Address Line 2"
                              style={{ borderRadius: "5px" }}
                            />
                          </Form.Group>
                        </Col>
                        {/* <Row> */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          {/* <Form.Group style={{ position: 'relative' }}>
                              <Form.Label htmlFor="clientCountry">Select Country</Form.Label>
                              <Form.Control type="text" value={orgCountry} className="border border-primary w-100 p-2" placeholder="Select Country"
                                onChange={handleInputChangeOrgCountry} onClick={() => setIsOpenOrgCountry(true)} autoComplete='off'
                              />
                              {isOpenOrgCountry && (
                                <>
                                  <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                    {
                                      Orgcountries.length > 0 ? (
                                        filteredOrgCountryOptions.length > 0 ? (
                                          filteredOrgCountryOptions.map((option, i) => (
                                            <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickOrgCountry(option.country_name)}>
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
                              )}
                            </Form.Group> */}
                        </Col>
                      </Row>
                      <Row>
                        {/* <Col className="mt-3" sm={12} md={6} lg={4}>
                            <Form.Group style={{ position: 'relative' }}>
                              <Form.Label htmlFor="clientState">Select State</Form.Label>
                              <Form.Control type="text" value={orgState} placeholder="Select State" className="border border-primary w-100 p-2"
                                onChange={handleInputChangeOrgState} onClick={() => setIsOpenOrgState(true)} autoComplete='off'
                              />
                              {isOpenOrgState && (
                                <>
                                  <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                    {
                                      orgStates.length > 0 ? (
                                        filteredStateOptions.length > 0 ? (
                                          filteredStateOptions.map((option, i) => (
                                            <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickOrgState(option.state_name)}>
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
                              )}
                            </Form.Group>
                          </Col> */}
                        <Col className="mt-3" sm={12} md={6} lg={4}>
                          {/* <Form.Group style={{ position: 'relative' }}>
                              <Form.Label htmlFor="clientCity">Select City</Form.Label>
                              <Form.Control type="text" value={orgCity} placeholder="Select City" className="border border-primary w-100 p-2"
                                onChange={handleInputChangeOrgCity} onClick={() => setIsOpenOrgCity(true)} autoComplete='off'
                              />
                              {isOpenOrgCity && (
                                <>
                                  <div style={{ maxHeight: "15rem", position: 'absolute', top: '4.5rem', width: '100%', zIndex: '999', border: "black", background: 'white', overflowY: "scroll" }} className="border px-3 py-2 border-2 d-flex flex-column">
                                    {
                                      orgCities.length > 0 ? (
                                        filteredOrgCityOptions.length > 0 ? (
                                          filteredOrgCityOptions.map((option, i) => (
                                            <div className='mt-2' style={{ cursor: 'pointer' }} key={i} onClick={() => handleOptionClickOrgCity(option.city_name)}>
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
                        {/* <Col className="mt-3" sm={12} md={6} lg={4}>
                            <Form.Group>
                              <Form.Label htmlFor="pinCode">Pincode / Zipcode</Form.Label>
                              <input type="number" value={orgPinCode} onChange={handleOrgPinCode} className="border border-primary w-100 p-2"
                                placeholder="Pincode / Zipcode" style={{ borderRadius: "5px" }}
                              />
                            </Form.Group>
                          </Col> */}
                      </Row>
                    </Card.Body>
                  </Card>
                ) : (
                  <Card>
                    <Card.Header>
                      <div className="header-title">
                        <h4 className="card-title text-primary fw-bold">
                          Description
                        </h4>
                      </div>
                    </Card.Header>
                    <Card.Body>
                      <Row className="mt-3 ">
                        <Form.Group>
                          <Form.Label>Description</Form.Label>
                          <Form.Control
                            as="textarea"
                            rows="5"
                            name="description"
                            defaultValue={singleLead.description}
                            className="border border-primary"
                            onChange={handleChange}
                          />
                        </Form.Group>
                      </Row>
                    </Card.Body>
                  </Card>
                )}

                <div className="pt-5 d-flex justify-content-center align-items-center bg-white rounded p-2">
                  {formStep !== 1 ? (
                    <span
                      className="bg-primary text-white text-center fs-5 w-5 py-1 px-3"
                      onClick={() => setFormStep(formStep - 1)}
                      style={{
                        minWidth: "100px",
                        cursor: "pointer",
                        borderRadius: "5px",
                      }}
                    >
                      Previous
                    </span>
                  ) : null}
                  {formStep === 4 ? (
                    <div
                      className="m-0 p-0"
                      style={{
                        cursor: disabledBtn ? "not-allowed" : "pointer",
                      }}
                    >
                      <Button
                        type="submit"
                        variant={disabledBtn ? "secondary" : "primary"}
                        className="text-white fs-5 px-4 ms-3"
                        disabled={disabledBtn ? true : false}
                        style={{ padding: "3px" }}
                      >
                        Update
                      </Button>
                    </div>
                  ) : (
                    <span
                      className="bg-primary text-white text-center fs-5 w-5 py-1 px-3"
                      onClick={() => setFormStep(formStep + 1)}
                      onMouseOver={handleChange}
                      style={{
                        minWidth: "100px",
                        cursor: "pointer",
                        borderRadius: "5px",
                      }}
                    >
                      Next
                    </span>
                  )}
                </div>
              </Col>
            </form>
          </Col>
        </Row>
      </div>
    </div>
  );
};

export default UpdateLead;
// import React from 'react'

// const updateLead = () => {
//   return (
//     <div>

//     </div>
//   )
// }

// export default updateLead
