import React, { useState, useEffect } from "react";
import { Col, Row, Modal, Form } from "react-bootstrap";
import { API } from "../../../../../backend";
import { Link } from "react-router-dom";
import Pagination from "../../pagination/pagination";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { IoRadioButtonOn } from "react-icons/io5";
import { FiEye } from "react-icons/fi";
import { MdDeleteOutline } from "react-icons/md";
import { HiOutlinePencilAlt } from "react-icons/hi";
import EditRoleModal from "./EditRoleModal";
import CryptoJS from "crypto-js";

import { Tooltip } from "@mui/material";
import About from "../../client/about";
import SubHeader from "../../../../../components/partials/dashboard/HeaderStyle/sub-header";

import ActivityBar from "../../../../../components/partials/components/activitybar";
import { getAllRolesNPermissions } from "../../Hook/rolsNpermissionhooks";
import { CgProfile } from "react-icons/cg";
import { toast } from "react-hot-toast";
import { deleteRole } from "../../Hook/rolsNpermissionhooks";
import {
  ErrorToast,
  SuccessToast,
  WarningToast,
} from "../../../components/toast";

import { useHistory } from "react-router-dom";
import FirmListTable from "../../firm/components/FirmListTable";
import useFullPageLoader from "../../Hook/useFullPageLoader";
import { getRecentActivities } from "../../Hook/recentActivityHooks";

