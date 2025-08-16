import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Pagination, Row } from "react-bootstrap";
import { Col } from "react-bootstrap";
import {
  disableTax,
  enableTax,
  getAllOrgTaxes,
  getClientTax,
  getInvoiceByTax,
} from "../Hook/taxHooks";
import { FiEye } from "react-icons/fi";
import { Tooltip } from "@mui/material";
import { API } from "../../../../backend";
import axios from "axios";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import { BsChevronDown, BsChevronUp } from "react-icons/bs";
import Card from "../../../../components/Card";
import { HiOutlineReceiptTax } from "react-icons/hi";
import { FaRegClock } from "react-icons/fa";
import useFullPageLoader from "../Hook/useFullPageLoader";
import ActivityBar from "../../../../components/partials/components/activitybar";
import { getAllInvoices } from "../Hook/invoiceHooks";
import { FiFilter } from "react-icons/fi";
import { HiReceiptTax } from "react-icons/hi";
import {
  MdAccountTree,
  MdOutlineProductionQuantityLimits,
} from "react-icons/md";
import { useHistory } from "react-router-dom";
import { ErrorToast, WarningToast, SuccessToast } from "../../components/toast";
import { addRecentActivity } from "../Hook/recentActivityHooks";
import { deleteFirm } from "../Hook/firmHooks";
import { Modal } from "react-bootstrap";
import { useParams } from "react-router-dom";
const TaxDetails = () => {
  const [invoiceData, setInvoiceData] = useState([]);
  const history = useHistory();
  const { id } = useParams();
  console.log("taxid", id);
  console.log("taxid", { id });

  const [firmDetails, setFirmDetails] = useState({});
  const [allClients, setAllClients] = useState([]);
  const [allInvoices, setAllInvoices] = useState([]);
  const [taxDetails, setTaxDetails] = useState([]);
  const [singleTaxDetails, setSingleTaxDetails] = useState([]);
  const [collectedGlobaleTax, setCollectedGlobaleTax] = useState(0);
  const [pendingGlobalTax, setpendingGlobalTax] = useState(0);
  const [totalPendingCount, setTotalPendingcount] = useState(0);
  const [taxAmount, setTaxAmount] = useState([]);
  const [invoiceTaxId, setInvoiceTaxId] = useState([]);
  const [taxAmt, setTaxAmt] = useState("");
  const [taxName, settaxName] = useState({});
  const [showInvoice, setShowInvoice] = useState(true);
  const [showClient, setShowClient] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [singleFirm, setSingleFirm] = useState([]);
  const [showDelete, setShowDelete] = useState(false);
  const [showEnable, setShowEnable] = useState(false);
  // const { id } = useParams(); // this is taxRateId
  const [isTaxEnabled, setIsTaxEnabled] = useState(null); // initially unknown

  const [loader, showLoader, hideLoader] = useFullPageLoader();

  const intiData = Object.freeze({
    global: true,
    taxRates: [
      {
        GST: 10,
      },
    ],
  });
  const [allDataofOrgTaxes, setAllDataofOrgTaxes] = useState([intiData]);
  const showPerPage = 10;
  const [pagination, setPagination] = useState({
    start: 0,
    end: showPerPage,
  });

  const datetimeString = new Date();
  const dateObject = new Date(datetimeString);
  const orgId = localStorage.getItem("orgID");
  const orgName = localStorage.getItem("orgName");

  useEffect(() => {
    getAllOrgTaxes()
      .then((response) => {
        showLoader();
        if (response.status === 200) {
          setAllDataofOrgTaxes(response.data.data);
          hideLoader();
        } else {
          setAllDataofOrgTaxes([]);
          hideLoader();
        }
      })
      .catch(() => {
        setAllDataofOrgTaxes([]);
        hideLoader();
      });
  }, []);

  // useEffect(() => {
  //     getInvoiceByTax(invoiceTaxId).then((response) => {
  //         if (response.status === 200) {
  //             setAllInvoices(response.data.data);
  //         } else {
  //             setAllInvoices([]);
  //         }
  //     }).catch(() => {
  //         setAllInvoices([]);
  //     })
  // }, [invoiceTaxId]); //changed get invoice by tax to take tax rate id instead of amount , rate and orgid
  useEffect(() => {
    if (allDataofOrgTaxes.length > 0 && id) {
      let matchedTaxRate = null;

      allDataofOrgTaxes.forEach((taxObj) => {
        const found = taxObj.taxRates.find((rate) => rate._id === id);
        if (found) matchedTaxRate = found;
      });

      if (matchedTaxRate) {
        setIsTaxEnabled(matchedTaxRate.isEnabled);
      }
    }
  }, [allDataofOrgTaxes, id]);

  const allInvoicesList = async () => {
    // getAllInvoices()
    //   .then((response) => {
    //     if (response.status === 200) {
    //       setInvoiceData(response.data.data);
    //     } else {
    //       setInvoiceData("");
    //     }
    //   })
    //   .catch(() => {
    //     setInvoiceData("");
    //   });
  };

  useEffect(() => {
    allInvoicesList();
  }, []);

  useEffect(() => {
    setTaxAmount({
      orgId: orgId,
      tax: taxName,
    });
  }, [taxName]);

  useEffect(() => {
    setInvoiceTaxId({
      taxRateId: id,
    });
  }, [taxAmt]);
  useEffect(() => {
    let isMounted = true;

    if (invoiceTaxId) {
      getClientTax(invoiceTaxId)
        .then((response) => {
          if (isMounted) {
            if (response.status === 200) {
              setAllClients(response.data.data);
              SuccessToast("Invoices by client fetched");
            } else {
              setAllClients([]);
            }
          }
        })
        .catch((error) => {
          if (isMounted) {
            ErrorToast(error.message);
            setAllClients([]);
          }
        });
    }

    return () => {
      isMounted = false; // Cleanup on unmount
    };
  }, [invoiceTaxId]);
  //changed get client tax to take tax rate id instead of amount , rate and orgid

  useEffect(() => {
    let isMounted = true;

    if (invoiceTaxId) {
      getInvoiceByTax(invoiceTaxId)
        .then((response) => {
          if (isMounted) {
            if (response.status === 200) {
              setAllInvoices(response.data.data);
              SuccessToast("Invoices by tax fetched");
            } else {
              setAllInvoices([]);
            }
          }
        })
        .catch((error) => {
          if (isMounted) {
            ErrorToast(error.message);
            setAllInvoices([]);
          }
        });
    }

    return () => {
      isMounted = false; // Cleanup
    };
  }, [invoiceTaxId]);

  const value = sessionStorage.getItem("mainId");
  const taxIndex = sessionStorage.getItem("taxId");

  const GetSingleFirmDetails = (value, taxIndex) => {
    {
      value
        ? allDataofOrgTaxes
            .filter((data, index) => index === parseInt(value))
            .map((data) => setFirmDetails(data.firmId))
        : allDataofOrgTaxes
            .filter((data, index) => index === 0)
            .map((data) => setFirmDetails(data.firmId));
    }
    {
      value
        ? allDataofOrgTaxes
            .filter((data, index) => index === parseInt(value))
            .map((data) => setTaxDetails(data.taxRates))
        : allDataofOrgTaxes
            .filter((data, index) => index === 0)
            .map((data) => (data) => setTaxDetails(data.taxRates));
    }

    const newArr = [];

    allDataofOrgTaxes
      .filter((data, index) => index === parseInt(value))
      .map((data) => newArr.push(data.taxRates));
    setTimeout(() => {
      // newArr[0]
      //   .filter((data, id) => id === parseInt(taxIndex))
      //   .map((data) => setSingleTaxDetails(data));
    }, 100);

    console.log(newArr, allDataofOrgTaxes, "new");
    const testArr = [];
    setTimeout(() => {
      // newArr[0]
      //   .filter((data, id) => id === parseInt(taxIndex))
      //   .map((data) => testArr.push(data));
    }, 100);

    const totalPendig = invoiceData.filter((data) => data.status === "Pending");
    const totalPaid = invoiceData.filter(
      (data) => data.status === "Paid" || data.status === "Partial Paid"
    );

    const subtotal = totalPaid.reduce(
      (prev, curr) => prev + parseFloat(curr.total),
      0
    );
    const pendingSubTotal = totalPendig.reduce(
      (prev, curr) => prev + parseFloat(curr.total),
      0
    );

    setTotalPendingcount(totalPendig.length);

    setTimeout(() => {
      // setCollectedGlobaleTax((Object.values(testArr[0]) / 100) * subtotal);
      // setpendingGlobalTax((Object.values(testArr[0]) / 100) * pendingSubTotal);
    }, 100);
  };

  useEffect(() => {
    GetSingleFirmDetails(value, taxIndex);
  });

  const onPaginationChange = (start, end) => {
    setPagination({ start: start, end: end });
  };

  const handleShowInvoice = () => {
    setShowInvoice(!showInvoice);
    setShowClient(false);
  };

  const handleShowClients = () => {
    setShowClient(!showClient);
    setShowInvoice(false);
  };

  const summary = [
    {
      id: 1,
      amount: collectedGlobaleTax,
      title: "TAX COLLECTED",
      logo: <HiOutlineReceiptTax />,
      count: "",
      desc: "",
    },
    // {
    //     id: 2,
    //     amount: 200,
    //     title: "PAID",
    //     logo: <FiCheckSquare />,
    //     count: 2,
    //     desc: "Paid invoices"
    // },
    {
      id: 3,
      amount: pendingGlobalTax,
      title: "PENDING",
      logo: <FaRegClock />,
      count: totalPendingCount,
      desc: "Pending invoices",
    },
  ];
  const formattedDate = `${dateObject.getDate()}/${
    dateObject.getMonth() + 1
  }/${dateObject.getFullYear()}`;
  const formattedTime = dateObject.toLocaleTimeString();

  const taxOptions = () => {
    return (
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* <div className="mx-3 text-dark fs-5">Filters</div>
          <Row
            className="text-dark mx-3 py-2 ps-2 pe-3 my-2"
            onClick={() => setShowFilter(!showFilter)}
            style={{
              cursor: "pointer",
              border: "1px solid #c8c9ca",
              borderRadius: "5px",
            }}
          >
            {/* <Col sm>{selected === "All" ? "All" : `${selected}`}</Col> */}
        {/* <Col sm={1}>
              <Tooltip title="filter">
                <Link to="#">
                  <FiFilter className="text-dark fs-4" />
                </Link>
              </Tooltip>
            </Col>
          </Row> */}
        {/* {showFilter && (
            <ul
              className="m-0 ms-3 p-0 bg-white rounded"
              style={{
                width: "91%",
                zIndex: 9,
                listStyle: "none",
                position: "absolute",
                boxShadow: "0px 0px 10px #c8c9ca",
              }} */}
        {/* > */}
        {/* {filters.map((data, index) => (
                <li
                  onClick={() => handleFilter(data)}
                  className={`${
                    data === selected
                      ? " bg-primary border-primary text-white"
                      : "border-white text-dark"
                  } py-2 px-3 rounded`}
                  style={{ cursor: "pointer", borderBottom: "3px solid" }}
                  key={index}
                >
                  {data}
                </li>
              ))} */}
        {/* </ul> */}
        {/* )} */}
        {/* <Link to={`/${orgName}/dashboard/firm/add-invoice/${id}`}>
            <Row
              className="mx-3 text-white bg-primary py-2 ps-2 pe-3 my-2"
              style={{
                cursor: "pointer",
                border: "1px solid #c8c9ca",
                borderRadius: "5px",
              }}
            >
              <Col sm={9}>Disable tax</Col>
              <Col sm={1} className="text-end">
                <Tooltip title="Disable Tax">
                  <Link to="#" className="py-1 px-3 rounded  text-white me-2">
                    {/* <Description
                      style={{ fontSize: "1rem", cursor: "pointer" }}
                    /> */}
        {/* </Link>
                </Tooltip>
              </Col>
            </Row>
          </Link> */}
        {/* <Link to={`/${orgName}/dashboard/lead/add-lead/${firmId}`}>
            <Row
              className="mx-3 text-white bg-primary py-2 ps-2 pe-3 my-2"
              style={{
                cursor: "pointer",
                border: "1px solid #c8c9ca",
                borderRadius: "5px",
              }}
            >
              <Col sm={9}>Create Leads</Col>
              <Col sm={1} className="text-end">
                <Tooltip title="Create invoice">
                  <Link to="#" className="py-1 px-3 rounded  text-white me-2">
                    {/* <Description
                      style={{ fontSize: "1rem", cursor: "pointer" }}
                    /> */}
        {/* </Link> */}
        {/* </Tooltip>
              </Col>
            </Row> */}
        {/* </Link> */}

        {/* <Row
            className="mx-3 text-white bg-primary py-2 ps-2 pe-3 my-2"
            // onClick={() => setShowNewTax(true)}
            style={{
              cursor: "pointer",
              border: "1px solid #c8c9ca",
              borderRadius: "5px",
            }}
          >
            <Col sm={9}>Disable Taxe</Col>
            <Col sm={1} className="text-end">
              <Tooltip title="Disable Taxe">
                <Link to="#" className="py-1 px-3 rounded  text-white me-2">
                  <HiReceiptTax style={{ fontSize: "1rem", cursor: "pointer" }} />
                </Link>
              </Tooltip>
            </Col>
          </Row> */}
        <Row
          className={`text-white bg-danger mx-3 py-2 ps-2 pe-3 my-2 ${
            !isTaxEnabled ? "opacity-50" : ""
          }`}
          onClick={() => isTaxEnabled && setShowDelete(true)}
          style={{
            cursor: isTaxEnabled ? "pointer" : "not-allowed",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={12}>Disable Tax</Col>
        </Row>

        <Modal centered show={showDelete} onHide={() => setShowDelete(false)}>
          <Modal.Body className="my-2">
            <Row className="mb-2 ms-1">
              <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
                Disable tax
              </Col>
              <Col sm={12} className="text-secondary text-center px-2 m-0 p-0">
                You want to disable the tax ?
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
                onClick={() => handleDelete(id)}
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

        <Row
          className={`text-white bg-success mx-3 py-2 ps-2 pe-3 my-2 ${
            isTaxEnabled ? "opacity-50" : ""
          }`}
          onClick={() => !isTaxEnabled && setShowEnable(true)}
          style={{
            cursor: !isTaxEnabled ? "pointer" : "not-allowed",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={12}>Enable Tax</Col>
        </Row>

        <Modal centered show={showEnable} onHide={() => setShowEnable(false)}>
          <Modal.Body className="my-2">
            <Row className="mb-2 ms-1">
              <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">
                Enable tax
              </Col>
              <Col sm={12} className="text-secondary text-center px-2 m-0 p-0">
                You want to enable the tax ?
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
                className="py-1 px-5 me-2 bg-success text-white text-center text-p border border-danger"
                onClick={() => handleEnable(id)}
                style={{ borderRadius: "4px", cursor: "pointer" }}
              >
                Yes
              </div>
              <div
                className="bg-white text-primary py-1 px-5 border border-primary text-center"
                onClick={() => setShowEnable(false)}
                style={{ borderRadius: "5px", cursor: "pointer" }}
              >
                No
              </div>
            </div>
          </Modal.Body>
        </Modal>

        {/* <Row
            className="mx-3 text-white bg-primary py-2 ps-2 pe-3 my-2"
            // onClick={() => setShowCreateProducts(true)}
            style={{
              cursor: "pointer",
              border: "1px solid #c8c9ca",
              borderRadius: "5px",
            }} */}
        {/* > */}
        {/* <Col sm={9}>Create Product</Col>
            <Col sm={1} className="text-end">
              <Tooltip title="Create Product">
                <Link to="#" className="py-1 px-3 rounded  text-white me-2">
                  <MdOutlineProductionQuantityLimits
                    style={{ fontSize: "1rem", cursor: "pointer" }}
                  />
                </Link>
              </Tooltip>
            </Col> */}
        {/* </Row> */}

        {/* <Link to={`/${orgName}/dashboard/firm/edit-firm/${id}`}>
            <Row
              className="mx-3 text-white bg-primary py-2 ps-2 pe-3 my-2"
              style={{
                cursor: "pointer",
                border: "1px solid #c8c9ca",
                borderRadius: "5px",
              }}
            >
              {/* <Col sm={9}>Edit Firm</Col>
              <Col sm={1} className="text-end">
                <Tooltip title="Edit Firm">
                  <Link to="#" className="py-1 px-3 rounded  text-white me-2">
                    <HiOutlinePencilAlt
                      style={{ fontSize: "1rem", cursor: "pointer" }}
                    />
                  </Link>
                </Tooltip>
              </Col> */}
        {/* </Row> */}
        {/* </Link> */}

        {/* <Row
            className="bg-soft-secondary text-secondary mx-3 py-2 ps-2 pe-3 my-2"
            style={{
              cursor: "not-allowed",
              border: "1px solid #c8c9ca",
              borderRadius: "5px",
            }}
          >
            <Col sm={9}>Disable Tax</Col>
            <Col sm={1} className="text-end">
              {/* <Tooltip title="Create invoice"> */}
        {/* <Link
                to="#"
                className="py-1 px-3 rounded  text-secondary me-2"
                style={{ cursor: "not-allowed" }}
              >
                <MdAccountTree
                  style={{ fontSize: "1rem", cursor: "not-allowed" }}
                />
              </Link> */}
        {/* </Tooltip> */}
        {/* </Col>
          </Row> */}

        {/* <Row className="bg-soft-secondary text-secondary mx-3 py-2 ps-2 pe-3 my-2" style={{ cursor: "not-allowed", border: "1px solid #c8c9ca", borderRadius: "5px" }}>
                      <Col sm={9}>Send Reminder</Col>
                      <Col sm={1} className="text-end">
                          <Tooltip title="Create Project">
                          <Link className="py-1 px-3 rounded  text-secondary me-2" style={{ cursor: "not-allowed" }}>
                              <MdMessage style={{ fontSize: "1rem", cursor: "not-allowed" }} />
                          </Link>
                          </Tooltip>
                      </Col>
                  </Row> */}

        {/* <Row
            className="text-white bg-danger mx-3 py-2 ps-2 pe-3 my-2"
            // onClick={() => setShowDelete(true)}
            style={{
              cursor: "pointer",
              border: "1px solid #c8c9ca",
              borderRadius: "5px",
            }}
          >
            <Col sm={12}>Delete Firm</Col>
          </Row> */}
      </div>
    );
  };

  const handleDelete = async (taxId) => {
    try {
      const response = await disableTax(taxId);

      if (response.status === 200) {
        const activityForm = {
          // Fill in as needed
          // module: ["tax"],
          // activity: "Tax Disabled",
          // activityDesc: `Tax ${
          //   singleFirm?.registeredFirmName || singleFirm?.name
          // } Deleted Successfully`,
          // createdDate: formattedDate,
          // createdTime: formattedTime,
        };

        SuccessToast("Tax Disabled");
        addRecentActivity(activityForm);
        setShowDelete(false);

        setTimeout(() => {
          history.push(`/${orgName}/dashboard/tax/add-tax`);
        }, 1000);
      } else {
        ErrorToast("Unable to delete the tax");
      }
    } catch (err) {
      const msg = err?.response?.data?.message || "Something went wrong";
      WarningToast(msg);
    }
  };

  const handleEnable = async (taxId) => {
    try {
      const response = await enableTax(taxId);

      if (response.status === 200) {
        const activityForm = {
          // Fill this as needed
        };

        SuccessToast(response.data.message || "Tax Enabled");
        addRecentActivity(activityForm);
        setShowDelete(false);

        setTimeout(() => {
          history.push(`/${orgName}/dashboard/tax/add-tax`);
        }, 1000);
      } else {
        ErrorToast("Unable to enable tax");
      }
    } catch (err) {
      const message = err?.response?.data?.message || "Something went wrong";
      WarningToast(message);
    }
  };

  return (
    <div>
      <SubHeader title="Tax Details" />
      <div
        className="d-flex text-dark"
        style={{ marginTop: "-3%", flexDirection: "row" }}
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
            <Row>
              {firmDetails != undefined ? (
                <>
                  <Col style={{ fontWeight: 550 }} sm={5}>
                    Firm Name:
                  </Col>
                  <Col>
                    {firmDetails === undefined || firmDetails.name === undefined
                      ? " "
                      : firmDetails.name}
                  </Col>
                </>
              ) : (
                <>
                  <Col style={{ fontWeight: 550 }} sm={5}>
                    Global Tax
                  </Col>
                </>
              )}
            </Row>
            <Row className="my-2">
              <Col style={{ fontWeight: 550 }} sm={5}>
                Tax Name:
              </Col>
              <Col>
                {singleTaxDetails === undefined
                  ? ""
                  : Object.keys(singleTaxDetails)}
              </Col>
            </Row>
            <Row>
              <Col style={{ fontWeight: 550 }} sm={5}>
                Rate (%):
              </Col>
              <Col>
                {singleTaxDetails === undefined
                  ? ""
                  : Object.values(singleTaxDetails)}
              </Col>
            </Row>
            <Row className="my-2">
              <Col style={{ fontWeight: 550 }} sm={5}>
                Collected Tax:
              </Col>
              <Col sm> ₹ {collectedGlobaleTax.toFixed(2)}</Col>
            </Row>
          </Col>
        </Row>
        <Row
          className={`h-100 rounded mx-2 mb-5`}
          style={{ minWidth: "50%", width: "70%", maxWidth: "80%" }}
        >
          <div className="m-0 p-0">
            <div className="m-0 p-0 mb-4 d-flex justify-content-between align-items-start">
              {/* <Row className='w-100 m-0 p-0'> */}
              {summary.map((data, index) => (
                <Col
                  className="w-25 bg-white m-0 mx-2 border border-white px-2 py-2 rounded summaryCard"
                  style={{ boxShadow: "0px 0px 10px #c8c9ca" }}
                  key={index}
                >
                  <Row className="w-100 m-0 p-0">
                    <Col sm={8}>
                      <div className="fs-3">
                        {"₹"} {data.amount.toFixed(2)}
                      </div>
                      <div className="text-secondary fs-5">{data.title}</div>
                    </Col>
                    <Col sm={4} className="text-end">
                      <span className="px-3 py-3 m-0 rounded rounded-circle text-primary fs-2 text-center">
                        {data.logo}
                      </span>
                    </Col>
                  </Row>
                  <Row className="w-100 m-0 mt-3 p-0">
                    <Col sm={12}>
                      <span
                        className={`m-0 py-1 px-3 text-white rounded fw-semibold`}
                        style={{
                          background:
                            data.title === "PAID"
                              ? "green"
                              : data.title === "PENDING"
                              ? "#FFB802"
                              : "#fff",
                        }}
                      >
                        {data.count}
                      </span>
                      <span
                        className="m-0 ms-2 p-0 text-secondary"
                        style={{ fontSize: "0.8rem" }}
                      >
                        {data.desc}
                      </span>
                    </Col>
                  </Row>
                </Col>
              ))}
              {/* </Row> */}
            </div>

            <Row className="m-0 p-0 rounded bg-white">
              <Card.Header
                className="bg-primary px-0 ps-4"
                style={{ width: "100%" }}
              >
                <Row className="w-100">
                  <Col
                    sm={11}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleShowInvoice()}
                  >
                    <h4 className=" text-white">Invoices</h4>
                  </Col>
                  <Col sm={1} className="m-0 p-0 text-end">
                    {showInvoice === false ? (
                      <BsChevronDown
                        className="fs-4 fw-bold text-white"
                        onClick={() => handleShowInvoice()}
                        style={{ cursor: "pointer" }}
                      />
                    ) : (
                      <BsChevronUp
                        className="fs-4 fw-bold text-white"
                        onClick={() => setShowInvoice(false)}
                        style={{ cursor: "pointer" }}
                      />
                    )}
                  </Col>
                </Row>
              </Card.Header>
              {showInvoice && (
                <div>
                  <div
                    className="table-responsive mt-2"
                    style={{ minHeight: "40vh" }}
                  >
                    <table className="" style={{ width: "100%" }}>
                      <thead>
                        <tr
                          className="h-20 text-primary"
                          style={{ borderBottom: "1px solid #a09fa3" }}
                        >
                          {/* <th className="fw-bold" style={{ fontSize: "0.9rem" }}></th> */}
                          <th
                            className="fw-bold w-5"
                            style={{ fontSize: "0.9rem" }}
                          >
                            Invoice No.
                          </th>
                          <th
                            className="fw-bold w-25"
                            style={{ fontSize: "0.9rem" }}
                          >
                            Firm Name
                          </th>
                          {/* <th className="fw-bold w-25" style={{ fontSize: "0.9rem" }}>Client Name</th> */}
                          <th
                            className="fw-bold w-25"
                            style={{ fontSize: "0.9rem" }}
                          >
                            Tax Collected
                          </th>
                          <th
                            className="fw-bold w-20 text-end"
                            style={{ fontSize: "0.9rem" }}
                          >
                            View
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {allInvoices
                          .slice(pagination.start, pagination.end)
                          .map((data, index) => (
                            <tr
                              style={{ borderBottom: "1px solid #c8c9ca" }}
                              key={index}
                            >
                              <td className="py-1 ps-2">{index + 1}</td>
                              <td className="w-50 ps-3">
                                {data.invoiceNo === undefined
                                  ? ""
                                  : data.invoiceNo}
                              </td>
                              <td>
                                {Object.values(data.tax) === undefined
                                  ? ""
                                  : Object.values(data.tax)}
                              </td>
                              <td className="text-center">
                                <Tooltip title="View" key="invoice">
                                  <Link
                                    to={`/${orgName}/dashboard/invoice/invoice-details/${data.invoiceId}`}
                                  >
                                    <FiEye
                                      className="text-primary fs-5"
                                      style={{ cursor: "pointer" }}
                                    />
                                  </Link>
                                </Tooltip>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                    {allInvoices.length === 0 && (
                      <div className="mt-4 fs-4 text-center text-secondary">
                        No Invoices To Show
                      </div>
                    )}
                  </div>
                  <div className="my-5">
                    <Pagination
                      showPerPage={showPerPage}
                      onPaginationChange={onPaginationChange}
                      total={allInvoices.length}
                    />
                  </div>
                </div>
              )}
            </Row>

            <Row className="m-0 p-0 mt-3 rounded bg-white">
              <Card.Header
                className="bg-primary px-0 ps-4"
                style={{ width: "100%" }}
              >
                <Row className="w-100">
                  <Col
                    sm={11}
                    style={{ cursor: "pointer" }}
                    onClick={() => handleShowClients()}
                  >
                    <h4 className=" text-white">Clients</h4>
                  </Col>
                  <Col sm={1} className="m-0 p-0 text-end">
                    {showClient === false ? (
                      <BsChevronDown
                        className="fs-4 fw-bold text-white"
                        onClick={() => handleShowClients()}
                        style={{ cursor: "pointer" }}
                      />
                    ) : (
                      <BsChevronUp
                        className="fs-4 fw-bold text-white"
                        onClick={() => setShowClient(false)}
                        style={{ cursor: "pointer" }}
                      />
                    )}
                  </Col>
                </Row>
              </Card.Header>
              {showClient && (
                <div>
                  <div
                    className="table-responsive mt-2"
                    style={{ minHeight: "40vh" }}
                  >
                    <table className="" style={{ width: "100%" }}>
                      <thead>
                        <tr
                          className="h-20 text-primary"
                          style={{ borderBottom: "1px solid #a09fa3" }}
                        >
                          <th
                            className="fw-bold w-5"
                            style={{ fontSize: "0.9rem" }}
                          >
                            S No.
                          </th>
                          <th
                            className="fw-bold w-50"
                            style={{ fontSize: "0.9rem" }}
                          >
                            Client Name
                          </th>
                          <th
                            className="fw-bold w-25"
                            style={{ fontSize: "0.9rem" }}
                          >
                            Tax Collected
                          </th>
                          <th
                            className="fw-bold w-20 text-end"
                            style={{ fontSize: "0.9rem" }}
                          >
                            View
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {allClients
                          .slice(pagination.start, pagination.end)
                          .map((data, index) => (
                            <tr
                              style={{ borderBottom: "1px solid #c8c9ca" }}
                              key={index}
                            >
                              <td className="py-1 ps-2">{index + 1}</td>
                              <td className="w-50 ps-3">
                                {data.clientFirmName
                                  ? data.clientFirmName
                                  : `${
                                      data.firstName === undefined
                                        ? ""
                                        : data.firstName
                                    } ${
                                      data.lastName === undefined
                                        ? ""
                                        : data.lastName
                                    }`}
                              </td>
                              <td>{data.sum}</td>
                              <td className="text-center">
                                <Tooltip title="View" key="invoice">
                                  <Link
                                    to={`/${orgName}/dashboard/client/about-client/${data.client_id}`}
                                  >
                                    <FiEye
                                      className="text-primary fs-5"
                                      style={{ cursor: "pointer" }}
                                    />
                                  </Link>
                                </Tooltip>
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                    {allClients.length === 0 && (
                      <div className="mt-4 fs-4 text-center text-secondary">
                        No Clients To Show
                      </div>
                    )}
                  </div>
                  <div className="my-5">
                    <Pagination
                      showPerPage={showPerPage}
                      onPaginationChange={onPaginationChange}
                      total={allInvoices.length}
                    />
                  </div>
                </div>
              )}
            </Row>
          </div>
        </Row>
        <ActivityBar options={taxOptions} list="" />
      </div>
      {loader}
    </div>
  );
};

export default TaxDetails;
