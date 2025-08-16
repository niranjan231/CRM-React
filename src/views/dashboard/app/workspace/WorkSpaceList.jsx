import React, { useState, useEffect } from "react";
import { Col, Row, Modal, Form } from "react-bootstrap";
// import { API } from "../../../../backend";
import { Link } from "react-router-dom";
import Pagination from "../pagination/pagination";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { IoRadioButtonOn } from "react-icons/io5";
import { FiEye } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { HiOutlinePencilAlt } from "react-icons/hi";
import { Tooltip } from "@mui/material";
import About from "../client/about";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import { getAllFirms, deleteFirm, getFirmById } from "../Hook/firmHooks";
import { getAllWorkspaces } from "../Hook/workspaceHooks";
import ActivityBar from "../../../../components/partials/components/activitybar";
// import { getAllTaxes } from "../Hook/taxHooks";
import { CgProfile } from "react-icons/cg";
import { toast } from "react-hot-toast";
// import CreateProducts from "../products/create-products";
import {
  ErrorToast,
  SuccessToast,
  WarningToast,
} from "../../components/toast";
import {
  addRecentActivity,
  getRecentActivities,
} from "../Hook/recentActivityHooks";
// import AboutFirm from "../components/AboutFirm";
import FirmListTable from "../firm/components/FirmListTable";
import { useHistory } from "react-router-dom";
import useFullPageLoader from "../Hook/useFullPageLoader";
import UpdateWorkspaceModal from "./UpdateWorkspaceModal";
import { deleteWorkspace } from "../Hook/workspaceHooks";

