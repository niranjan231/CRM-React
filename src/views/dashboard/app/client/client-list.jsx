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
import About from "./about";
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
import useFullPageLoader from "../Hook/useFullPageLoader";
const ClientList = () => {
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
  const [clientInfo, setClientInfo] = useState({ initData });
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
  const [loader, showLoader, hideLoader] = useFullPageLoader(); //state for loading
  const datetimeString = new Date();
  const dateObject = new Date(datetimeString);

  const formattedDate = `${dateObject.getDate()}/${
    dateObject.getMonth() + 1
  }/${dateObject.getFullYear()}`;
  const formattedTime = dateObject.toLocaleTimeString();

  // const getDetails = async () => {
  //   showLoader();
  //   try {
  //     const response = await getAllClients();

  //     if (response.status === 200) {
  //       console.log("API Response:", response.data);


      // Extract the client array safely
      // const clientsArray = Array.isArray(response?.data?.clients)
      //   ? response.data.clients
      //   : [];


  //       const clientDetails = clientsArray[0] || {};

  //       if (Object.keys(clientDetails).length === 0) {
  //         console.warn("No client details found in the response.");
  //         setDetails({});
  //         hideLoader();
  //         return;
  //       }

  //       // Map fields from clientDetails
  //       setDetails({
  //         address: clientDetails.address || {},
  //         cinNo: clientDetails.cinNo || "",
  //         clientFirmName: clientDetails.clientFirmName || "",
  //         contactPerson: clientDetails.contactPerson || {},
  //         email: clientDetails.email || "",
  //         firmId: clientDetails.firmId || "",
  //         firstName: clientDetails.firstName || "",
  //         lastName: clientDetails.lastName || "",
  //         orgId: clientDetails.orgId || "",
  //         phone: clientDetails.phone || "",
  //         taxId: clientDetails.taxId || "",
  //         tinNo: clientDetails.tinNo || "",
  //         website: clientDetails.website || "",
  //         createdAt: clientDetails.createdAt || "",
  //         updatedAt: clientDetails.updatedAt || "",
  //         _id: clientDetails._id || "",
  //         deleted: clientDetails.deleted || false,
  //       });

  //       console.log("Details set successfully:", clientDetails);
  //       hideLoader();
  //     } else {
  //       console.warn("Unexpected status code:", response.status);
  //       setDetails({});
  //       getData("");
  //       hideLoader();
  //     }
  //   } catch (err) {
  //     console.error("Error fetching client details:", err);
  //     err?.response?.data?.message && WarningToast(err.response.data.message);
  //     setDetails({});
  //     getData("");
  //     hideLoader();
  //   }
  // };  {/*changed get details to show data properly*/}
  const getDetails = async () => {
    showLoader();
    try {
      const response = await getAllClients();

      if (response.status === 200) {
        console.log("✅ API Response:", response.data);

        // Extract the clients array safely
        const clientsArray = Array.isArray(response?.data?.clients)
          ? response.data.clients
          : [];

        if (clientsArray.length === 0) {
          console.warn("⚠️ No clients found in the response.");
          setDetails([]); // Now setting array, not object
          hideLoader();
          return;
        }

        // Set the entire client array
        setDetails(clientsArray); // You may rename this to setClientList
        console.log("✅ Client list set successfully:", clientsArray);
      } else {
        console.warn("❌ Unexpected status code:", response.status);
        setDetails([]);
        getData(""); // if needed
      }
    } catch (err) {
      console.error("❌ Error fetching client details:", err);
      err?.response?.data?.message && WarningToast(err.response.data.message);
      setDetails([]);
      getData(""); // if needed
    } finally {
      hideLoader();
    }
  };

  useEffect(() => {
    getDetails();
  }, []);

  const getAllRecentActivities = () => {
    showLoader(); // 👈 Show loader at start
    getRecentActivities("client")
      .then((response) => {
        response.status === 200
          ? setAllRecetActivities(response?.data?.data)
          : setAllRecetActivities([]);
        hideLoader(); // 👈 Hide loader on success
      })
      .catch((err) => {
        console.error("Error fetching recent activities:", err);
        setAllRecetActivities([]);
        hideLoader(); // 👈 Hide loader on error
      });
  };

  useEffect(() => {
    getAllRecentActivities();
  }, []);

  const getData = async (id) => {
    showLoader(); // 👈 Show loader before the request
    getClientById(id)
      .then((response) => {
        if (response.status == 200) {
          setArr(response.data.data);
          setClientInfo(response.data.data.address);
          setAboutData(response.data.data.addr);
          hideLoader(); // 👈 Hide loader on success
          return response.data;
        } else {
          setArr([]);
          setClientInfo({});
          setAboutData({});
          hideLoader(); // 👈 Hide loader on non-200 status
        }
      })
      .catch(() => {
        setArr([]);
        setClientInfo({});
        setAboutData({});
        hideLoader(); // 👈 Hide loader on failure
      });
  };

  const handleDeleteClient = (e) => {
    setClientId(e);
    setShowDelete(true);
  };

  useEffect(() => {
    getClientById(clientId)
      .then((response) => {
        if (response.status === 200) {
          const info = response.data.data;
          info?.clientFirmName
            ? setClientName(info?.clientFirmName)
            : setClientName(`${info?.firstName} ${info?.lastName}`);
        } else {
          setClientName("");
        }
      })
      .catch(() => setClientName(""));
  }, [clientId]);

  const handleDelete = () => {
    // showLoader(); // Show loader at start
    deleteClient(clientId)
      .then((response) => {
        if (response.status === 200) {
          const activityForm = {
            module: ["client"],
            activity: "Client Deleted",
            activityDesc: `Client ${clientName} Deleted`,
            createdDate: formattedDate,
            createdTime: formattedTime,
          };

          addRecentActivity(activityForm).then(
            (res) => res.status === 201 && getAllRecentActivities()
          );

          SuccessToast("Client deleted");
          setShowDelete(false);
          getDetails();
        } else {
          ErrorToast("Unable to delete the client");
        }
      })
      .catch((err) => {
        err?.response?.data?.message
          ? WarningToast(err?.response?.data?.message)
          : ErrorToast("Something went wrong");
        setShowDelete(false);
      });
  };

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
                pathname: `/${orgName}/dashboard/client/add-client`,
                state: { showClient, orgName }, //navigating to add client from here
              }}
            >
              <li className="py-2 px-3 text-dark" style={{ cursor: "pointer" }}>
                Create Client
              </li>
            </Link>

            <Link t0="#">
              <li
                className="py-2 px-3 text-dark"
                onClick={handleDeletedClients} //function to navigate to deleted clients table page
                style={{ cursor: "pointer" }}
              >
                View Deleted Clients {/*to view deleted clients*/}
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
        title="Clients"
        btnLink={`/${orgName}/dashboard/client/add-client`}
        btnTitle="Add client"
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
            <Col sm={12} className="bg-white rounded">
              <Row className="py-2">
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  {" "}
                  About{" "}
                </h5>
              </Row>
              <Row>
                <Col sm={12} style={{ textAlign: "center", height: "100%" }}>
                  <CgProfile
                    className="text-secondary"
                    style={{ height: "25%", width: "25%" }}
                  />
                </Col>
                {arr.clientFirmName ? (
                  <Col
                    className="my-2 text-dark text-center"
                    style={{
                      fontWeight: "550",
                      fontSize: "1rem",
                      textTransform: "uppercase",
                    }}
                  >
                    {arr === undefined || arr.clientFirmName === undefined
                      ? ""
                      : arr.clientFirmName}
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
                    {arr === undefined || arr.firstName === undefined
                      ? ""
                      : arr.firstName}{" "}
                    {arr === undefined || arr.lastName === undefined
                      ? ""
                      : arr.lastName}
                  </Col>
                )}
              </Row>
            </Col>
            <Col sm={12} className="mt-2 py-2 rounded bg-white">
              <Row
                className="py-2"
                // style={{ borderBottom: "1px solid rgb(125 125 125)" }}
              >
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  {" "}
                  Contact{" "}
                </h5>
              </Row>
              <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Phone: </div>
                </Col>
                <Col>{arr.phone}</Col>
              </Row>
              <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Email: </div>
                </Col>
                <Col>{arr.email}</Col>
              </Row>
              <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Address: </div>
                </Col>
                <Col>{clientInfo.address1}</Col>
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

                {console.log("Details array:", details)}
                {Array.isArray(details) &&
                  details.map((client, index) => {
                    console.log(`🔹 Client ${index + 1}:`);
                    console.log("Firm Name:", client.clientFirmName);
                    console.log("Email:", client.email);
                    console.log("Phone:", client.phone);
                    console.log("Tax ID:", client.taxId);
                    console.log("Website:", client.website);

                    return null; // nothing rendered in UI, just for logging
                  })}

              <tbody>
  {Array.isArray(details) && details.length > 0 ? (
    details
      .filter((client) => !client.deleted) // ❌ Filter out deleted clients
      .map((client, index) => (
        <tr
          key={client._id || index}
          style={{ borderBottom: "1px solid rgb(227 227 227)" }}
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
              value={client._id}
              onChange={() => handleRadio(client._id)}
              defaultChecked={index === 0}
              style={{ cursor: "pointer" }}
            />
          </td>
          <td className="py-3">{client.firstName || "N/A"}</td>
          <td className="py-3">{client.email || "N/A"}</td>
          <td className="py-3">{client.phone || "N/A"}</td>
          <td className="py-3 text-end">
            <div className="flex align-items-end list-user-action">
              <Tooltip title="Edit" key="edit">
                <Link
                  to={`/${orgName}/dashboard/client/update-client/${client._id}`}
                >
                  <HiOutlinePencilAlt
                    className="text-success"
                    style={{
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  />
                </Link>
              </Tooltip>
              <Tooltip title="View">
                <Link
                  to={`/${orgName}/dashboard/client/about-client/${client._id}`}
                >
                  <FiEye
                    onClick={() => setShowAbout(true)}
                    id="viewLead"
                    className="text-primary mx-2"
                    style={{
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  />
                </Link>
              </Tooltip>
              <Tooltip title="Delete">
                <Link to="#">
                  <MdDeleteOutline
                    id="delete"
                    className="text-danger"
                    onClick={() => handleDeleteClient(client._id)}
                    style={{
                      fontSize: "0.9rem",
                      cursor: "pointer",
                    }}
                  />
                </Link>
              </Tooltip>
            </div>
          </td>
        </tr>
      ))
  ) : (
    <tr>
     <></>
    </tr>
  )}
</tbody>

                {/*changed tbody to correctly access data from object*/}
              </table>
              {details.length === 0 && (
                <div className="mt-5 fs-4 text-center text-secondary">
                  No Clients To Show
                </div>
              )}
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
        <Modal centered show={showDelete} onHide={() => setShowDelete(false)}>
          <Modal.Body className="my-2">
            <Row className="mb-2 ms-1">
              <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
                Delete Client
              </Col>
              <Col sm={12} className="text-secondary text-center px-2 m-0 p-0">
                You want to delete the client ?
              </Col>
            </Row>
            <div
              className="ms-2 w-100"
              style={{
                display: "flex",
                flexDirection: "row",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              <div
                className="py-1 px-5 me-2 bg-danger text-white text-center text-p border border-danger"
                onClick={() => handleDelete()}
                style={{ borderRadius: "4px", cursor: "pointer" }}
              >
                Yes
              </div>
              <div
                className="bg-white text-primary py-1 px-5 border border-primary text-center"
                onClick={() => setShowDelete(false)}
                style={{ borderRadius: "5px", cursor: "pointer" }}
              >
                No
              </div>
            </div>
          </Modal.Body>
        </Modal>
      </div>
      {loader}
    </div>
  );
};

export default ClientList;