const RoleList = () => {
  const history = useHistory();
  const [roles, setRoles] = useState([]);
  const [selectedRole, setSelectedRole] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState(null);

  const [allRecentActivities, setAllRecetActivities] = useState([]);

  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const [showAbout, setShowAbout] = useState(false);

  const [showCreateOptions, setShowCreateOptions] = useState(false);

  const [loader, hideLoader, showLoader] = useFullPageLoader();
  const [loading, setLoading] = useState(false);
  // const [showFirm, setShowFirm] = useState(false); //state to toggle view of add firm modal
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
  useEffect(() => {
    fetchRoles();
  }, []);
  // 🔐 Decrypt AES-256-CBC encrypted permissions

  // 🔐 Must match backend key
  const secretKey = "ec586817693dec32ff183b006ffaf05c";

  



const decryptData = (encryptedDataHex, ivHex) => {
  try {
    console.log("🚀 Starting decryption process...");

    if (!secretKey || typeof secretKey !== "string" || secretKey.length !== 32) {
      throw new Error("Invalid or missing 32-byte secret key.");
    }

    // Match backend (Buffer-like raw string)
    const key = CryptoJS.enc.Latin1.parse(secretKey);
    console.log("🔑 Key sigBytes:", key.sigBytes); // should be 32

    if (!ivHex || typeof ivHex !== "string" || ivHex.length !== 32) {
      throw new Error("IV must be a 32-character hex string.");
    }
    const iv = CryptoJS.enc.Hex.parse(ivHex);
    console.log("🧊 IV sigBytes:", iv.sigBytes); // should be 16

    const encryptedCiphertext = CryptoJS.enc.Hex.parse(encryptedDataHex);
    const encrypted = { ciphertext: encryptedCiphertext };
    console.log("📦 Encrypted object:", encrypted);

    const decrypted = CryptoJS.AES.decrypt(encrypted, key, {
      iv,
      mode: CryptoJS.mode.CBC,
      padding: CryptoJS.pad.Pkcs7,
    });

    console.log("🔓 Decrypted WordArray:", decrypted);
    const plaintext = decrypted.toString(CryptoJS.enc.Utf8);
    console.log("✅ Decrypted plaintext:", plaintext);

    return JSON.parse(plaintext);
  } catch (error) {
    console.error("❌ Decryption failed:", error.message);
    return null;
  }
};


  const fetchRoles = async () => {
    showLoader();

    try {
      const response = await getAllRolesNPermissions();
      const encrypted = response?.data?.permissions;
      console.log("encrypt",encrypted);
      console.log("iv", response?.data?.iv)
      

      // Call decryptPermissions with 2 args (IV is also used as key)
      const roleList = await decryptData(encrypted,response.data.iv);

      console.log(roleList, "rolesss");
      setRoles(roleList);
      localStorage.setItem("allRoles", JSON.stringify(roleList));
      console.log("Roles fetched and decrypted:", roleList);
    } catch (error) {
      console.error("Error fetching roles:", error);
      ErrorToast("Failed to fetch roles");
      setRoles([]);
    } finally {
      setLoading(false);
      hideLoader();
    }
  };

  const handleRadio = (role) => {
    setSelectedRole(role);
    if (role === "Custom") {
      window.location.href = `/${orgName}/dashboard/settings/roles/roles`;
    }
  };

  const getAllRecentActivities = () => {
    //   getRecentActivities("role")
    //     .then((response) => {
    //       response.status === 200
    //         ? setAllRecetActivities(response?.data?.data)
    //         : setAllRecetActivities([]);
    //     })
    //     .catch(() => setAllRecetActivities([]));
  };

  useEffect(() => {
    getAllRecentActivities();
  }, []);

  //   const getData = async (id) => {
  //     getFirmById(id)
  //       .then((response) => {
  //         if (response.status === 200) {
  //           setSingleFirm(response.data.data[0]);
  //           setFirmAdd(response.data.data[0].add);
  //           setFirmDetails({
  //             name:
  //               response.data.data[0].registeredFirmName === undefined ||
  //               response.data.data[0].registeredFirmName === ""
  //                 ? response.data.data[0].name
  //                 : response.data.data[0].registeredFirmName,
  //             phone: response.data.data[0].phone,
  //             taxId: response.data.data[0].gst_no,
  //             email: response.data.data[0].email,
  //             address: response.data.data[0].add,
  //             logo: response.data.data[0].logo,
  //             firmID: response.data.data[0]._id,
  //           });
  //         } else {
  //           setSingleFirm({});
  //           setFirmAdd({});
  //           setFirmDetails({});
  //         }
  //       })
  //       .catch(() => {
  //         setSingleFirm({});
  //         setFirmAdd({});
  //         setFirmDetails({});
  //       });

  //     // getFirmTaxes();
  //   };

  //   const handleDeleteClient = (e) => {
  //     setFirmId(e);
  //     setShowDelete(true);
  //   };

  // const getSingleFirmDetails = (firmId) => {
  //   getFirmById(firmId).then((response) => {

  //   });
  // };

  const [firmName, setFirmName] = useState("");

  //   useEffect(() => {
  //     getFirmById(firmid)
  //       .then((response) => {
  //         response.status === 200
  //           ? response?.data?.data[0]?.registeredFirmName
  //             ? setFirmName(response?.data?.data[0]?.registeredFirmName)
  //             : setFirmName(response?.data?.data[0]?.name)
  //           : setFirmName("");
  //       })
  //       .catch(() => setFirmName(""));
  //   }, [firmid]);

  // let firmName = '';
  const handleDeleteRole = async (role) => {
    try {
      const response = await deleteRole(role._id);
      if (response.status === 200) {
        SuccessToast("Role deleted");
        setShowDelete(false);
        fetchRoles(); // Refresh list or refetch roles
      } else {
        ErrorToast("Unable to delete the role");
      }
    } catch (err) {
      WarningToast(err?.response?.data?.message || "Something went wrong");
      setShowDelete(false);
    }
  };

  const handleDeletedFirms = () => {
    history.push(`/${orgName}/dashboard/firm/deletedFirms`);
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
  //   useEffect(() => {
  //     const handleResize = () => setScreenWidth(window.innerWidth);

  //     // Add event listener for window resize
  //     window.addEventListener("resize", handleResize);

  //     // Fetch firms and then call handleRadio
  //     getAllFirms((firms) => {
  //       console.log("Firms fetched:", firms);

  //       if (firms?.length > 0) {
  //         const updatedFirms = firms.map((firm, index) => ({
  //           ...firm,
  //           key: firm._id || `firm-${index}`,
  //         }));
  //         console.log("Updated firms:", updatedFirms);

  //         setDetails(updatedFirms); // Update the details with fetched firms

  //         // Set data for the first firm by default
  //         console.log("Default firm ID on page load:", updatedFirms[0]._id);
  //         handleRadio(updatedFirms[0]._id);
  //       } else {
  //         console.log("No firms available.");
  //         setDetails([]); // Fallback to an empty array
  //       }
  //     });

  //     // Cleanup on component unmount
  //     return () => {
  //       window.removeEventListener("resize", handleResize);
  //     };
  //   }, []); // No change in the dependency array

  const onPaginationChange = (start, end) => {
    setPagination({ start: start, end: end });
  };

  //   const handleRadio = async (firmId) => {
  //     // try {
  //     //   const response = await getFirmById(firmId); // API call
  //     //   if (response.status === 200 && response.data.data) {
  //     //     const firmData = response.data.data;
  //     //     console.log("Firm data fetched successfully:", firmData);
  //     //     setSingleFirm({
  //     //       phone: firmData.phone,
  //     //       email: firmData.email,
  //     //       address1: firmData.add?.address1 || "",
  //     //       address2: firmData.add?.address2 || "",
  //     //       city: firmData.add?.city || "",
  //     //       state: firmData.add?.state || "",
  //     //       country: firmData.add?.country || "",
  //     //       pinCode: firmData.add?.pinCode || "",de
  //     //     });
  //     //   }
  //     // } catch (error) {
  //     //   console.error("Error fetching firm details:", error);
  //     // }
  //   };
  //fetched single firm data in handle radio

  //   const handleShowAbout = (firmId) => {
  //     setShowAbout(true);
  //     handleRadio(firmId);
  //   };
  //   console.log('Debug in SourceComponent:', {
  //     showFirm,
  //     orgName,
  //     destinationPath: `/${orgName}/dashboard/firm/add-firm`,
  //   });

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
            <Link to={`/${orgName}/dashboard/settings/roles/roles`}>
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
                Create Custom Role
              </li>
            </Link>
            <Link to={`/${orgName}/dashboard/firm/deletedFirms`}>
              {/* <li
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
              {/* View deleted Firms */}
              {/* </li> */}
            </Link>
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
      <SubHeader title="Roles" />
      <div className="">
        <div
          className="d-flex text-dark"
          style={{
            marginTop: screenWidth >= 1200 ? "-2%" : "-3%",
            flexDirection: "row",
          }}
        >
          <Row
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
              {/* <Row>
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
              </Row> */}
            </Col>
            {/*single firm data card*/}
            <Col sm={12} className="mt-2 rounded bg-white">
              <Row className="py-2">
                <h5 className="text-primary" style={{ fontWeight: "550" }}>
                  Contact
                </h5>
              </Row>

              {/* Phone
              <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Phone: </div>
                </Col>
                <Col>{singleFirm?.phone || "N/A"}</Col>
              </Row>

              {/* Email */}
              {/* <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Email: </div>
                </Col>
                <Col>{singleFirm?.email || "N/A"}</Col>
              </Row> */}

              {/* Address */}
              {/* <Row className="py-1">
                <Col md={3} sm={12}>
                  <div style={{ fontWeight: "550" }}>Address: </div>
                </Col>
                <Col sm>
                  <p className="m-0 p-0">
                    {singleFirm?.address1 ? `${singleFirm.address1}, ` : ""}
                  </p>
                  <p className="m-0 p-0">
                    {singleFirm?.address2 ? `${singleFirm.address2}, ` : ""}
                  </p>
                  <p className="m-0 p-0">
                    {singleFirm?.city ||
                    singleFirm?.state ||
                    singleFirm?.country ||
                    singleFirm?.pinCode
                      ? `${singleFirm?.city || ""}${
                          singleFirm?.city ? ", " : ""
                        }` +
                        `${singleFirm?.state || ""}${
                          singleFirm?.state ? ", " : ""
                        }` +
                        `${singleFirm?.country || ""}${
                          singleFirm?.country ? ", " : ""
                        }` +
                        `${singleFirm?.pinCode || ""}`
                      : "N/A"}
                  </p>
                </Col>
              </Row> */}
            </Col>
            {/*fetched single firm data in the card*/}
            {/* <div className="bd-example" style={{ margin: "20px 0" }}>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleDeletedFirms}
                style={{ padding: "10px 20px" }}
              >
                View all deleted firms
              </button>
            </div> */}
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
              <table className="table" style={{ width: "100%" }}>
                <thead>
                  <tr
                    className="h-20 text-primary fw-bold"
                    style={{ borderBottom: "1px solid #a09fa3" }}
                  >
                    <th style={{ fontSize: "0.9rem" }}>
                      <IoRadioButtonOn style={{ color: "blue" }} />
                    </th>
                    <th style={{ fontSize: "0.9rem" }}>Name</th>
                    <th style={{ fontSize: "0.9rem" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {roles
                    .filter((role) => role.isCustom)
                    .map((role, index) => (
                      <tr
                        key={index}
                        style={{ borderBottom: "1px solid #e3e3e3" }}
                      >
                        <td className="py-3">
                          <Form.Check.Input
                            type="radio"
                            name="roleRadio"
                            value={role.name}
                            onChange={() => handleRadio(role)}
                            checked={selectedRole?.name === role.name}
                            style={{ cursor: "pointer" }}
                          />
                        </td>
                        <td className="py-3 text-dark text-capitalize">
                          {role.name}
                        </td>
                        <td className="py-3">
                          <Tooltip title="Edit">
                            <span
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                setSelectedRole(role);
                                setShowModal(true);
                              }}
                            >
                              <HiOutlinePencilAlt className="text-success fs-4" />
                            </span>
                          </Tooltip>
                          <Tooltip title="Delete">
                            <span
                              style={{ cursor: "pointer" }}
                              onClick={() => {
                                setSelectedRole(role);
                                setRoleToDelete(role);
                                setShowDelete(true);
                              }}
                            >
                              <MdDeleteOutline className="text-danger fs-4" />
                            </span>
                          </Tooltip>
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>

              {!loading && roles.length === 0 && (
                <div className="mt-5 fs-5 text-center text-secondary">
                  No Roles To Show
                </div>
              )}
            </div>
            <div className="my-5">
              <Pagination
                showPerPage={showPerPage}
                onPaginationChange={onPaginationChange}
                total={roles.length}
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
        {/* <About
          taxes={firmTaxes}
          title="About Firm"
          name={singleFirm.name}
          phone={singleFirm.phone}
          email={singleFirm.email}
          address={firmAdd}
          showAbout={showAbout}
          setShowAbout={setShowAbout}
        /> */}
        <EditRoleModal
          show={showModal}
          onClose={() => setShowModal(false)}
          roleData={selectedRole}
          roles={roles}
          onSave={fetchRoles}
        />

        <Modal centered show={showDelete} onHide={() => setShowDelete(false)}>
          <Modal.Body className="my-2">
            <Row className="mb-2 ms-1">
              <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
                Delete Role
              </Col>
              <Col sm={12} className="text-secondary text-center px-2 m-0 p-0">
                Are you sure you want to delete the role{" "}
                <b>{roleToDelete?.name}</b>?
              </Col>
            </Row>
            <div className="ms-2 w-100 d-flex justify-content-center align-items-center">
              <div
                className="py-1 px-5 me-2 bg-danger text-white text-center border border-danger"
                onClick={() => handleDeleteRole(roleToDelete)}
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
        {/* {loader} */}
      </div>
    </>
  );
};

export default RoleList;