const WorkSpaceList = () => {
  const history = useHistory();
  const [details, setDetails] = useState([]);
  const [loader, showLoader, hideLoader] = useFullPageLoader(); //loader on page
  const [allRecentActivities, setAllRecetActivities] = useState([]);
  const [singleFirm, setSingleFirm] = useState([]);
  const [firmDetails, setFirmDetails] = useState({});
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [firmAdd, setFirmAdd] = useState({});
  const [firmTaxes, setFirmTaxes] = useState([]);
  const [showCreateProducts, setShowCreateProducts] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const [firmid, setFirmId] = useState("");
  const [showDelete, setShowDelete] = useState(false);
  const [showCreateOptions, setShowCreateOptions] = useState(false);
  const [allFirms, setAllFirms] = useState([]);
  // const [showFirm, setShowFirm] = useState(false); //state to toggle view of add firm modal
  const [selectedWorkspace, setSelectedWorkspace] = useState(""); //new state for workspace
  const [showEditModal, setShowEditModal] = useState(false); //state for managing modal
  const showFirm = true;
  const breakPoint = 970;
  const orgId = localStorage.getItem("orgID");
  const orgName = localStorage.getItem("orgName");

  const [showPerPage, setShowPerPage] = useState(10);
  const [pagination, setPagination] = useState({
    start: 0,
    end: showPerPage,
  });

  const datetimeString = new Date();
  const dateObject = new Date(datetimeString);

  const formattedDate = `${dateObject.getDate()}/${
    dateObject.getMonth() + 1
  }/${dateObject.getFullYear()}`;
  const formattedTime = dateObject.toLocaleTimeString();
  const getDetails = async () => {
    showLoader();

    try {
      const response = await getAllWorkspaces();
      console.log("Workspaces fetched:", response);

      const workspaces = response?.data?.workspaces || [];

      if (workspaces.length > 0) {
        const updatedWorkspaces = workspaces.map((workspace, index) => ({
          ...workspace,
          key: workspace._id || `workspace-${index}`,
        }));

        setDetails(updatedWorkspaces); // Set list for rendering

        setSelectedWorkspace(updatedWorkspaces[0]); // ✅ Select first workspace by default
        console.log("Default selected workspace:", updatedWorkspaces[0]);
      } else {
        console.warn("No workspaces found.");
        setDetails([]); // Clear list if no workspaces
        setSelectedWorkspace(null); // Clear selection
      }
    } catch (err) {
      console.error("Failed to fetch workspaces:", err);
      setDetails([]);
      setSelectedWorkspace(null);
      // optionally show error toast or message
    } finally {
      hideLoader();
    }
  };// set the first workspace by default in about card
  //changed the get details to fetch workspace details
  useEffect(() => {
    getDetails();
  }, []);

  const getAllRecentActivities = () => {
    showLoader();
    getRecentActivities("firm")
      .then((response) => {
        response.status === 200
          ? setAllRecetActivities(response?.data?.data)
          : setAllRecetActivities([]);
      })
      .catch(() => setAllRecetActivities([]));
    hideLoader();
  };

  useEffect(() => {
    getAllRecentActivities();
  }, []);
  const handleEditWorkspace = (wsData) => {
    setSelectedWorkspace(wsData);
    setShowEditModal(true);
  };
  // const getFirmTaxes = (id) => {
  //   showLoader();
  //   getAllTaxes(id)
  //     .then((response) => {
  //       if (response.status === 200) {
  //         response.data.data.length > 0
  //           ? setFirmTaxes(response.data.data[0].taxRates)
  //           : setFirmTaxes([]);
  //           hideLoader();
  //       } else {
  //         setFirmTaxes([]);
  //           hideLoader();

  //       }
  //     })
  //     .catch(() => {
  //       setFirmTaxes([]);
  //         hideLoader();
  //     });
  // };

  const handleDeleteClient = (e) => {
    showLoader();
    setFirmId(e);
    setShowDelete(true);
    hideLoader();
  };

  // const getSingleFirmDetails = (firmId) => {
  //   getFirmById(firmId).then((response) => {

  //   });
  // };

  const [firmName, setFirmName] = useState("");

  useEffect(() => {
    showLoader();
    getFirmById(firmid)
      .then((response) => {
        response.status === 200
          ? response?.data?.data[0]?.registeredFirmName
            ? setFirmName(response?.data?.data[0]?.registeredFirmName)
            : setFirmName(response?.data?.data[0]?.name)
          : setFirmName("");
        hideLoader();
      })
      .catch(() => setFirmName(""));
  }, [firmid]);

  // let firmName = '';
  const handleDelete = () => {
    console.log(selectedWorkspace?._id, "workspace id");
    if (!selectedWorkspace?._id) {
      WarningToast("No workspace selected for deletion.");
      return;
    }

    showLoader();
    deleteWorkspace(selectedWorkspace._id)
      .then((response) => {
        if (response.status === 200) {
          const activityForm = {
            module: ["workspace"],
            activity: "Workspace Deleted",
            activityDesc: `Workspace ${selectedWorkspace.name} Deleted Successfully`,
            createdDate: formattedDate,
            createdTime: formattedTime,
          };

          addRecentActivity(activityForm).then((res) => {
            if (res.status === 201) getAllRecentActivities();
          });

          SuccessToast("Workspace deleted");
          setShowDelete(false);
          getDetails(); // refresh workspace list
          hideLoader();
        } else {
          ErrorToast("Unable to delete the workspace");
          hideLoader();
        }
      })
      .catch((err) => {
        err?.response?.data?.message
          ? WarningToast(err?.response?.data?.message)
          : ErrorToast("Something went wrong");
        setShowDelete(false);
        hideLoader();
      });
  };

  const handleDeletedFirms = () => {
    history.push(`/${orgName}/dashboard/firm/deletedFirms`);
  };
 const handleUpdateSuccess = (updatedWorkspace) => {
  console.log("handleUpdateSuccess called with:", updatedWorkspace);
  showLoader(); // 👈 Start loader

  try {
    setDetails((prev) =>
      prev.map((ws) =>
        ws._id === updatedWorkspace._id ? { ...ws, ...updatedWorkspace } : ws
      )
    );

    setSelectedWorkspace((prev) =>
      prev && prev._id === updatedWorkspace._id
        ? { ...prev, ...updatedWorkspace }
        : prev
    );

    setShowEditModal(false);
  } catch (error) {
    console.error("Error while updating local state:", error);
  } finally {
    hideLoader(); // 👈 Stop loader after all updates
  }
};

  // const handleCreateFirm = () => {
  //   setShowFirm(true); // Set the state to true
  // };
  {
    /*navigating to deleted firm*/
  }

  //  useEffect(() => {
  //   const handleResize = () => setScreenWidth(window.innerWidth);

  //   // Add event listener for window resize
  //   window.addEventListener("resize", handleResize);

  //   // Call handleRadio with the default firm ID if allFirms has data
  //   if (allFirms?.length > 0) {
  //     console.log("Default firm ID on page load:", allFirms[0]._id);
  //     handleRadio(allFirms[0]._id); // Set data for the first firm by default
  //   } else {
  //     console.warn("No firms available to fetch data!");
  //   }

  //   // Cleanup on component unmount
  //   return () => {
  //     window.removeEventListener("resize", handleResize);
  //   };
  // }, []); // No change in the dependency array
  useEffect(() => {
    const handleResize = () => setScreenWidth(window.innerWidth);

    // Add event listener for window resize
    window.addEventListener("resize", handleResize);

    // // Fetch firms and then call handleRadio
    // getAllFirms((firms) => {
    //   console.log("Firms fetched:", firms);

    //   if (firms?.length > 0) {
    //     const updatedFirms = firms.map((firm, index) => ({
    //       ...firm,
    //       key: firm._id || `firm-${index}`,
    //     }));
    //     console.log("Updated firms:", updatedFirms);

    //     setDetails(updatedFirms); // Update the details with fetched firms

    //     // Set data for the first firm by default
    //     console.log("Default firm ID on page load:", updatedFirms[0]._id);
    //     handleRadio(updatedFirms[0]._id);
    //   } else {
    //     console.log("No firms available.");
    //     setDetails([]); // Fallback to an empty array
    //   }
    // });

    // Cleanup on component unmount
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []); // No change in the dependency array

  const onPaginationChange = (start, end) => {
    setPagination({ start: start, end: end });
  };

  const handleRadio = async (firmId) => {
    try {
      const response = await getFirmById(firmId); // API call
      if (response.status === 200 && response.data.data) {
        const firmData = response.data.data;
        console.log("Firm data fetched successfully:", firmData);
        setSingleFirm({
          phone: firmData.phone,
          email: firmData.email,
          address1: firmData.add?.address1 || "",
          address2: firmData.add?.address2 || "",
          city: firmData.add?.city || "",
          state: firmData.add?.state || "",
          country: firmData.add?.country || "",
          pinCode: firmData.add?.pinCode || "",
        });
      }
    } catch (error) {
      console.error("Error fetching firm details:", error);
    }
  };
  //fetched single firm data in handle radio

  const handleShowAbout = (firmId) => {
    setShowAbout(true);
    handleRadio(firmId);
  };
  console.log("Debug in SourceComponent:", {
    showFirm,
    orgName,
    destinationPath: `/${orgName}/dashboard/firm/add-firm`,
  });

  const firmOptions = () => {
    console.log("firmOptions rendered");
    console.log("Current State of showCreateOptions:", showCreateOptions);
    console.log("orgName:", orgName);

    return (
      <div className="m-0 p-0" style={{ position: "relative" }}>
        <Row
          className="text-dark mx-3 py-2 ps-2 pe-3 my-2"
          onClick={() => {
            console.log("Before toggle, showCreateOptions:", showCreateOptions);
            setShowCreateOptions(!showCreateOptions);
            console.log("Toggled showCreateOptions to:", !showCreateOptions);
          }}
          style={{
            cursor: "pointer",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={10}>Create New</Col>
          <Col sm={1} className="text-end">
            {showCreateOptions ? (
              <BsChevronUp
                className="fs-4 text-dark"
                style={{ cursor: "pointer" }}
                onClick={() =>
                  console.log("Chevron Up Clicked: showCreateOptions is true")
                }
              />
            ) : (
              <BsChevronDown
                className="fs-4 text-dark"
                style={{ cursor: "pointer" }}
                onClick={() =>
                  console.log(
                    "Chevron Down Clicked: showCreateOptions is false"
                  )
                }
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
              to={`/${orgName}/dashboard/settings/workspace/create-workspace`}
            >
              <li
                className="py-2 px-3 text-dark"
                style={{ cursor: "pointer" }}
                onClick={() => console.log("Create Firm option clicked")}
              >
                {/* <Link */}
                {/* //               to={{
//                 pathname: `/${orgName}/dashboard/firm/add-firm`,
//                 state: { showFirm, orgName },
//               }}
//             >
//               <li className="py-2 px-3 text-dark" style={{ cursor: "pointer" }}> */}
                Create Workspace
              </li>
            </Link>
            {/* <Link to={`/${orgName}/dashboard/firm/deletedFirms`}>
              <li
                className="py-2 px-3 text-dark"
                style={{ cursor: "pointer" }}
                onClick={() => console.log("Create Firm option clicked")}
              > */}
            {/* <Link */}
            {/* //               to={{
//                 pathname: `/${orgName}/dashboard/firm/add-firm`,
//                 state: { showFirm, orgName },
//               }}
//             >
//               <li className="py-2 px-3 text-dark" style={{ cursor: "pointer" }}> */}
            {/* View deleted Firms
              </li>
            </Link> */}
            {/* <Link to="#">
              <li
                className="py-2 px-3 text-dark"
                onClick={() => {
                  setShowCreateProducts(true);
                  console.log("Create New Product option clicked");
                  console.log("Set showCreateProducts to true");
                }}
                style={{ cursor: "pointer" }}
              >
                Create New Product
              </li>
            </Link> */}
          </ul>
        ) : (
          console.log("Dropdown menu is hidden: showCreateOptions is false")
        )}
      </div>
    );
  };

  return (
    <>
      <SubHeader title="Workspaces" />
      <div className="">
        <div
          className="d-flex text-dark"
          style={{
            marginTop: screenWidth >= 1200 ? "-2%" : "-3%",
            flexDirection: "row",
            overflowY: "hidden",
          }}
        >
          {/* <Row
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
                  {singleFirm.logo ? (
                    <img
                      src={singleFirm.logo}
                      alt="firm"
                      height="70rem"
                      width="70rem"
                      style={{ borderRadius: "50%" }}
                    />
                  ) : (
                    <CgProfile
                      className="text-secondary"
                      style={{ height: "25%", width: "25%" }}
                    />
                  )}
                </Col>
                <Col
                  className="my-2 text-dark text-center"
                  style={{
                    fontWeight: "550",
                    fontSize: "1rem",
                    textTransform: "uppercase",
                  }}
                >
                  {singleFirm === undefined || singleFirm.name === undefined
                    ? ""
                    : singleFirm.name}
                </Col>
              </Row>
            </Col>
            
            
            {/*single workspacedata card*/}
          {console.log("Selected Workspace Data:", selectedWorkspace)};
          <Row
            className="w-25 rounded mx-2"
            style={{ height: "100%", marginRight: "10%", fontSize: "0.8rem" }}
          >
            <Col sm={12} className="mt-2 rounded bg-white">
              <Row className="py-2">
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  About Workspace
                </h5>
              </Row>

              {!selectedWorkspace ? (
                <div className="text-danger p-2">No workspace selected</div>
              ) : (
                <>
                  {/* Name */}
                  <Row className="py-1">
                    <Col md={4} sm={12}>
                      <div style={{ fontWeight: "550" }}>Name:</div>
                    </Col>
                    <Col>{selectedWorkspace.name || "N/A"}</Col>
                  </Row>

                  {/* Description */}
                  <Row className="py-1">
                    <Col md={4} sm={12}>
                      <div style={{ fontWeight: "550" }}>Description:</div>
                    </Col>
                    <Col>{selectedWorkspace.description || "N/A"}</Col>
                  </Row>

                  {/* Visibility */}
                  <Row className="py-1">
                    <Col md={4} sm={12}>
                      <div style={{ fontWeight: "550" }}>Visibility:</div>
                    </Col>
                    <Col>{selectedWorkspace.visibility || "N/A"}</Col>
                  </Row>

                  {/* Type */}
                  <Row className="py-1">
                    <Col md={4} sm={12}>
                      <div style={{ fontWeight: "550" }}>Type:</div>
                    </Col>
                    <Col>{selectedWorkspace.type || "N/A"}</Col>
                  </Row>

                  {/* Invite Code */}
                  <Row className="py-1">
                    <Col md={4} sm={12}>
                      <div style={{ fontWeight: "550" }}>Invite Code:</div>
                    </Col>
                    <Col>{selectedWorkspace.inviteCode || "N/A"}</Col>
                  </Row>

                  {/* Created At */}
                  <Row className="py-1">
                    <Col md={4} sm={12}>
                      <div style={{ fontWeight: "550" }}>Created At:</div>
                    </Col>
                    <Col>
                      {selectedWorkspace.createdAt
                        ? new Date(selectedWorkspace.createdAt).toLocaleString()
                        : "N/A"}
                    </Col>
                  </Row>
                </>
              )}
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
                    className="h-20 text-primary fw-bold"
                    style={{ borderBottom: "1px solid #a09fa3" }}
                  >
                    <th
                      className="fw-bold"
                      style={{ fontSize: "0.9rem", cursor: "pointer" }}
                    >
                      <IoRadioButtonOn style={{ color: "blue" }} />
                    </th>

                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
                      Name
                    </th>
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
                      Description
                    </th>
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
                      Visibility
                    </th>
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}>
                      Created At
                    </th>
                    <th
                      className="fw-bold text-end"
                      style={{ fontSize: "0.9rem" }}
                    >
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {details
                    .slice(pagination.start, pagination.end)
                    .map((data, index) => (
                      <tr
                        key={index}
                        style={{ borderBottom: "1px solid rgb(227 227 227)" }}
                      >
                        <td className="py-3">
                          <Form.Check.Input
                            type="radio"
                            name="radiobtn"
                            value={data._id}
                            onChange={() => {
                              console.log(
                                "Radio clicked. Workspace ID:",
                                data._id
                              );
                              console.log("Full workspace data:", data);
                              console.log("Setting selected workspace");

                              handleRadio(data._id); // your existing logic
                              setSelectedWorkspace(data); // sets workspace for 'About Workspace'
                            }}
                            defaultChecked={index === 0}
                            style={{ cursor: "pointer" }}
                          />
                        </td>

                        <td
                          className="py-3 text-dark"
                          onClick={() => getDetails(data._id)}
                        >
                          {data.name}
                        </td>
                        <td className="py-3 text-muted">
                          {data.description || "—"}
                        </td>
                        <td className="py-3 text-muted">{data.visibility}</td>
                        <td className="py-3 text-muted">
                          {new Date(data.createdAt).toLocaleDateString()}
                        </td>
                        <td className="py-3 text-end">
                          <div className="flex align-items-end list-user-action">
                            <Tooltip title="Edit" key="edit">
                              <span
                                onClick={() => handleEditWorkspace(data)}
                                style={{ cursor: "pointer" }}
                              >
                                <HiOutlinePencilAlt
                                  className="text-success"
                                  style={{ fontSize: "0.9rem" }}
                                />
                              </span>
                            </Tooltip>

                            {/* <Tooltip title="View" key={`view-${data._id}`}>
                              <Link
                                to={`/${orgName}/dashboard/workspace/about-workspace/${data._id}`}
                              >
                                <FiEye
                                  id="viewWorkSpace"
                                  className="text-primary mx-2"
                                  style={{
                                    fontSize: "1.1rem",
                                    cursor: "pointer",
                                  }}
                                />
                              </Link>
                            </Tooltip> */} {/*view ws not visible for now*/}
                            {/*changed key for delete and view*/}
                            <Tooltip title="Delete" key={`delete-${data._id}`}>
                              <Link to="#">
                                <MdDeleteOutline
                                  id="delete"
                                  className="text-danger"
                                  onClick={() => {
                                    setSelectedWorkspace(data); // <- store workspace info
                                    setShowDelete(true); // <- open modal
                                  }}
                                  style={{
                                    fontSize: "1.1rem",
                                    cursor: "pointer",
                                  }}
                                />
                              </Link>
                            </Tooltip>
                          </div>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
              {/*change table to fetch data of workspaces}

              {/* Show message if no data */}
              {details.length === 0 && (
                <div className="mt-5 fs-4 text-center text-secondary">
                  No Workspaces To Show
                </div>
              )}
            </div>
            <div className="my-5">
              <Pagination
                showPerPage={showPerPage}
                onPaginationChange={onPaginationChange}
                total={details.length}
              />
            </div>
          </Row>
          <ActivityBar
            options={firmOptions}
            allRecentActivities={allRecentActivities}
          />
        </div>
        {/* <CreateProducts
          allFirms={details}
          showCreateProducts={showCreateProducts}
          setShowCreateProducts={setShowCreateProducts}
          firmTaxes={firmTaxes}
          firmId={firmid}
        /> */}
        <About
          taxes={firmTaxes}
          title="About Firm"
          name={singleFirm.name}
          phone={singleFirm.phone}
          email={singleFirm.email}
          address={firmAdd}
          showAbout={showAbout}
          setShowAbout={setShowAbout}
        />
        <Modal centered show={showDelete} onHide={() => setShowDelete(false)}>
          <Modal.Body className="my-2">
            <Row className="mb-2 ms-1">
              <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
                Delete Workspace
              </Col>
              <Col sm={12} className="text-secondary text-center px-2 m-0 p-0">
                You want to delete the workspace ?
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
        {showEditModal && selectedWorkspace && (
          <UpdateWorkspaceModal
            show={showEditModal}
            workspace={selectedWorkspace}
            onClose={() => setShowEditModal(false)}
            onUpdateSuccess={handleUpdateSuccess}
          />
        )}
      </div>
      {loader}
    </>
  );
};

export default WorkSpaceList;
// import React, { useState, useEffect } from "react";
// import { useHistory } from "react-router-dom";
// import { Table, Spinner, Alert, Button } from "react-bootstrap";
// import { getAllFirms } from "../Hook/firmHooks";

// const FirmList = () => {
//   const history = useHistory();
//   const [allFirms, setAllFirms] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [orgName, setOrgName] = useState(null);

//   useEffect(() => {
//     const orgNameFromStorage = localStorage.getItem("orgName");
//     if (!orgNameFromStorage) {
//       setError("Organization name is not available in local storage.");
//       setLoading(false);
//       return;
//     }

//     setOrgName(orgNameFromStorage);
//     console.log("Type of setAllFirms before API call:", typeof setAllFirms); // Should log "function"

//     getAllFirms(setAllFirms)
//       .then(() => setLoading(false))
//       .catch((err) => {
//         console.error("Error fetching firms:", err);
//         setError(err.message || "Failed to fetch firms.");
//         setLoading(false);
//       });
//   }, []);

//   const handleViewDetails = (firmId) => {
//     if (!orgName) {
//       console.error("orgName is not available.");
//       return;
//     }
//     history.push(`/${orgName}/dashboard/firm/about-firm/${firmId}`);
//   };

//   return (
//     <div>
//       <h2>Firm List</h2>
//       {loading && (
//         <div className="text-center">
//           <Spinner animation="border" />
//           <p>Loading firms...</p>
//         </div>
//       )}
//       {error && <Alert variant="danger">{typeof error === "string" ? error : JSON.stringify(error)}</Alert>}
//       {!loading && !error && allFirms.length === 0 && (
//         <p>No firms found. Add a new firm to get started.</p>
//       )}
//       {!loading && !error && allFirms.length > 0 && (
//         <Table striped bordered hover>
//           <thead>
//             <tr>
//               <th>#</th>
//               <th>Firm Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Invoice Prefix</th>
//               <th>State</th>
//               <th>Country</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {allFirms.map((firm, index) => (
//               <tr key={firm._id}>
//                 <td>{index + 1}</td>
//                 <td>{firm.FirmName}</td> {/*FirmName in response instead of name*/}
//                 <td>{firm.email}</td>
//                 <td>{firm.phone}</td>
//                 <td>{firm.invoicePrefix}</td>
//                 <td>{firm.add?.state || "N/A"}</td>
//                 <td>{firm.add?.country || "N/A"}</td>
//                 <td>
//                   <Button
//                     variant="info"
//                     onClick={() => handleViewDetails(firm._id)}
//                   >
//                     View Details
//                   </Button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </Table>
//       )}
//     </div>
//   );
// };

// export default FirmList;
