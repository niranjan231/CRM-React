
import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Col, Row, Modal, Form } from "react-bootstrap";
import { API } from "../../../../backend";
import { Link } from "react-router-dom";
import Pagination from "../pagination/pagination";
import { HiOutlinePencilAlt } from "react-icons/hi";
import { MdDeleteOutline } from "react-icons/md";
import { Tooltip } from "@mui/material";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { useHistory } from "react-router-dom";
import About from "../client/about";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import ActivityBar from "../../../../components/partials/components/activitybar";
import {
  deleteClient,
  getAllClients,
  getClientById,
} from "../Hook/clientHooks";
import { CgProfile } from "react-icons/cg";
import { toast } from "react-hot-toast";
import { FiEye } from "react-icons/fi";
import { ErrorToast, SuccessToast, WarningToast } from "../../components/toast";
import {
  addRecentActivity,
  getRecentActivities,
} from "../Hook/recentActivityHooks";
import UserTable from "../settings/user/UserTable";
import { getAllOrg, getOrgById,switchOrganization } from "../Hook/orgHooks";
import useFullPageLoader from "../Hook/useFullPageLoader";
import { getEntityRecentActivities } from "../Hook/recentActivityHooks";
import { userNewDetails } from "../Hook/userHooks";

const OrganizationTable = () => {
  const { id } = useParams();
  const history = useHistory();
  const initData = Object.freeze({
    address1: "",
    address2: "",
    country: "",
    state: "",
    city: "",
    pinCode: "",
  });
  const [details, setDetails] = useState([]);
  const [showDeletedClients, setShowDeletedClients] = useState(false); //temporarily doing it
  const [showCreateOptions, setShowCreateOptions] = useState(false);
  const showClient = true;
  const [clientName, setClientName] = useState("");
  const [allRecentActivities, setAllRecetActivities] = useState([]);
  const [arr, setArr] = useState([]);
  const [clientInfo, setClientInfo] = useState();
  const [radio, setRadio] = useState("");
  const [showActivity, setShowActivity] = useState(false);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [showAbout, setShowAbout] = useState(false);
  const [aboutData, setAboutData] = useState([]);
  const [clientId, setClientId] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const breakPoint = 970;
  const orgId = localStorage.getItem("orgID");
  const orgName = localStorage.getItem("orgName");
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const datetimeString = new Date();
  const dateObject = new Date(datetimeString);
  const [loader, showLoader, hideLoader] = useFullPageLoader();
  const formattedDate = `${dateObject.getDate()}/${
    dateObject.getMonth() + 1
  }/${dateObject.getFullYear()}`;
  const formattedTime = dateObject.toLocaleTimeString();
  // Fetch organization data on component mount

 const fetchOrganizations = async () => {
  try {
    showLoader(); // Start loader before the API call

    const response = await getAllOrg();

    // Extract the "data" array from the response
    const organizations = response.data?.data || [];
    setOrganizations(organizations);

    // Save to localStorage
    localStorage.setItem("organizations", JSON.stringify(organizations));
      SuccessToast("Fetched Organisations successfully");

    console.log("Fetched organizations:", organizations);
  } catch (err) {
    setError(err.message || "Failed to fetch organizations.");
    console.error("Error fetching organizations:", err);
  } finally {
    hideLoader(); // Stop loader after the API call completes (success or failure)
  }
}; //added loader in organisation table
 useEffect(() => {
    fetchOrganizations();
  }, []);
 const getAllRecentActivities = () => {
        getEntityRecentActivities("firm", id).then((response) => {
            response.status === 200 ? setAllRecetActivities(response?.data?.data) : setAllRecetActivities([]);
        }).catch(() => setAllRecetActivities([]));
    };

    useEffect(() => {
        getAllRecentActivities();
    }, []);
  
 const getData = async (id) => {

  try {
    showLoader(); // Start the loader before the API call

    const response = await getOrgById(id);
    
    if (response.status === 200) {
      const orgData = response.data.organization; // Extract organization data
      console.log("Fetched Organization Data:", orgData);
    

      // Update states with appropriate parts of the data
      setArr(orgData); // Entire organization object
      setClientInfo(orgData.address || {}); // Fallback to empty object if address is undefined
      setAboutData(orgData.billingPlan || {}); // Fallback to empty object if billingPlan is undefined

      return orgData;
    } else {
      console.error("Unexpected response status:", response.status);

      // Set default states on unsuccessful response
      setArr([]);
      setClientInfo({});
      setAboutData({});
    }
  } catch (error) {
    console.error("Error fetching organization data:", error);

    // Set default states on error
    setArr([]);
    setClientInfo({});
    setAboutData({});
  } finally {
    hideLoader(); // Stop the loader after the API call completes
  }
};
//enabled loader

 


 

  const format = (dateString) => {
    const options = { year: "numeric", month: "numeric", day: "numeric" };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const [showPerPage, setShowPerPage] = useState(10);
  const [pagination, setPagination] = useState({
    start: 0,
    end: showPerPage,
  });

  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const onPaginationChange = (start, end) => {
    setPagination({ start: start, end: end });
  };

  const handleRadio = (e) => {
    getData(e);
  };
  const handleDeletedClients = () => {
    history.push(`/${orgName}/dashboard/client/deletedClients`); //navigating to deleted clients
  };


  const handleViewClick = async (orgId) => {
    try {
      console.log("Starting organization switch process.");

      const response = await switchOrganization(orgId);
      console.log("Response from switchOrganization:", response);

      if (response) {
        console.log("New orgToken received:", response.orgtoken);

        // Remove old token and set new token
        localStorage.removeItem("orgToken");
        console.log("Existing orgToken removed from localStorage.");

        localStorage.setItem("orgToken", response.orgtoken);
        console.log("New orgToken set in localStorage.");

        // Fetch organization details using the new orgId
        const organizationDetails = await userNewDetails();
        console.log("Fetched organization details:", organizationDetails);
        const orgId = organizationDetails.data.user.currentOrganization; // "6856290cfbf1e93f893c4d0a"
        console.log(orgId);
        const organization = await getOrgById(orgId);
        console.log("fetched org based on org id", organization);
        const orgName = organization?.data?.organization.name;
        const orgEmail = organization?.data?.organization.contactEmail;

        localStorage.removeItem("orgId");
        localStorage.removeItem("orgID");
        localStorage.removeItem("orgName");
        localStorage.removeItem("orgEmail");
        //Removed old values from org
        localStorage.setItem("orgID", orgId);
        localStorage.setItem("orgId", orgId);
        localStorage.setItem("orgName", orgName);
        localStorage.setItem("orgEmail", orgEmail);
        console.log("new org values set");
        //setting new org values in local storage

        console.log("setting formatted name");
        // Format the organization name for the URL
        const formattedOrgName = orgName.replace(/\s+/g, "-").toLowerCase();
        console.log("formattedOrg name", formattedOrgName);
        window.location.href = `/${formattedOrgName}/dashboard/settings/organization/organization-profile`;

        // Optionally, you can set the fetched details to state or Redux
        // setOrganizationDetails(organizationDetails); // Example if using state
      } else {
        console.error(
          "Switch organization response does not contain expected data:",
          response
        );
      }
    } catch (error) {
      console.error("Error during organization switch:", error);
    }
  }; //fixed switching of org on view profile



  const options = () => {
    return (
      <div className="m-0 p-0" style={{ position: "relative" }}>
        <Row
          className="text-dark mx-3 py-2 ps-2 pe-3 my-2"
          onClick={() => setShowCreateOptions(!showCreateOptions)} //on click of this ceate options value reverse
          style={{
            cursor: "pointer",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={10}>Create New</Col>
          <Col sm={1} className="text-end">
            {showCreateOptions ? ( //if createoptions ifs true dropdown appears
              <BsChevronUp
                className="fs-4 text-dark"
                style={{ cursor: "pointer" }}
              />
            ) : (
              <BsChevronDown
                className="fs-4 text-dark"
                style={{ cursor: "pointer" }}
              />
            )}
          </Col>
        </Row>
        {showCreateOptions ? (
          <ul
            className="m-0 ms-3 p-0 bg-white rounded"
            style={{
              width: "91%",
              zIndex: 9,
              listStyle: "none",
              position: "absolute",
              boxShadow: "0px 0px 10px #c8c9ca",
            }}
          >
            <Link
              to={{
                pathname: `/${orgName}/dashboard/settings/organization/add-org/`,
                state: { showClient, orgName }, //navigating to add client from here
              }}
            >
              <li className="py-2 px-3 text-dark" style={{ cursor: "pointer" }}>
                Create Organisation
              </li>
            </Link>

          
          </ul>
        ) : null}
      </div>
    );
  }; //added options for firm

  return (
    <div
      onClick={() => {
        showActivity === true && setShowActivity(false);
      }}
    >
      <SubHeader
        title="Organisations"
        btnLink={`/${orgName}/dashboard/settings/organization/add-org/`}
        btnTitle="Add Organisation"
      />
      <div>
        <div
          className="d-flex text-dark"
          style={{
            marginTop: screenWidth >= 1200 ? "-1%" : "-3%",
            flexDirection: "row",
          }}
        >
          <Row
            sm={3}
            className="w-25 rounded mx-2"
            style={{ height: "100%", marginRight: "10%", fontSize: "0.8rem" }}
          >
            {/* About Section */}
            <Col sm={12} className="bg-white rounded">
              <Row className="py-2">
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  About
                </h5>
              </Row>
              <Row>
                <Col sm={12} style={{ textAlign: "center", height: "100%" }}>
                  <CgProfile
                    className="text-secondary"
                    style={{ height: "25%", width: "25%" }}
                  />
                </Col>
                {arr?.clientFirmName ? (
                  <Col
                    className="my-2 text-dark text-center"
                    style={{
                      fontWeight: "550",
                      fontSize: "1rem",
                      textTransform: "uppercase",
                    }}
                  >
                    {arr.clientFirmName}
                  </Col>
                ) : (
                  <Col
                    className="my-2 text-dark text-center"
                    style={{
                      fontWeight: "550",
                      fontSize: "1rem",
                      textTransform: "uppercase",
                    }}
                  >
                    {`${arr?.firstName || ""} ${arr?.lastName || ""}`}
                  </Col>
                )}
              </Row>
            </Col>

           
            <Col sm={12} className="mt-2 py-2 rounded bg-white">
              <Row className="py-2">
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  Contact
                </h5>
              </Row>
              <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Phone:</div>
                </Col>
                <Col>{arr?.contactPhone || "N/A"}</Col> {/* Adjusted key */}
              </Row>
              <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Email:</div>
                </Col>
                <Col>{arr?.orgEmail || "N/A"}</Col> {/* Adjusted key */}
              </Row>
              <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Address:</div>
                </Col>
                <Col>{clientInfo || "N/A"}</Col>{" "}
                {/* Adjusted to show the entire address */}
              </Row>
            </Col>
          </Row>

          <Row
            sm={7}
            className={`h-100 bg-white rounded mx-2 mb-5`}
            style={{
              minWidth: screenWidth >= breakPoint ? "50%" : "50%",
              width: "70%",
              maxWidth: "80%",
            }}
          >
            <div
              className="table-responsive mt-2"
              style={{ minHeight: "50vh" }}
            >
             
              <table className="" style={{ width: "100%" }}>
                <thead>
                  <tr
                    className="h-20 text-primary"
                    style={{ borderBottom: "1px solid #a09fa3" }}
                  >
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}></th>
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
                      Name
                    </th>
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
                      Email
                    </th>
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
                      Phone
                    </th>
                    <th
                      className="fw-bold"
                      style={{ textAlign: "right", fontSize: "0.9rem" }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Array.isArray(organizations) && organizations.length > 0 ? (
                    organizations.map((org, index) => (
                      <tr
                        style={{ borderBottom: "1px solid rgb(227 227 227)" }}
                        key={org.orgId || index}
                      >
                        <td
                          className="py-3"
                          style={{
                            height: "30px",
                            borderBottom: "1px solid rgb(227 227 227)",
                          }}
                        >
                          <Form.Check.Input
                            type="radio"
                            name="radiobtn"
                            value={org.orgId}
                            onChange={() => handleRadio(org.orgId)}
                            style={{ cursor: "pointer" }}
                          />
                        </td>
                        <td className="py-3">{org.orgName || "N/A"}</td>
                        <td className="py-3">{org.orgEmail || "N/A"}</td>
                        <td className="py-3">{org.orgPhone || "N/A"}</td>
                        <td className="py-3 text-end">
                          <div className="flex align-items-end list-user-action">
                          <Tooltip title="View">
      <span onClick={() => handleViewClick(org.orgId)} style={{ cursor: "pointer" }}>
        <FiEye
          id="viewOrg"
          className="text-primary mx-2"
          style={{ fontSize: "0.9rem" }}
        />
      </span>
    </Tooltip> {/*commented out for now*/}
                            {/* <Tooltip title="Delete">
                              <Link to="#">
                                <MdDeleteOutline
                                  id="delete"
                                  className="text-danger"
                                  onClick={() => handleDeleteClient(org.orgId)}
                                  style={{
                                    fontSize: "0.9rem",
                                    cursor: "pointer",
                                  }}
                                />
                              </Link>
                            </Tooltip> */}
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="5" className="text-center py-3">
                        {Array.isArray(organizations) &&
                        organizations.length === 0 ? (
                          <div className="mt-5 fs-4 text-center text-secondary">
                            No Organisations To Show
                          </div>
                        ) : (
                          "Invalid data format."
                        )}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>

           
            </div>
            <div className="my-5">
              <Pagination
                showPerPage={showPerPage}
                onPaginationChange={onPaginationChange}
                total={
                  Array.isArray(details)
                    ? details.length
                    : Object.keys(details).length
                }
              />
            </div>
          </Row>
          <ActivityBar
            options={options}
            list=""
            allRecentActivities={allRecentActivities}
          />
        </div>
        <About
          title="About Client"
          showAbout={showAbout}
          setShowAbout={setShowAbout}
          phone={arr.phone}
          email={arr.email}
          name={`${arr.firstName} ${arr.lastName}`}
          address={clientInfo}
        />
       
      </div>
       {loader}
    </div>
        
  );
};

export default OrganizationTable;
