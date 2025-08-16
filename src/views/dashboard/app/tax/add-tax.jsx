import React, { useEffect, useState } from "react";
import { useHistory } from "react-router-dom";
import { Col, Form, Row } from "react-bootstrap";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import { SuccessToast } from "../../components/toast";
import axios from "axios";
import { FiEye } from "react-icons/fi";
import { getAllOrgTaxes } from "../Hook/taxHooks";
import { API } from "../../../../backend";
import ActivityBar from "../../../../components/partials/components/activitybar";
import Pagination from "../pagination/pagination";
import AddtaxModal from "./addTax-modal";
import { Tooltip } from "@mui/material";
import useFullPageLoader from "../Hook/useFullPageLoader";
import { WarningToast } from "../../components/toast";
import { getAllInvoices } from "../Hook/invoiceHooks";
import { Link } from "react-router-dom";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import { FiEdit } from "react-icons/fi";
import UpdateTaxModal from "./components/UpdateTax";
import { updateTax } from "../Hook/taxHooks";
const orgId = localStorage.getItem("orgID");

const Addtax = () => {
  const [allDataofOrgTaxes, setAllDataofOrgTaxes] = useState([]);
  const [firmDetails, setFirmDetails] = useState({});
  const [taxDetails, setTaxDetails] = useState([]);
  const [singleTaxDetails, setSingleTaxDetails] = useState([]);
  const [showAdd, setShowAdd] = useState(false);
  const [invoiceData, setInvoiceData] = useState([]);
  const [collectedGlobaleTax, setCollectedGlobaleTax] = useState(0);
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const [loader, showLoader, hideLoader] = useFullPageLoader();
  const [showCreateProducts, setShowCreateProducts] = useState(false);
  const [showCreateOptions, setShowCreateOptions] = useState(false);
  const showPerPage = 10;
  const breakPoint = 970;
  const [pagination, setPagination] = useState({
    start: 0,
    end: showPerPage,
  });

  const orgName = localStorage.getItem("orgName");
  const history = useHistory();
  const [showModal, setShowModal] = useState(false);
  const [selectedTax, setSelectedTax] = useState(null);

  const alltaxes = () => {
    showLoader();
    getAllOrgTaxes()
      .then((response) => {
        if (response.status === 200) {
          setAllDataofOrgTaxes(response.data.data);
          console.log("All  org Taxes Data: ", response.data.data);
          hideLoader();
        } else {
          setAllDataofOrgTaxes([]);
          hideLoader();
        }
      })
      .catch((err) => {
        err?.response?.data?.message &&
          WarningToast(err?.response?.data?.message);
        setAllDataofOrgTaxes([]);
        hideLoader();
      });
  };

  const allInvoicesList = async () => {
    getAllInvoices()
      .then((response) => {
        if (response.status === 200) {
          setInvoiceData(response?.data?.data);
        } else {
          setInvoiceData([]);
        }
      })
      .catch(() => {
        setInvoiceData([]);
      });
  };

  useEffect(() => {
    alltaxes();
  }, []);

  useEffect(() => {
    allInvoicesList();
  }, []);

  // useEffect(() => {
  //   sessionStorage.setItem('mainId', mainId);
  //   sessionStorage.setItem('taxId', taxId);
  // }, [mainId, taxId]);

  useEffect(() => {
    const handleResize = setScreenWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  });

  // useEffect(() => {
  //   GetSingleFirmDetails(mainId, taxId)
  // }, [allDataofOrgTaxes]);

  const onPaginationChange = (start, end) => {
    setPagination({ start: start, end: end });
  };

  const taxOptions = () => {
    return <></>;
  };

  const handleShowDetails = (value, index, taxRates) => {
    sessionStorage.setItem("mainId", parseInt(value));
    sessionStorage.setItem("taxId", parseInt(index));
    console.log("Selected Tax Index and value: ", index, value);
    history.push(`/${orgName}/dashboard/tax/tax-details/${value}`);
  };

  const GetSingleFirmDetails = (value, taxIndex) => {
    console.log(
      "Function called with: value =",
      value,
      ", taxIndex =",
      taxIndex
    );

    const selectedIndex = value !== undefined ? value : 0;

    const selectedData = allDataofOrgTaxes.filter(
      (_, index) => index === selectedIndex
    );

    // Logging allDataofOrgTaxes data at that index
    console.log("Selected Data at index:", selectedIndex, selectedData);

    selectedData.map((data) => {
      console.log("Setting Firm Details to:", data.firmId);
      setFirmDetails(data.firmId);

      console.log("Setting Tax Details to:", data.taxRates);
      setTaxDetails(data.taxRates);
    });

    const newArr = [];
    selectedData.map((data) => {
      console.log("Pushing taxRates to newArr:", data.taxRates);
      newArr.push(data.taxRates);
    });

    setTimeout(() => {
      const singleTax = newArr[0]?.filter((_, id) => id === taxIndex);
      console.log("Filtered Single Tax Detail (for setting):", singleTax?.[0]);
      singleTax?.map((data) => setSingleTaxDetails(data));
    }, 100);

    const testArr = [];
    setTimeout(() => {
      const singleTax = newArr[0]?.filter((_, id) => id === taxIndex);
      console.log(
        "Filtered Single Tax Detail (for testArr push):",
        singleTax?.[0]
      );
      singleTax?.map((data) => testArr.push(data));

      const totalPaid = invoiceData.filter(
        (data) => data.status === "Paid" || data.status === "Partial Paid"
      );
      console.log("Filtered Paid/Partial Paid Invoices:", totalPaid);

      const subtotal = totalPaid.reduce(
        (prev, curr) => prev + parseFloat(curr.total),
        0
      );
      console.log("Subtotal of Paid Invoices:", subtotal);

      if (testArr[0]) {
        const taxPercentage = Object.values(testArr[0])[0];
        const calculatedTax = (taxPercentage / 100) * subtotal;
        console.log("Calculated Collected Global Tax:", calculatedTax);
        setCollectedGlobaleTax(calculatedTax);
      } else {
        console.warn("No tax data found for calculating collected global tax.");
      }
    }, 100);
  };

  const options = () => {
    console.log("firmOptions rendered");
    console.log("Current State of showCreateOptions:", showCreateOptions);
    console.log("orgName:", orgName);

  };
  // Function to handle the update action
  const handleUpdateTax = (taxId, index) => {
    console.log(
      "handleUpdateTax called with taxId:",
      taxId,
      "and index:",
      index
    );
    console.log("Selected Tax ID:", taxId);
    console.log("All Data of Org Taxes:", allDataofOrgTaxes);
    console.log("Starting search for tax ID:", taxId);

    if (!allDataofOrgTaxes || !Array.isArray(allDataofOrgTaxes)) {
      console.log(
        "allDataofOrgTaxes is not an array or is undefined:",
        allDataofOrgTaxes
      );
    } else {
      console.log("allDataofOrgTaxes contains:", allDataofOrgTaxes);
    }

    // Flatten and process taxRates directly
    const taxRates = allDataofOrgTaxes?.flatMap((orgTax) => {
      console.log("Processing orgTax:", orgTax);
      return orgTax?.taxRates || []; // Access taxRates or return an empty array
    });

    if (!taxRates || taxRates.length === 0) {
      console.log("Flattened taxRates array is empty or undefined.");
    } else {
      console.log("Flattened taxRates array:", taxRates);
    }

    // Find the taxRate with the matching ID
    const tax =
      taxRates?.find((taxRate) => {
        console.log("Checking tax ID:", taxRate?._id);
        return taxRate?._id === taxId;
      }) || null;

    console.log("Result of the search:", tax ? tax : "No matching tax found.");

    setSelectedTax(tax); // Set the selected tax for the modal
    setShowModal(true); // Show the modal
  };

  const handleUpdate = async (newRate) => {
    if (!selectedTax) return;

    showLoader();

    try {
      const payload = {
        taxId: selectedTax._id,
        rate: newRate,
      };
      console.log("Updating Tax with payload:", payload);

      const response = await updateTax(payload);

      if (response.status === 200) {
        SuccessToast("Tax updated successfully!");

        // Refetch all taxes to update the UI
        const refreshedData = await getAllOrgTaxes();
        if (refreshedData.status === 200) {
          setAllDataofOrgTaxes(refreshedData.data.data);
        }

        setShowModal(false);
      } else {
        alert("Failed to update tax. Please try again.");
      }
    } catch (error) {
      console.error("Error updating tax:", error);
      alert("An error occurred while updating the tax.");
    } finally {
      // Ensure loader is visible long enough
      setTimeout(() => {
        hideLoader();
      }, 300); // delay for 300ms
    }
  };

  return (
    <div className="m-0 p-0">
      <SubHeader
        title="Taxes"
        btnTitle="Add Taxes"
        btnLink={() => setShowAdd(true)}
        setShowAdd={setShowAdd}
      />
      <div
        className="d-flex text-dark"
        style={{
          marginTop: screenWidth >= 1200 ? "-2%" : "-3%",
          flexDirection: "row",
        }}
      >
        <Row
          sm={3}
          className="w-25 rounded mx-2"
          style={{ height: "100%", marginRight: "10%", fontSize: "0.8rem" }}
        >
          <Col sm={12} className="bg-white rounded">
            <div>
              <Row className="py-2">
                <Col sm={8}>
                  <h5 className="text-primary" style={{ fontWeight: "550" }}>
                    Tax Details
                  </h5>
                </Col>
              </Row>
            </div>
            <div className="my-3">
              {firmDetails !== undefined && firmDetails !== null ? (
                <Row>
                  <Col style={{ fontWeight: 550 }} sm={5}>
                    Firm Name:
                  </Col>
                  <Col>{firmDetails?.FirmName || "Unnamed Firm"}</Col>
                </Row>
              ) : (
                <Row>
                  <Col style={{ fontWeight: 550 }} sm={5}>
                    Global Tax
                  </Col>
                </Row>
              )}

              {singleTaxDetails ? (
                <>
                  <Row className="my-2">
                    <Col style={{ fontWeight: 550 }} sm={5}>
                      Tax Name:
                    </Col>
                    <Col>{singleTaxDetails.name}</Col>
                  </Row>

                  <Row>
                    <Col style={{ fontWeight: 550 }} sm={5}>
                      Rate (%):
                    </Col>
                    <Col>{singleTaxDetails.rate}</Col>
                  </Row>

                  {/* <Row className="my-2">
                    <Col style={{ fontWeight: 550 }} sm={5}>
                      Collected Tax:
                    </Col>
                    <Col>₹ {collectedGlobaleTax.toFixed(2)}</Col>
                  </Row> */}
                </>
              ) : (
                <Row className="my-2">
                  <Col sm={12} className="text-muted">
                    No tax selected.
                  </Col>
                </Row>
              )}
            </div>
          </Col>  {/*fixed ax dtails in the about card*/}
        </Row>
        <Row
          sm={7}
          className={`h-100 mx-2 ps-3 mb-5`}
          style={{
            minWidth: screenWidth >= breakPoint ? "50%" : "50%",
            width: "70%",
            maxWidth: "80%",
          }}
        >
          <Row className="bg-white rounded">
            <hr />
            <div
              className="table-responsive mt-2"
              style={{ minHeight: "50vh" }}
            >
            
              <table
                className=""
                style={{ width: "100%", borderCollapse: "collapse" }}
              >
                <thead>
                  <tr
                    className="h-20 text-primary"
                    style={{ borderBottom: "1px solid #a09fa3" }}
                  >
                    <th className="fw-bold" style={{ fontSize: "0.9rem" }}></th>
                    <th
                      className="fw-bold text-start"
                      style={{ fontSize: "0.9rem" }}
                    >
                      Tax Name
                    </th>
                    <th
                      className="fw-bold text-center"
                      style={{ fontSize: "0.9rem" }}
                    >
                      Rate (%)
                    </th>
                    <th
                      className="fw-bold text-center"
                      style={{ fontSize: "0.9rem" }}
                    >
                      Status
                    </th>
                    <th
                      className="fw-bold text-center"
                      style={{ fontSize: "0.9rem" }}
                    >
                      Enabled/Disabled
                    </th>
                    <th
                      className="fw-bold text-center"
                      style={{ fontSize: "0.9rem" }}
                    >
                      View
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {allDataofOrgTaxes
                    .slice(pagination.start, pagination.end)
                    .map((data, value) => {
                      // If no taxRates, render a single row
                      if (!data.taxRates || data.taxRates.length === 0) {
                        return (
                          <tr
                            key={value}
                            style={{ borderBottom: "1px solid #c8c9ca" }}
                          >
                            <td className="py-2"></td>
                            <td className="py-2" style={{ fontSize: "0.8rem" }}>
                              N/A
                            </td>
                            <td
                              className="py-2 text-center"
                              style={{ fontSize: "0.8rem" }}
                            >
                              0
                            </td>
                            <td
                              className="py-2 text-center"
                              style={{ fontSize: "0.8rem" }}
                            >
                              N/A
                            </td>
                            <td
                              className="py-2 text-center"
                              style={{ fontSize: "0.8rem" }}
                            >
                              N/A
                            </td>
                            <td
                              className="py-2 text-center"
                              style={{ fontSize: "0.8rem" }}
                            >
                              N/A
                            </td>
                          </tr>
                        );
                      }

                      // If taxRates exist, render multiple rows
                      return data.taxRates.map((val, taxIndex) => (
                        <tr
                          key={`${value}-${taxIndex}`}
                          style={{ borderBottom: "1px solid #c8c9ca" }}
                        >
                          {/* Radio Buttons */}
                          <td className="py-2">
                            <Form.Check.Input
                              type="radio"
                              name="tax"
                              style={{ cursor: "pointer" }}
                              onChange={() =>
                                GetSingleFirmDetails(value, taxIndex)
                              }
                              defaultChecked={value === 0 && taxIndex === 0}
                            />
                          </td>

                          {/* Name Column */}
                          <td className="py-2" style={{ fontSize: "0.8rem" }}>
                            {val.name || "N/A"}
                          </td>

                          {/* Rate Column */}
                          <td
                            className="py-2 text-center"
                            style={{ fontSize: "0.8rem" }}
                          >
                            {val.rate || "0"}
                          </td>

                          {/* Status Column */}
                          <td
                            className="py-2 text-center"
                            style={{ fontSize: "0.8rem" }}
                          >
                            <span
                              className={`badge ${
                                data.isGlobal ? "bg-primary" : "bg-success"
                              }`}
                            >
                              {data.isGlobal ? "Global" : "Firm"}
                            </span>
                          </td>

                          {/* Enabled/Disabled Column */}
                          <td
                            className="py-2 text-center"
                            style={{ fontSize: "0.8rem" }}
                          >
                            <span
                              className={`badge ${
                                val.isEnabled ? "bg-success" : "bg-danger"
                              }`}
                            >
                              {val.isEnabled ? "Enabled" : "Disabled"}
                            </span>
                          </td>

                          {/* View Column */}
                          <td
                            className="py-2 text-center"
                            style={{ fontSize: "0.8rem" }}
                          >
                            <Tooltip title="View" key="view">
                              <span className="me-1">
                                <FiEye
                                  className="text-primary"
                                  onClick={() =>
                                    handleShowDetails(
                                      val._id,
                                      taxIndex,
                                      val.taxRates
                                    )
                                  }
                                  style={{
                                    fontSize: "1rem",
                                    cursor: "pointer",
                                  }}
                                />
                              </span>
                            </Tooltip>
                            <Tooltip title="Update" key="update">
                              <span>
                                <FiEdit
                                  className="text-primary"
                                  onClick={() =>
                                    handleUpdateTax(val._id, taxIndex)
                                  }
                                  style={{
                                    fontSize: "1rem",
                                    cursor: "pointer",
                                  }}
                                />
                              </span>
                            </Tooltip>
                          </td>
                        </tr>
                      ));
                    })}
                </tbody>
              </table>
              {/*fixed table css*/}
              {allDataofOrgTaxes.length === 0 && (
                <div className="mt-5 fs-4 text-center text-secondary">
                  No Taxes To Show
                </div>
              )}
            </div>
            <div className="my-5">
              <Pagination
                showPerPage={showPerPage}
                onPaginationChange={onPaginationChange}
                total={allDataofOrgTaxes.length}
              />
            </div>
          </Row>
        </Row>
        {/* <TaxDetails
          showDetails={showDetails} setShowDetails={setShowDetails} mainId={mainId} taxId={taxId} GetSingleFirmDetails={GetSingleFirmDetails}
          allDataofOrgTaxes={allDataofOrgTaxes} invoiceData={invoiceData}
        /> */}
        <AddtaxModal showAdd={showAdd} setShowAdd={setShowAdd} onTaxAdded={getAllOrgTaxes}/>
        <ActivityBar options={options} />
        {selectedTax && (
          <UpdateTaxModal
            show={showModal}
            handleClose={() => setShowModal(false)}
            taxDetails={selectedTax}
            handleUpdate={(updatedDetails) => handleUpdate(updatedDetails.rate)}
          /> //added handleUpdate prop to pass the new rate
          // Pass the selected tax details to the modal
        )}
      </div>
      {loader}
    </div>
  );
};

export default Addtax;
