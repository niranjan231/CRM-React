import React, { useState, useEffect } from "react";
import { Row, Col, Form, Modal } from "react-bootstrap";
import { MdAddCircle } from "react-icons/md";
import { Link, useParams, useHistory } from "react-router-dom";
import { Tooltip } from "@mui/material";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import InvoicePreview from "./invoice-preview";
import ActivityBar from "../../../../components/partials/components/activitybar";
import { FiEye } from "react-icons/fi";
import { getAllClients, getClientById } from "../Hook/clientHooks";
import { getAllFirms, getFirmById } from "../Hook/firmHooks";
import TaxModal from "./tax-modal";
import "./styles/invoice.css";
import RecurringModal from "./recurring-modal";
import InvoiceTable from "./invoice-table";
import {
  createInvoice,
  getAllInvoices,
  getInvoiceById,
  getLastInvoiceNumber,
} from "../Hook/invoiceHooks";
import { getAllTaxes, getGlobalTaxes } from "../Hook/taxHooks";
import axios from "axios";
import { API } from "../../../../backend";
import Notification from "../notification/notification";
import Addclientmodal from "./addclient-modal";
import Addfirmmodal from "./addfirm-modal";
import "./styles/invoice.css";
import CreateProducts from "../products/create-products";
import { getAllProducts } from "../Hook/productHooks";
import { ErrorToast, SuccessToast } from "../../components/toast";
import SetReminderModal from "./setReminder-modal";
import useFullPageLoader from "../Hook/useFullPageLoader";
import { ExchangeRates } from "../Hook/exchangeHooks";
import { addRecentActivity } from "../Hook/recentActivityHooks";
import OurFirms from "../firm/components/OurFirms";
const loginToken = localStorage.getItem("loginToken");
const orgToken = localStorage.getItem("orgToken"); //login token and org token set here also
const InvoiceAdd = () => {
  const allCurrencies = [
    {
      id: 0,
      name: "INR",
      value: "₹",
    },
    {
      id: 1,
      name: "USD",
      value: "$",
    },
    {
      id: 2,
      name: "EUR",
      value: "€",
    },
    {
      id: 3,
      name: "AUD",
      value: "$",
    },
    {
      id: 4,
      name: "CAD",
      value: "$",
    },
  ];

   const { id } = useParams();
  // const id="123";
  const { editId } = useParams();

  // const navigate = useNavigate();
  const orgId = localStorage.getItem("orgID");
  const orgName = localStorage.getItem("orgName");

  const [form, setForm] = useState({});
  const [allProducts, setAllProducts] = useState([]);
  const [showTaxColumn, setShowTaxColumn] = useState(false);
  const [showDiscountColumn, setShowDiscountColumn] = useState(false);
  const [showHSNColumn, setShowHSNColumn] = useState(false);
  const [showSACColumn, setShowSACColumn] = useState(false);
  const [items, setItems] = useState([
    {
      // id: Date.now().toString(),
      itemName: "",
      desc: "",
      taxRate: 0,
      discount: 0,
      ...(showHSNColumn === true ? { hsn: "" } : null),
      ...(showSACColumn && { sac: "" }),
      // ...(showDiscountColumn && { discount: 0 }),
      baseprice: 0,
      amount: 0,
      quantity: 0,
      unitPrice: 0,
    },
  ]);

  const [curr, setCurr] = useState("₹");
  const [curConvert, setCurConvert] = useState(0);
  const [client, setClient] = useState([]);
  const [allClients, setAllClients] = useState({});
  const [recurring, setRecurring] = useState(false);
  const [showTaxNDiscount, setShowTaxNDiscount] = useState(false);
  const [showCreateProducts, setShowCreateProducts] = useState(false);
  const [showRecurring, setShowRecurring] = useState(false);
  const [showDraft, setShowDraft] = useState(false);
  const [draft, setDraft] = useState(false);
  const [details, setDetails] = useState([]);
  const selectedFirm = "";
  const selectedClient = "";
  const [taxable, setTaxable] = useState(false); //taxable for already tax applied
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);
  const breakPoint = 970;

  const [show, setShow] = useState(false);
  const [showTax, setShowTax] = useState(false);
  const [partialPay, setPartialPay] = useState(false);
  const [showAddReminder, setShowAddReminder] = useState(false);
  const [setReminder, setSetReminder] = useState(false);
  const [includeTax, setIncludeTax] = useState(true);
  const [isOpenItems, setIsOpenItems] = useState(false);

  const [selectedClientId, setSelectedClientId] = useState("");
  const [singleClient, setSingleClient] = useState({});
  const [clientAdd, setClientAdd] = useState([]);
  const [clientDetails, setClientDetails] = useState({});

  const [allFirms, setAllFirms] = useState([]);
  const [firmAdd, setFirmAdd] = useState({});
  const [firmId, setFirmId] = useState("");
  const [firmDetails, setFirmDetails] = useState({});
  const [validateFirm, setValidateFirm] = useState(false);
  const [taxApplied, setTaxApplied] = useState(false);
  const [terms, setTerms] = useState([]);
  const [firmTaxes, setFirmTaxes] = useState([]);
  const [globaltaxes, setAllGlobalTaxes] = useState([]);
  const [addedtax, setAddedtax] = useState([]);

  const [allTaxes, setAllTaxes] = useState([]);
  const [itemTaxrate, setitemtaxrate] = useState(0);
  const [allRates, setAllRates] = useState(0);
  const [taxAmt, setTaxAmt] = useState([]);
  const [createdDate, setCreatedDate] = useState();
  const [endDate, setEndDate] = useState();

  const [invoicePrefix, setInvoicePrefix] = useState("");
  const [lastInvoice, setLastInvoice] = useState("");
  const [newInvoNumber, setNewInvoNumber] = useState(0);
  const [invoiceNumber, setinvoiceNumber] = useState("");
  const [defaultValue, setDefaultValue] = useState(0);
  const [allInvoiceNumbers, setAllInvoiceNumbers] = useState([]);
  const [editedInvoiceNumber, setEditedInvoiceNumber] = useState(0);
  const [finalNo, setFinalNo] = useState("");

  const [newState, setNewState] = useState([]);
  const [invoiceId, setInvoiceId] = useState("");
  const [notificationAdded, setNotificationAdded] = useState([""]);

  const [taxRates, setTaxRates] = useState(0);
  const [allSelectedTaxes, setAllSelectedTaxes] = useState([]);

  const [copiedData, setCopiedData] = useState([]);
  const [loader, showLoader, hideLoader] = useFullPageLoader();

  const CopiedInvoiceId = localStorage.getItem("CopiedInvoiceId");
  const history = useHistory();
  const userToken = localStorage.getItem("user_token");

  const datetimeString = new Date();
  const dateObject = new Date(datetimeString);
  const [invoiceDate, setInvoiceDate] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [notes, setNotes] = useState("");
  const [remark, setRemark] = useState(""); //new states

  const formattedDate = `${dateObject.getDate()}/${
    dateObject.getMonth() + 1
  }/${dateObject.getFullYear()}`;
  const formattedTime = dateObject.toLocaleTimeString();

  // useEffect(() => {
  //   getInvoiceById(CopiedInvoiceId)
  //     .then((response) => {
  //       if (response.status === 200) {
  //         setCopiedData(response.data.data[0]);
  //       } else {
  //         setCopiedData([]);
  //       }
  //     })
  //     .catch(() => {
  //       setCopiedData([]);
  //     });
  // }, [CopiedInvoiceId]);
// useEffect(() => {
//   console.log("🔄 Fetching invoice by ID:", CopiedInvoiceId);
//   getInvoiceById(CopiedInvoiceId)
//     .then((response) => {
//       if (response.status === 200) {
//         console.log("✅ Copied invoice fetched:", response.data.data[0]);
//         setCopiedData(response.data.data[0]);
//       } else {
//         setCopiedData([]);
//       }
//     })
//     .catch((err) => {
//       console.error("❌ Failed to fetch invoice:", err);
//       setCopiedData([]);
//     });
// }, [CopiedInvoiceId]);
  // useEffect(() => {
  //   getAllProducts(firmId)
  //     .then((response) => {
  //       if (response.status === 200) {
  //         setAllProducts(response.data.data);
  //       } else {
  //         setAllProducts([]);
  //       }
  //     })
  //     .catch((err) => {
  //       setAllProducts([]);
  //     });
  // }, [firmId]);
// useEffect(() => {
//   console.log("🔄 Fetching all products for firmId:", firmId);
//   getAllProducts(firmId)
//     .then((response) => {
//       if (response.status === 200) {
//         console.log("✅ Products:", response.data.data);
//         setAllProducts(response.data.data);
//       } else {
//         setAllProducts([]);
//       }
//     })
//     .catch((err) => {
//       console.error("❌ Product fetch error:", err);
//       setAllProducts([]);
//     });
// }, [firmId]);

  // useEffect(() => {
  //   const testVar = addedtax.reduce(
  //     (prev, curr) => prev + parseFloat(Object.values(curr)),
  //     0
  //   );
  //   setTaxRates(testVar);
  //   console.log("tax rates set in  testVar", taxRates);
  // }, [addedtax, taxRates]);

  // const subTotal =
  //   items &&
  //   items.reduce((prev, curr) => prev + curr.quantity * curr.unitPrice, 0);

  // let testArr = [];

  // useEffect(() => {
  //   const test = items.reduce(
  //     (prev, curr) => prev + parseFloat(curr.taxRate),
  //     0
  //   );
  //   testArr.push(test);
  //   setitemtaxrate(test);
  //   setAllRates(taxRates + test);
  // }, [taxRates, items]);

  // let discountedPrice = items.reduce(
  //   (prev, curr) =>
  //     prev +
  //     parseFloat(
  //       parseFloat(
  //         parseFloat(
  //           includeTax === true
  //             ? curr.quantity * curr.unitPrice
  //             : (
  //                 parseFloat(curr.quantity * curr.unitPrice) +
  //                 parseFloat(curr.quantity * curr.unitPrice) *
  //                   ((curr.taxRate ? parseFloat(curr.taxRate) : 0) / 100)
  //               ).toFixed(2)
  //         ) -
  //           parseFloat(
  //             includeTax === true
  //               ? curr.quantity * curr.unitPrice
  //               : (
  //                   parseFloat(curr.quantity * curr.unitPrice) +
  //                   parseFloat(curr.quantity * curr.unitPrice) *
  //                     ((curr.taxRate ? parseFloat(curr.taxRate) : 0) / 100)
  //                 ).toFixed(2)
  //           ) *
  //             ((curr.discount ? parseFloat(curr.discount) : 0) / 100)
  //       )
  //     ),
  //   0
  // );

  // // let discountedPrice = items.reduce((prev, curr) => prev + parseFloat(parseFloat(curr.amount) - (parseFloat(curr.amount) * ((curr.discount ? parseFloat(curr.discount) : 0) / 100))), 0)
  // let basePrice =
  //   includeTax === true
  //     ? discountedPrice / (1 + taxRates / 100)
  //     : discountedPrice;
  // let itemstaxTotal = 0;
  // const taxTotal = addedtax.reduce(
  //   (acc, tax) =>
  //     parseFloat(
  //       (acc + (basePrice * Object.values(tax)) / 100)
  //         .toString()
  //         .match(/^-?\d+(?:\.\d{0,2})?/)
  //     ),
  //   0
  // );
  // let total = 0;

  // let roundoff = 0;
  // let grandTotal = 0;
  // let roundOperation = "";
  // console.log("includeTax", includeTax);
  // if (includeTax === true) {
  //   console.log("items in taxtotal", items);
  //   itemstaxTotal = items.reduce(
  //     (prev, curr) =>
  //       prev +
  //       (parseFloat(curr.taxRate) / 100) *
  //         parseFloat(
  //           (parseFloat(curr.quantity) * parseFloat(curr.unitPrice)) /
  //             (1 + parseFloat(curr.taxRate) / 100)
  //         ),
  //     0
  //   );
  //   console.log(itemstaxTotal, "itemstaxTotal");
  //   console.log("bp ", basePrice);
  //   console.log("ittotal", itemstaxTotal);
  //   console.log("tt", taxTotal);
  //   console.log();
  //   total =
  //     basePrice + itemstaxTotal + taxTotal + (basePrice - discountedPrice);
  //   grandTotal = Math.round(
  //     basePrice + itemstaxTotal + taxTotal + (basePrice - discountedPrice)
  //   );
  //   roundoff =
  //     grandTotal > total
  //       ? grandTotal - parseFloat(total.toFixed(2))
  //       : parseFloat(total.toFixed(2)) - grandTotal;
  //   roundOperation = grandTotal >= parseFloat(total.toFixed(2)) ? "" : "-";
  // } else {
  //   itemstaxTotal = items.reduce(
  //     (prev, curr) =>
  //       prev +
  //       (curr.quantity *
  //         curr.unitPrice *
  //         (curr.taxRate ? parseFloat(curr.taxRate) : 0)) /
  //         100,
  //     0
  //   );
  //   total =
  //     discountedPrice +
  //     taxTotal +
  //     itemstaxTotal +
  //     (basePrice - discountedPrice);
  //   // grandTotal = Math.round(
  //   //   basePrice + itemstaxTotal + taxTotal + (basePrice - discountedPrice)
  //   // );
  //   grandTotal = Math.round(
  //     basePrice + taxTotal + (basePrice - discountedPrice) //change the calculation of grand total removed itemsTaxtotal to fix calculation
  //   );
  //   console.log("grand total");
  //   roundoff =
  //     grandTotal > total
  //       ? grandTotal - parseFloat(total.toFixed(2))
  //       : parseFloat(total.toFixed(2)) - grandTotal;
  //   roundOperation = grandTotal >= parseFloat(total.toFixed(2)) ? "" : "-";
  // }
  useEffect(() => {
  const testVar = addedtax.reduce(
    (prev, curr) => prev + parseFloat(Object.values(curr)),
    0
  );
  setTaxRates(testVar);
  console.log("🔢 Tax rate calculated:", testVar);
}, [addedtax]);

  const subTotal = items.reduce(
    (prev, curr) => prev + curr.quantity * curr.unitPrice,
    0
  );

  // -------- Calculate Discounted Price --------
  const discountedPrice = items.reduce((prev, curr) => {
    const qty = parseFloat(curr.quantity);
    const unit = parseFloat(curr.unitPrice);
    const discount = parseFloat(curr.discount || 0);
    const base = qty * unit;
    const afterDiscount = base * (1 - discount / 100);
    return prev + afterDiscount;
  }, 0);

  // -------- Calculate Base Price (remove tax if included) --------
  const basePrice = includeTax
    ? discountedPrice / (1 + taxRates / 100)
    : discountedPrice;

  // -------- Calculate Global/Added Tax --------
  const taxTotal = addedtax.reduce((acc, tax) => {
    const rate = Object.values(tax)[0] || 0;
    const taxAmount = (basePrice * rate) / 100;
    return acc + taxAmount;
  }, 0);

  // -------- Optional: Calculate item-wise tax (used for logs or display only) --------
  const itemstaxTotal = items.reduce((prev, curr) => {
    const qty = parseFloat(curr.quantity);
    const unit = parseFloat(curr.unitPrice);
    const discount = parseFloat(curr.discount || 0);
    const taxRate = parseFloat(curr.taxRate || 0);
    const priceAfterDiscount = qty * unit * (1 - discount / 100);

    return (
      prev +
      (includeTax
        ? (taxRate / 100) * (priceAfterDiscount / (1 + taxRate / 100))
        : (taxRate / 100) * priceAfterDiscount)
    );
  }, 0);

  // -------- Final Total --------
  // const total = basePrice + taxTotal;
  // -------- Final Total --------
  const total =
    basePrice +
    (addedtax.length > 0 ? taxTotal : includeTax ? 0 : itemstaxTotal);

  // -------- Roundoff Logic --------
  const grandTotal = Math.round(total);
  const roundoff =
    grandTotal > total
      ? grandTotal - parseFloat(total.toFixed(2))
      : parseFloat(total.toFixed(2)) - grandTotal;
  const roundOperation = grandTotal >= parseFloat(total.toFixed(2)) ? "" : "-";

  // // -------- Roundoff Logic --------
  // const grandTotal = Math.round(total);
  // const roundoff =
  //   grandTotal > total
  //     ? grandTotal - parseFloat(total.toFixed(2))
  //     : parseFloat(total.toFixed(2)) - grandTotal;
  // const roundOperation = grandTotal >= parseFloat(total.toFixed(2)) ? "" : "-";

  // -------- Debug Console Logs --------
  console.log("includeTax:", includeTax);
  console.log("Sub Total:", subTotal);
  console.log("Discounted Price:", discountedPrice);
  console.log("Base Price (after discount):", basePrice);
  console.log("Tax Total (added tax):", taxTotal);
  console.log("Item Tax Total (only reference):", itemstaxTotal);
  console.log("Total (before rounding):", total);
  console.log("Grand Total (rounded):", grandTotal);
  console.log("Roundoff:", roundOperation + roundoff);
  //changed it to have new calculation so that tax is applied on discounted rate

  // useEffect(() => {
  //   endDate < createdDate &&
  //     ErrorToast("Due date can not be before of Invoice date");
  // }, [endDate, createdDate]);
useEffect(() => {
  if (endDate < createdDate) {
    console.warn("⚠️ Due date is before created date");
    ErrorToast("Due date can not be before Invoice date");
  }
}, [endDate, createdDate]);
  // useEffect(() => {
  //   const arr1 = [];
  //   addedtax.map((data, index) => {
  //     const testArr = data;
  //     arr1.push({
  //       [`${Object.keys(testArr)}${Object.values(testArr)}`]: (
  //         (Object.values(testArr) / 100) *
  //         subTotal
  //       ).toFixed(2),
  //     });
  //     setTaxAmt(arr1);
  //   });
  // }, [addedtax, items, form]);

  // const to = 'INR';

  useEffect(() => {
  const arr1 = [];
  addedtax.forEach((data) => {
    const key = `${Object.keys(data)}${Object.values(data)}`;
    arr1.push({
      [key]: ((Object.values(data) / 100) * subTotal).toFixed(2),
    });
  });
  setTaxAmt(arr1);
  console.log("💰 Calculated tax amounts:", arr1);
}, [addedtax, items, form]);

  const [from, setFrom] = useState("INR");
  const amt = 1;

  // useEffect(() => {
  //   ExchangeRates(from)
  //     .then((response) => {
  //       if (response.status === 200) {
  //         const conversion = parseFloat(
  //           response.data.conversion_rate.toFixed(2)
  //         );
  //         setForm({
  //           ...form,
  //           curConvert: String(conversion),
  //         });
  //         setCurConvert(response.data.conversion_rate.toFixed(2));
  //       }
  //     })
  //     .catch(() => {
  //       // console.log("unable to convert");
  //     });
  // }, [from, curr]);
useEffect(() => {
  console.log("🔄 Converting currency from:", from);
  ExchangeRates(from)
    .then((response) => {
      if (response.status === 200) {
        const conversion = parseFloat(response.data.conversion_rate.toFixed(2));
        console.log("✅ Conversion rate:", conversion);
        setForm((prev) => ({
          ...prev,
          curConvert: String(conversion),
        }));
        setCurConvert(response.data.conversion_rate.toFixed(2));
      }
    })
    .catch((err) => {
      console.error("❌ Currency conversion failed:", err);
    });
}, [from, curr]);
  // useEffect(() => {
  //   // handleChange();
  // }, [curConvert]);
useEffect(() => {
  console.log("📉 Updated currency conversion:", curConvert);
}, [curConvert]);
  // useEffect(() => {
  //   setForm({
  //     ...form,
  //     recurringInvoice: recurring,
  //   });

  //   if (!recurring) {
  //     setForm({
  //       ...form,
  //       recurringInvoiceObj: {},
  //     });
  //   }
  // }, [recurring]);

  // useEffect(() => {
  //   setForm({
  //     ...form,
  //     taxAmt: newArr,
  //   })
  // }, [addedtax, items]);

  // useEffect(() => {
  //   if (lastInvoice === 0) {
  //     setNewInvoNumber(lastInvoice);
  //   } else {
  //     setNewInvoNumber(lastInvoice.split("-"));
  //   }
  // }, [lastInvoice]);
useEffect(() => {
  setForm((prev) => ({
    ...prev,
    recurringInvoice: recurring,
  }));

  if (!recurring) {
    setForm((prev) => ({
      ...prev,
      recurringInvoiceObj: {},
    }));
  }
  console.log("🔁 Recurring invoice updated:", recurring);
}, [recurring]);

  // useEffect(() => {
  //   newInvoNumber === 0
  //     ? setinvoiceNumber(`${invoicePrefix}-${lastInvoice + 1}`)
  //     : setinvoiceNumber(
  //         `${newInvoNumber[0]}-${parseInt(newInvoNumber[1]) + 1}`
  //       );
  // }, [newInvoNumber, invoicePrefix, lastInvoice]);
useEffect(() => {
  if (newInvoNumber === 0) {
    setinvoiceNumber(`${invoicePrefix}-${lastInvoice + 1}`);
  } else {
    setinvoiceNumber(`${newInvoNumber[0]}-${parseInt(newInvoNumber[1]) + 1}`);
  }
  console.log("📄 Invoice number set");
}, [newInvoNumber, invoicePrefix, lastInvoice]);

  // useEffect(() => {
  //   newInvoNumber === 0
  //     ? setDefaultValue(lastInvoice + 1)
  //     : setDefaultValue(parseInt(newInvoNumber[1]) + 1);
  // });
useEffect(() => {
  if (newInvoNumber === 0) {
    setDefaultValue(lastInvoice + 1);
  } else {
    setDefaultValue(parseInt(newInvoNumber[1]) + 1);
  }
  console.log("🆕 Default invoice value updated");
}, [newInvoNumber, lastInvoice]);

  // useEffect(() => {
  //   setEditedInvoiceNumber(defaultValue);
  // }, [invoiceNumber]);
useEffect(() => {
  setEditedInvoiceNumber(defaultValue);
  console.log("📝 Edited invoice number set:", defaultValue);
}, [invoiceNumber]);
  const handleChangeInvoiceNumber = (e) => {
    setEditedInvoiceNumber(e.target.value);
    const matched = allInvoiceNumbers.filter(
      (data) => data === `${invoicePrefix}-${e.target.value}`
    );
    matched.length > 0 &&
      ErrorToast("Invoice no. already exist", {
        duration: 700,
      });
    setFinalNo(
      matched.length > 0 ? matched : `${invoicePrefix}-${e.target.value}`
    );
  };

  const handleKeyDown = (event) => {
    if (
      editedInvoiceNumber === defaultValue &&
      (event.keyCode === 8 || event.keyCode === 46)
    ) {
      setEditedInvoiceNumber("");
    }
  };

  const calculateTax = () => {
    console.log("🧮 Function: calculateTax called");

    setTaxApplied(true);
    console.log("✅ Tax applied set to true");

    setShowTax(true);
    console.log("✅ Tax modal visibility set to true");

    console.log("✅ calculateTax execution complete.");
  };

  const [testBase, setTestBase] = useState(null);
  // useEffect(() => {
  //   const testVar = addedtax.reduce(
  //     (prev, curr) =>
  //       prev + (total - subTotal / (1 + Object.values(curr) / 100)),
  //     0
  //   );
  //   setTestBase(testVar); // Update the state
  // }, [addedtax, total, subTotal]); // Dependency array
useEffect(() => {
  const testVar = addedtax.reduce(
    (prev, curr) =>
      prev + (total - subTotal / (1 + Object.values(curr) / 100)),
    0
  );
  console.log("⚙️ Complex tax calc (testVar):", testVar);
}, [addedtax]);
  const [showClient, setShowClient] = useState(false);
  const [showFirm, setShowFirm] = useState(false);
  const [validation, setValidation] = useState(false);
  const [validated, setValidated] = useState(false);
  const [taxValues, setTaxValues] = useState([]);

  // useEffect(() => {
  //   addedtax.map((data, index) => {
  //     setTaxValues([(Object.values(data) / 100) * subTotal]);
  //   });
  // }, [items]);
useEffect(() => {
  addedtax.forEach((data) => {
    const value = (Object.values(data) / 100) * subTotal;
    setTaxValues([value]);
    console.log("📊 Set single tax value:", value);
  });
}, [items]);
  const getFirms = () => {
    console.log("Firms passed in getFirms:", allFirms); // Logs current state before update

    // Fetch data and update state
    getAllFirms((response) => {
      console.log("Response received from getAllFirms:", response); // Confirm data is received
      setAllFirms(response); // Update state
      console.log("AllFirms in getFirms after setState:", response); // Logs updated state
    });

    // This will still log the old state due to React's asynchronous state updates
    console.log("AllFirms in getFirms after setState (still old):", allFirms);
  };

  useEffect(() => {
    getFirms();
  }, []);

  const firmById = async (id) => {
    getFirmById(id)
      .then((response) => {
        if (response.status === 200) {
          console.log("response in firmById in object", response.data.data);
          setInvoicePrefix(response.data.data.invoicePrefix);
          setFirmAdd(response.data.data.add);

          setValidateFirm(false);
          // console.log("response", response);
          setFirmDetails({
            name:
              response.data.data.FirmName === undefined ||
              response.data.data.FirmName === ""
                ? response.data.data.name
                : response.data.data.FirmName,
            phone: Number(response.data.data.phone),
            taxId: response.data.data.gst_no,
            email: response.data.data.email,
            address: response.data.data.add,
            logo: response.data.data.logo,
            firmId: response.data.data._id,
          });
          // console.log("data set in firmDetails", firmDetails);
        } else {
          setInvoicePrefix("");
          setFirmAdd({});
          setFirmDetails({});
        }
      })
      .catch(() => {
        setInvoicePrefix("");
        setFirmAdd({});
        setFirmDetails({});
      });
  };

  const getFirmTaxes = (id) => {
    console.log("id in getFirmTaxes", id);
    getAllTaxes(id)
      .then((response) => {
        if (response.status === 200) {
          response.data.data.length > 0
            ? setFirmTaxes(response.data.data[0].taxRates)
            : setFirmTaxes([]);
        } else {
          setFirmTaxes([]);
        }
      })
      .catch(() => {
        setFirmTaxes([]);
      });
  };

  const getInvoiceNumberList = (id) => {
    getLastInvoiceNumber(id)
      .then((response) => {
        if (response.data.data === 0) {
          setLastInvoice(response.data.data);
          setAllInvoiceNumbers([response.data.data]);
        } else {
          setLastInvoice(response.data.data[0]);
          setAllInvoiceNumbers(response.data.data);
        }
      })
      .catch(() => {
        setLastInvoice(0);
        setAllInvoiceNumbers([]);
      });
  };

  const getSingleFirm = (id) => {
    console.log("id in getSingleFirm", id);
    setFirmId(id);
    firmById(id);
    getFirmTaxes(id);
    getInvoiceNumberList(id);
  };

  useEffect(() => {
    getGlobalTaxes()
      .then((response) => {
        console.log("Response from getGlobalTaxes:", response);

        if (response.status === 200) {
          if (response.data.data.length > 0) {
            const taxRates = response.data.data[0].taxRates;
            console.log("Global tax rates to be set:", taxRates);
            setAllGlobalTaxes(taxRates);
          } else {
            console.log("No global taxes found. Setting an empty array.");
            setAllGlobalTaxes([]);
          }
        } else {
          console.warn("Response status not 200. Setting an empty array.");
          setAllGlobalTaxes([]);
        }
      })
      .catch((error) => {
        console.error("Error in getGlobalTaxes:", error);
        setAllGlobalTaxes([]);
      });
  }, []);

  let extraElements = [];

  useEffect(() => {
    setAllTaxes([...firmTaxes, ...globaltaxes]);
  }, [firmTaxes, globaltaxes]);

 useEffect(() => {
  const missingElements = [];
  allTaxes.forEach((element) => {
    if (!allSelectedTaxes.includes(element)) {
      missingElements.push(element);
    }
  });

  // Use missingElements here if needed (e.g., set in state or log it)
  console.log(missingElements);

}, [allTaxes, allSelectedTaxes]); // add these as dependencies //issue of screen blank sort //miisig elemeents should not be returmed


  const [test, setTest] = useState([]);
  const testing = () => {
    details.map((data, index) => {
      setTest([...test, data]);
    });
  };

  useEffect(() => {
    testing();
  }, []);

useEffect(() => {
  const handleResize = () => setScreenWidth(window.innerWidth);
  window.addEventListener("resize", handleResize);
  return () => {
    window.removeEventListener("resize", handleResize);
  };
}, []); // <-- added []

  // const getClients = () => {
  //   getAllClients()
  //     .then((response) => {
  //       // Validate and extract the clients array
  //       if (response?.data?.client) {
  //         // Assuming the array is in 'response.data.client'
  //         const clientsArray = response.data.client; // Extract the actual array
  //         setClient(clientsArray); // Update state with the array
  //         setAllClients(clientsArray); // Update another state if needed
  //         console.log("Clients array fetched successfully:", clientsArray);
  //       } else {
  //         console.error("Unexpected response format:", response);
  //         setClient([]); // Fallback to an empty array
  //         setAllClients([]);
  //       }
  //     })
  //     .catch((error) => {
  //       console.error("Error fetching clients:", error);
  //       // Handle error state
  //       setClient([]);
  //       setAllClients([]);
  //     });
  // };

  const getClients = () => {
    getAllClients()
      .then((response) => {
        // Check if the response has the correct clients array
        const clientsArray = response?.data?.clients;

        if (Array.isArray(clientsArray)) {
          setClient(clientsArray); // Use this for dropdown population
          setAllClients(clientsArray); // Store full data if needed elsewhere
          console.log("✅ Clients fetched:", clientsArray);
        } else {
          console.error("❌ Unexpected response format:", response);
          setClient([]);
          setAllClients([]);
        }
      })
      .catch((error) => {
        console.error("❌ Error fetching clients:", error);
        setClient([]);
        setAllClients([]);
      });
  };

  useEffect(() => {
    getClients();
  }, []);

  const handleCurrency = (id) => {
    allCurrencies.map((data, i) => {
      if (i == id) {
        setCurr(data.value);
        setFrom(data.name);
      }
    });
  };

  const handleRecurring = () => {
    setRecurring(!recurring);
    if (form.invoiceDate) {
      !recurring && setShowRecurring(true);
    } else {
      setRecurring(false);
      ErrorToast("Select Invoice Date first");
    }
  };

  const handleTerms = (e) => {
    setTerms(e.target.value.split("\n"));
  };

  const handleShowDraft = () => {
    setDraft(true);
    setShowDraft(true);
  };

  const handleShowSetReminder = () => {
    !setReminder && setShowAddReminder(!showAddReminder);
    !setReminder && setForm({ ...form, reminder: {} });
    setSetReminder(!setReminder);
  };

  const formatDate = (dateString) => {
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
  };

  const handleDateChange = (event) => {
    const inputDate = event.target.value;
    const formattedDate = formatDate(inputDate);
    setCreatedDate(formattedDate);
  };

  // const handleChange = (e) => {
  //   console.log("Input Changed:", e.target.name, e.target.value);
  //   setForm({
  //     ...form,
  //     [e.target.name]: e.target.value,
  //     items: items,
  //     client: clientDetails,
  //     dueAmount: grandTotal,
  //     amountPaid: 0,
  //     firm: firmDetails,
  //     currency: curr,
  //     subTotal: parseFloat(subTotal.toFixed(2)),
  //     // recurringInvoice: false,
  //     // recurringInvoiceObj: {},
  //     // subTotal: includeTax ? parseFloat((total - addedtax.reduce((prev, curr) => prev + (total - (subTotal / (1 + ((Object.values(curr) / 100))))), 0))) : subTotal,
  //     total: total,
  //     roundOff: roundoff.toFixed(2),
  //     status: "Pending",
  //     termsNcondition: terms,
  //     partialPay: partialPay,
  //     incluTax: includeTax,
  //     invoiceNumber: finalNo.length > 2 ? finalNo : invoiceNumber,
  //     draft: false,
  //     cancel: false,
  //     delete: false,
  //     tax: taxApplied ? addedtax : [],
  //     taxAmt: taxAmt,
  //     orgId: orgId,
  //   });
  // };
  // const handleChange = (e) => {
  //   console.log("Input Changed:", e.target.name, e.target.value);
  //   e.stopPropagation();
  //   updateFormState({
  //     [e.target.name]: e.target.value,
  //     status: "Pending",
  //     draft: false,
  //     cancel: false,
  //     delete: false,
  //   });
  // }; //changing handle change
  const handleChange = (e) => {
    console.log("Input Changed:", e.target.name, e.target.value);
    e.stopPropagation();
    updateFormState((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
      status: "Pending",
      draft: false,
      cancel: false,
      delete: false,
    }));
  };

  // const handleSaveDraft = (e) => {
  //   console.log("Client Details before saving draft:", clientDetails); // Debug log
  //   setForm({
  //     ...form,
  //     [e.target.name]: e.target.value,
  //     items: items,
  //     client: clientDetails,
  //     dueAmount: grandTotal,
  //     amountPaid: 0,
  //     firm: firmDetails,
  //     currency: curr,
  //     subTotal: parseFloat(subTotal),
  //     // subTotal: includeTax ? parseFloat((total - addedtax.reduce((prev, curr) => prev + (total - (subTotal / (1 + ((Object.values(curr) / 100))))), 0))) : subTotal,
  //     total: grandTotal,
  //     roundOff: roundoff.toFixed(2),
  //     status: "Draft",
  //     termsNcondition: terms,
  //     partialPay: partialPay,
  //     incluTax: includeTax,
  //     invoiceNumber: finalNo.length > 2 ? finalNo : invoiceNumber,
  //     draft: true,
  //     cancel: false,
  //     delete: false,
  //     tax: taxApplied ? addedtax : [],
  //     taxAmt: taxAmt,
  //     orgId: orgId,
  //   });
  // };
  const handleSaveDraft = (e) => {
    console.log("Client Details before saving draft:", clientDetails); // Debug log
    updateFormState({
      [e.target.name]: e.target.value,
      status: "Draft",
      draft: true,
      cancel: false,
      delete: false,
    });
  };

  const saveDraft = () => {
    createInvoice(form).then((response) => {
      if (response.status === 201) {
        SuccessToast("Draft Saved");
        setTimeout(() => {
          history.push(
            `/${orgName}/dashboard/invoice/invoice-details/${response.data.data._id}`
          );
        }, 1000);
      } else {
        ErrorToast("something went wrong");
      }
    });
    setShowDraft(false);
  };

  const handleValidation = () => {
    console.log("Debugging Validation Function:");

    // Check for invoice number
    console.log("Invoice Number:", form.invoiceNumber);
    if (!form.invoiceNumber) {
      console.log("Validation Error: Invoice number is missing.");
      setValidated(true);
      return;
    }

    // Check for firm name
    console.log("Firm Details Name:", firmDetails.name);
    if (!firmDetails.name) {
      console.log("Validation Error: Firm name is missing.");
      setValidated(true);
      return;
    }

    // Check for client details
    console.log("Client Firm Name:", singleClient.clientFirmName);
    console.log("Client First Name:", singleClient.firstName);
    if (!singleClient.clientFirmName || !singleClient.firstName) {
      console.log("Validation Error: Client details are missing.");
      setValidated(true);
      return;
    }

    // Check for item unit price
    console.log(
      "Unit Price of Items:",
      form.items.map((item,index) => item.unitPrice)
    );
    if (form.items.some((item) => item.unitPrice === 0)) {
      console.log(
        "Validation Error: One or more items have a unit price of 0."
      );
      setValidation(true);
      return;
    }

    console.log("All validation checks passed.");
  };

  // console.log("form", form);

  const handleSave = async (e) => {
    console.log("handleSave being called");
    e.preventDefault();

    // Check form validity
    const testForm = e.currentTarget;
    console.log("test form", testForm);
    console.log("Checking form validity...");
    if (testForm.checkValidity() === false) {
      console.log("Form is invalid");
      const invalidFields = Array.from(testForm.elements).filter(
        (field) => !field.validity.valid
      );
      console.log("Invalid Fields:", invalidFields);
      invalidFields.forEach((field) => {
        console.log(`Field Name: ${field.name}, Value: ${field.value}`);
        console.log("Validation Error:", field.validationMessage);
      });

      e.preventDefault();
      e.stopPropagation();
      return;
    } else {
      console.log("Form is valid");
    }

    setValidated(true);
    showLoader();
    console.log("Form Object Before Save:", form);
    console.log("Client Object in Form:", form.client);

    // Validate required fields
    if (
      form.invoiceDate &&
      form.firm?.name &&
      form.client.email &&
      form.subTotal > 0 &&
      createdDate <= endDate
    ) {
      console.log("Validation passed. Proceeding to create invoice...");
      console.log("Debugging Fields in If Condition:");
      console.log("Invoice Date:", form.invoiceDate);
      console.log("Firm Name:", form.firm.name);
      console.log("Client Email:", form.client.email);
      console.log("Sub Total:", form.subTotal);
      console.log("Created Date:", createdDate);
      console.log("End Date:", endDate);

      try {
        const response = await createInvoice(form);
        console.log("Invoice API Response:", response);

        if (response.status === 201) {
          console.log("Invoice successfully created.");
          SuccessToast("Invoice created");

          const activityForm = {
            module: ["invoice", "firm", "client"],
            entityId: [response.data.data._id, firmId, selectedClientId],
            activity: "Invoice Created",
            activityDesc: `Invoice from ${form?.firm?.name} to ${
              form?.client?.clientFirmName
                ? form?.client?.clientFirmName
                : form?.client?.firstName
            } created`,
            createdDate: formattedDate,
            createdTime: formattedTime,
          };

          console.log("Recent Activity Form:", activityForm);
          addRecentActivity(activityForm);

          hideLoader();
          console.log("Navigating to invoice details page...");
          setTimeout(() => {
            history.push(`/${orgName}/dashboard/invoice/invoice-list`);
          }, 1000);
        } else {
          console.error("Unable to create invoice:", response);
          ErrorToast("Unable to create invoice");
          hideLoader();
        }
      } catch (error) {
        console.error("Error during invoice creation:", error);
        ErrorToast("Something went wrong");
        hideLoader();
      }
    } else {
      console.log("Validation failed. Debugging Fields in Else Condition:");
      console.log("Invoice Date:", form.invoiceDate);
      console.log("Firm Name:", form.firm.name);
      console.log("Client Email:", form.client.email);
      console.log("Sub Total:", form.subTotal);
      console.log("Created Date:", createdDate);
      console.log("End Date:", endDate);

      window.scrollTo(0, 0);
      ErrorToast("Fill all the required fields");
      hideLoader();
    }

    // Fetch all invoices
    console.log("Fetching all invoices...");
    try {
      const response = await getAllInvoices();
      console.log("Get All Invoices API Response:", response);

      if (response.status === 200) {
        console.log("Invoices fetched successfully.");
        console.log("First Invoice ID:", response.data.data[0]?._id);
        setInvoiceId(response.data.data[0]._id);
        setNotificationAdded([
          ...notificationAdded,
          "New invoice created",
          "Notif 2",
        ]);
      } else {
        console.warn("Unable to fetch invoices.");
        setInvoiceId("");
      }
    } catch (error) {
      console.error("Error fetching invoices:", error);
      setInvoiceId("");
    }
  };
  // const updateFormState = (overrides = {}) => {
  //   setForm({
  //     ...form,
  //     items: items,
  //     client: singleClient,
  //     clientEmail: singleClient?.email || "", // Ensure clientEmail is explicitly set
  //     dueAmount: grandTotal,
  //     amountPaid: 0,
  //     firm: firmDetails,
  //     currency: curr,
  //     subTotal: parseFloat(subTotal.toFixed(2)),
  //     total: grandTotal,
  //     roundOff: Number(roundoff.toFixed(2)),
  //     termsNcondition: terms,
  //     partialPay: partialPay,
  //     incluTax: includeTax,
  //     invoiceNumber: finalNo.length > 2 ? finalNo : invoiceNumber,
  //     tax: taxApplied ? addedtax : [],
  //     taxAmt: taxAmt,
  //     orgId: orgId,
  //     ...overrides, // Apply specific overrides
  //   });
  // };
  // const updateFormState = (overrides = {}) => {
  //   const sanitizedItems = items.map((item) => ({
  //     ...item,
  //     quantity: Number(item.quantity),
  //     unitPrice: Number(item.unitPrice),
  //     amount: Number(item.amount),
  //     taxRate: item.taxRate !== undefined ? Number(item.taxRate) : 0,
  //     discount: item.discount !== undefined ? Number(item.discount) : 0,
  //     hsn: item.hsn || "",
  //     sac: item.sac || "",
  //     desc: item.desc || "",
  //   }));

  //   const sanitizedTax = (taxApplied ? addedtax : []).map((tax) => ({
  //     ...tax,
  //     rate: typeof tax.rate === "string" ? tax.rate : String(tax.rate),
  //   }));

  //   const sanitizedTaxAmt = taxAmt.map((tax) => ({
  //     ...tax,
  //     amount:
  //       typeof tax.amount === "string"
  //         ? tax.amount
  //         : Number(tax.amount).toFixed(2),
  //   }));

  //   setForm({
  //     ...form,
  //     items: sanitizedItems,
  //     client: {
  //       ...singleClient,
  //       client_id: singleClient?._id,
  //       address: singleClient?.address || {
  //         address1: "",
  //         address2: "",
  //         city: "",
  //         state: "",
  //         country: "",
  //         pinCode: "",
  //       },
  //     },
  //     firm: {
  //       ...firmDetails,
  //       firmId: firmDetails?.firmId || "",
  //       address: firmDetails?.address || {
  //         address1: "",
  //         address2: "",
  //         city: "",
  //         state: "",
  //         country: "",
  //         pinCode: "",
  //       },
  //     },
  //     invoiceDate: invoiceDate, // <-- must exist in scope
  //     dueDate: dueDate,
  //     notes: notes,
  //     remark: remark,
  //     gstn: firmDetails?.taxId || "",

  //     dueAmount: parseFloat(grandTotal),
  //     amountPaid: 0,
  //     currency: "INR",
  //     curConvert: "1 USD = 83.5 INR",
  //     subTotal: parseFloat(subTotal.toFixed(2)),
  //     total: parseFloat(grandTotal),
  //     roundOff: parseFloat(roundoff.toFixed(2)),
  //     termsNcondition: terms,
  //     partialPay: partialPay,
  //     incluTax: includeTax,
  //     invoiceNumber: finalNo.length > 2 ? finalNo : invoiceNumber,
  //     tax: sanitizedTax,
  //     taxAmt: sanitizedTaxAmt,
  //     orgId: orgId,
  //     recurringInvoice: false,
  //     draft: false,
  //     allowTip: false,
  //     recurringInvoiceObj: {
  //       start_date: null,
  //       end_date: null,
  //     },
  //     ...overrides,
  //   });
  // };
  const updateFormState = (overrides = {}) => {
    const sanitizedItems = items.map((item,index) => ({
      ...item,
      quantity: Number(item.quantity),
      unitPrice: Number(item.unitPrice),
      amount: Number(item.amount),
      taxRate: item.taxRate !== undefined ? Number(item.taxRate) : 0,
      discount: item.discount !== undefined ? Number(item.discount) : 0,
      hsn: item.hsn || "",
      sac: item.sac || "",
      desc: item.desc || "",
    }));

    const sanitizedTax = (taxApplied ? addedtax : []).map((tax,index) => ({
      ...tax,
      rate: typeof tax.rate === "string" ? tax.rate : String(tax.rate),
    }));

    const sanitizedTaxAmt = taxAmt.map((tax) => ({
      ...tax,
      amount:
        typeof tax.amount === "string"
          ? tax.amount
          : Number(tax.amount).toFixed(2),
    }));

    setForm({
      ...form,
      items: sanitizedItems,
      client: {
        ...singleClient,
        client_id: singleClient?._id,
        phone: String(singleClient?.phone || ""), // ✅ Fixed: ensure string
        address: singleClient?.address || {
          address1: "",
          address2: "",
          city: "",
          state: "",
          country: "",
          pinCode: "",
        },
      },
      firm: {
        ...firmDetails,
        firmId: firmDetails?.firmId || "",
        phone: String(firmDetails?.phone || ""), // ✅ Fixed: ensure string
        address: firmDetails?.address || {
          address1: "",
          address2: "",
          city: "",
          state: "",
          country: "",
          pinCode: "",
        },
      },
      invoiceDate: invoiceDate,
      dueDate: dueDate || invoiceDate, // ✅ Fixed: fallback to invoiceDate
      notes: notes,
      remark: remark,
      gstn: firmDetails?.taxId || "",

      dueAmount: parseFloat(grandTotal),
      amountPaid: 0,
      currency: "INR",
      curConvert: "1 USD = 83.5 INR",
      subTotal: parseFloat(subTotal.toFixed(2)),
      total: parseFloat(grandTotal),
      roundOff: parseFloat(roundoff.toFixed(2)),
      termsNcondition: terms,
      partialPay: partialPay,
      incluTax: includeTax,
      invoiceNumber: finalNo.length > 2 ? finalNo : invoiceNumber,
      tax: sanitizedTax,
      taxAmt: sanitizedTaxAmt,
      orgId: orgId,
      recurringInvoice: false,
      draft: false,
      allowTip: false,
      recurringInvoiceObj: {
        start_date: null,
        end_date: null,
      },
      ...overrides,
    });
  };

  //ading function to test
  const invoiceOptions = () => {
    return (
      <>
        <Row
          className="mx-3 text-white bg-primary py-2 ps-2 pe-3 my-2"
          onMouseOver={handleChange}
          onClick={() => setShow(true)}
          style={{
            cursor: "pointer",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={9}>Preview</Col>
          <Col sm={1} className="text-end">
            <Tooltip title="Preview Invoice">
              <Link to="#" className="py-1 px-3 rounded  text-white me-2">
                <FiEye style={{ fontSize: "1rem", cursor: "pointer" }} />
              </Link>
            </Tooltip>
          </Col>
        </Row>

        <Row
          className="text-white bg-primary mx-3 py-2 ps-2 pe-3 my-2"
          onClick={() => handleShowDraft()}
          style={{
            cursor: "pointer",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={12}>Save Draft</Col>
        </Row>

        {/* <Row className="text-white bg-primary mx-3 py-2 ps-2 pe-3 my-2" style={{ cursor: "pointer", border: "1px solid #c8c9ca", borderRadius: "5px" }}>
          <Col sm={12}>Send Reminder</Col>
        </Row> */}

        {/* <Row
          className="text-dark mx-3 py-2 ps-2 pe-3 my-2"
          style={{
            cursor: "pointer",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={6} md={6}>
            Select Currency
          </Col>
          <Col sm={6} md={6}>
            <select
              className="w-100 rounded bg-white py-1 px-3 m-0"
              name="currency"
              onMouseOver={handleChange}
              onChange={(e) => handleCurrency(e.target.value)}
              style={{ border: "1px solid #c8c9ca80" }}
            >
              {allCurrencies.map((data, index) => (
                <option key={index} value={data.id}>
                  {data.name}
                </option>
              ))}
            </select>
          </Col>
        </Row> */}
        {/* <Row className="text-dark mx-3 py-2 ps-2 pe-3 my-2" onClick={() => handleRecurring()} style={{ cursor: "pointer", border: "1px solid #c8c9ca", borderRadius: "5px" }}>
          <Col sm={1} className="">
            <Form.Check.Input type="checkbox" onChange={() => setRecurring(!recurring)} checked={recurring} />
          </Col>
          <Col sm>Recurring Invoice</Col>
        </Row> */}
        {/* <Row
          className="text-dark mx-3 py-2 ps-2 pe-3 my-2"
          onClick={() => setIncludeTax(!includeTax)}
          style={{
            cursor: "pointer",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          <Col sm={1}>
            <Form.Check.Input
              type="checkbox"
              onChange={() => setIncludeTax(!includeTax)}
              style={{ cursor: "pointer" }}
              checked={includeTax}
            />
          </Col>
          <Col sm>Price Including Tax</Col>
        </Row> */}
        {/* <Row className="text-dark mx-3 py-2 ps-2 pe-3 my-2" onClick={() => setPartialPay(!partialPay)} style={{ cursor: "pointer", border: "1px solid #c8c9ca", borderRadius: "5px" }}>
          <Col sm={1}>
            <Form.Check.Input type="checkbox" onChange={() => setPartialPay(!partialPay)} style={{ cursor: "pointer" }} checked={partialPay} />
          </Col>
          <Col sm>Allow Parital Payment</Col>
        </Row> */}
        {/* <Row
          className="text-dark mx-3 py-2 ps-2 pe-3 my-2"
          onClick={handleShowSetReminder}
          style={{
            cursor: "pointer",
            border: "1px solid #c8c9ca",
            borderRadius: "5px",
          }}
        >
          {/* <Col sm={1}>
            <Form.Check.Input
              type="checkbox"
              onChange={handleShowSetReminder}
              style={{ cursor: "pointer" }}
              checked={setReminder}
            />
          </Col>
          <Col sm>Add Reminder</Col> */}
        {/* </Row> */} 

        {/* <Row className="text-dark mx-3 py-2 ps-2 pe-3 my-2" onClick={() => setAdjustPayment(!adjustPayment)} style={{ cursor: "pointer", border: "1px solid #c8c9ca", borderRadius: "5px" }}>
          <Col sm={1}>
            <Form.Check.Input type="checkbox" onChange={() => setAdjustPayment(!adjustPayment)} style={{ cursor: "pointer" }} checked={adjustPayment === true} />
          </Col>
          <Col sm>Adjust Payment</Col>
        </Row> */}
        {/* <Row className="text-dark mx-3 py-2 ps-2 pe-3 my-2" onClick={() => setTip(!tip)} style={{ cursor: "pointer", border: "1px solid #c8c9ca", borderRadius: "5px" }}>
          <Col sm={1}>
            <Form.Check.Input type="checkbox" onChange={() => setTip(!tip)} style={{ cursor: "pointer" }} checked={tip} />
          </Col>
          <Col sm>Allow Tip</Col>
        </Row> */}
      </>
    );
  };

  // const getSingleClient = async (clientId) => {
  //   console.log("getClientById called with clientId:", clientId);
  //   id ? setSelectedClientId(id) : setSelectedClientId(clientId);
  //   let url = id
  //     ? `${API}/client/singleUser/${id}`
  //     : `${API}/client/singleUser/${clientId}`;
  //   const config = {
  //     method: "GET",
  //     url: url,
  //     headers: {
  //       "Content-Type": "application/json",
  //       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
  //       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
  //     },
  //   };
  //   try {
  //     const response = await axios(config);
  //     console.log("Response from getClientById:", response);

  //     // Check if the response structure is valid
  //     if (response && response.data && response.data.data) {
  //       const clientData = response.data.data; // The single client object
  //       console.log("Client data received:", clientData);
  //       const clientAddress = clientData.address || {}; // Default to empty object if undefined

  //       // Update states with the received data
  //       setSingleClient(clientData);
  //       console.log("data in single client ", clientData);
  //       setClientAdd(clientAddress);
  //       console.log("data in signle client after client data", singleClient);
  //       console.log("Client Data Before Setting Details:", singleClient[0]);
  //       console.log("single client", singleClient[0]?.email);
  //       setClientDetails({
  //         clientFirmName: singleClient[0]?.clientFirmName || "",
  //         firstName: singleClient[0]?.firstName || "",
  //         lastName: singleClient[0]?.lastName || "",
  //         taxId: singleClient[0]?.taxId || "",
  //         phone: singleClient[0]?.phone || "",
  //         email: singleClient[0]?.email || "",
  //         address: singleClient[0]?.address || {},
  //         client_id: singleClient[0]?._id || "",
  //       });
  //     } else {
  //       console.error("Unexpected response format:", response);
  //       throw new Error("Invalid response structure");
  //     }
  //   } catch (error) {
  //     console.error("Error in getClientById:", error);

  //     // Reset states to default values in case of error
  //     setSingleClient(null);
  //     setClientAdd({});
  //     // setClientDetails({
  //     //   clientFirmName: "",
  //     //   firstName: "",
  //     //   lastName: "",
  //     //   taxId: "",
  //     //   phone: "",
  //     //   email: "",
  //     //   address: {},
  //     //   client_id: "",
  //     // });
  //   }
  // };
  useEffect(() => {
    console.log("Updated Client Details:", clientDetails);
  }, [clientDetails]);

  // const getSingleClient = async (clientId) => {
  //   try {
  //     console.log("Fetching client details for ID:", clientId);
  //     const response = await getClientById(clientId);
  //     const clientData = response?.data?.data[0]; // Extract the client object from the array

  //     if (clientData) {
  //       setSingleClient(clientData);
  //       console.log("Updated singleClient state:", clientData);
  //     } else {
  //       console.error("No client data received");
  //     }
  //   } catch (error) {
  //     console.error("Error fetching client details:", error);
  //     setSingleClient({});
  //   }
  // };
  const getSingleClient = async (clientId) => {
    try {
      console.log("Fetching client details for ID:", clientId);
      const response = await getClientById(clientId);
      const clientData = response?.data?.client; // Extract the client object from the array

      if (clientData) {
        // Map _id to client_id
        const transformedClientData = {
          ...clientData,
          client_id: clientData._id, // Add client_id field //changed client data id to go as client_id instead of _id
        };

        setSingleClient(transformedClientData);
        console.log(
          "Updated singleClient state with client_id:",
          transformedClientData
        );
      } else {
        console.error("No client data received");
      }
    } catch (error) {
      console.error("Error fetching client details:", error);
      setSingleClient({});
    }
  };

  console.log("Client Details After Setting:", clientDetails);
  console.log("value in single client", singleClient);

  //    useEffect(() => {
  //      getSingleClient();
  //  }, []);

  const addNewItem = () => {
    const newItems = {
      itemName: "",
      desc: "",
      discount: 0,
      ...(showHSNColumn && { hsn: "" }),
      ...(showSACColumn && { sac: "" }),
      // ...(showDiscountColumn && { discount: 0 }),
      taxRate: 0,
      amount: 0,
      quantity: 0,
      unitPrice: 0,
    };
    setItems([...items, newItems]);
    console.log("items at addNew item", items);
  };

  const onInputChange = (ind, itemValue) => {
    setItems((prevItems) => {
      const newItems = [...prevItems];
      const index = newItems.findIndex((_, i) => i === ind);

      if (index !== -1) {
        const updatedItem = { ...newItems[index], ...itemValue };

        // Calculate amount dynamically and ensure it's a number
        if (
          itemValue.quantity !== undefined ||
          itemValue.unitPrice !== undefined
        ) {
          const quantity = Number(itemValue.quantity ?? updatedItem.quantity);
          const unitPrice = Number(
            itemValue.unitPrice ?? updatedItem.unitPrice
          );

          updatedItem.amount = Number(quantity * unitPrice || 0); // Ensure it's a number
        }

        newItems[index] = updatedItem;
      }

      console.log("Items after input change (with updated amount):", newItems);
      return newItems;
    });
  };
window.onerror = function (message, source, lineno, colno, error) {
  console.error("📛 Global error:", { message, source, lineno, colno, error });
};

  const handleDeleteRow = (index) => {
    setItems(items.filter((data, i) => i != index));
  };

  const handleShowHSN = () => {
    setShowSACColumn(false);
    setShowHSNColumn(true);
  };

  const handleShowSAC = () => {
    setShowHSNColumn(false);
    setShowSACColumn(true);
  };

  const [dropIndex, setDropIndex] = useState(null);

  const newLocal = <Link to="#" onClick={() => setShowFirm(true)}>
    {/* <span
      className="py-1 px-2 m-0 mt-2 bg-primary text-white"
      style={{ cursor: "pointer", borderRadius: "5px" }}
    >
      Add new Firm
    </span> */}
  </Link>;
  // console.log("form", recurring);

  return (
    <div
      className="m-0 p-0 form-wrapper"
      onClick={() => isOpenItems && setIsOpenItems(false)}
    >
      <SubHeader title="Create Invoice" />
      <div className="mx-3 p-0 mt-2  form-css">
        <div
          className="row mx-2 mb-5 "
          style={{
          
            fontSize: "0.8rem",
            zIndex:3,
          }}
        >
          <Col
            sm={8}
            className=" py-3 px-2 bg-white rounded"
            style={{ width: screenWidth >= breakPoint ? "75%" : "95%" }}
          >
            <Form noValidate validated={validated} onSubmit={handleSave}>
              <div>
                <span className="fs-5 ms-3 fw-semibold">Invoice Details</span>
                <Row className="w-100 my-2 mx-3">
                  <Col
                    sm={3}
                    className="py-2 px-2"
                    style={{ border: "1px solid #c8c9ca", borderRadius: "5px" }}
                  >
                    <Form.Group>
                      <span className="m-0 p-0 d-inline">Created Date: </span>
                      <Form.Control
                        type="date"
                        name="createdDate"
                        min={new Date().toISOString().split("T")[0]} // 👈 prevent past dates
                        className="m-0 p-0 ps-2 py-1"
                        onInput={(e) => setCreatedDate(e.target.value)}
                        onChange={handleChange}
                        required
                      />
                      <Form.Control.Feedback type="invalid" />
                    </Form.Group>

                    <Form.Group>
                      <span className="m-0 p-0 d-inline">Invoice Date: </span>
                      <Form.Control
                        type="date"
                        name="invoiceDate"
                        min={new Date().toISOString().split("T")[0]} // 👈 prevent past dates
                        className="m-0 p-0 ps-2 py-1"
                        value={invoiceDate}
                        onChange={(e) => {
                          console.log(
                            "Input Changed:",
                            e.target.name,
                            e.target.value
                          );
                          setInvoiceDate(e.target.value);
                          updateFormState({
                            invoiceDate: e.target.value,
                            status: "Pending",
                            draft: false,
                            cancel: false,
                            delete: false,
                          });
                        }}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col
                    sm={3}
                    className="py-2 px-2 mx-2"
                    style={{ border: "1px solid #c8c9ca", borderRadius: "5px" }}
                  >
                    <p className="m-0 p-0">Due Date: </p>
                    <Form.Control
                      type="date"
                      name="dueDate"
                      min={Math.max(
                        new Date().toISOString().split("T")[0],
                        createdDate || ""
                      )} // 👈 Prevent past AND ensure not before createdDate
                      value={endDate}
                      onChange={(e) => {
                        setEndDate(e.target.value);
                        handleChange(e);
                      }}
                      className="m-0 p-0 ps-2 py-1"
                    />
                    {endDate && createdDate && endDate < createdDate && (
                      <p className="m-0 p-0 text-danger">
                        Due date cannot be before the Invoice Date
                      </p>
                    )}
                  </Col>

                  <Col sm={2} className="m-0 p-0"></Col>
                  <Col sm={3} className="text-end">
                    <span className="m-0 p-0 w-100 text-end fs-3">
                      Invoice:
                      {firmDetails?.name ? (
                        <span className="m-0 p-0 text-primary text-end fs-4">
                          {invoicePrefix}-
                          <input
                            type="text"
                            className="text-primary invoiceNumberInput"
                            value={editedInvoiceNumber}
                            onChange={handleChangeInvoiceNumber}
                            onKeyDown={handleKeyDown}
                            style={{
                              border: "none",
                              borderBottom: "1px solid #8080805c",
                              width: "50px",
                            }}
                          />
                        </span>
                      ) : (
                        <span className="m-0 p-0 text-primary text-end fs-4"></span>
                      )}
                    </span>
                  </Col>
                </Row>
              </div>
              <div
                className="row my-3 mx-1 pb-4"
                style={{ borderBottom: "1px solid #c8c9ca" }}
              >
                <Col sm={6}>
                  <Form>
                    <Form.Group>
                      <Form.Label className="fw-semibold m-0 p-0">
                        Invoice From*
                      </Form.Label>
                      <Form.Control
                        as="select"
                        className={`${
                          validateFirm ? "border border-danger" : ""
                        } mb-2`}
                        onChange={(e) => {
                          console.log("Selected Firm ID:", e.target.value); // Log selected firm ID
                          getSingleFirm(e.target.value); // Call function with selected firm ID
                        }}
                        style={{
                          border: "1px solid #c8c9ca",
                          borderRadius: "5px",
                        }}
                        placeholder="Select Firm"
                        required
                      >
                        <option value="">Select Firm</option>{" "}
                        {/* Default placeholder */}
                        {allFirms.map((data, index) => (
                          <option key={index} value={data._id}>
                            {data.FirmName} {/* Use FirmName for display */}
                          </option>
                        ))}
                      </Form.Control>

                      {/* <OurFirms
                        onSelectFirm={(id) => {
                          console.log(
                            "[Parent Component] Selected Firm ID:",
                            id
                          ); // Log only from the parent
                          setFirmDetails(getSingleFirm(id)); // Perform your operation
                        }}
                      /> */}

                      <Form.Control.Feedback type="invalid">
                        required
                      </Form.Control.Feedback>
                      {newLocal}
                    </Form.Group>
                  </Form>
                </Col>
                {!id && !editId && (
                  <Col sm={6}>
                    <Form>
                      <Form.Group>
                        <Form.Label className="fw-semibold m-0 p-0">
                          Invoice To*
                        </Form.Label>
                        <Form.Control
                          as="select"
                          type="select"
                          className="mb-2"
                          name="clientName"
                          onChange={(e) => getSingleClient(e.target.value)}
                          style={{
                            border: "1px solid #c8c9ca",
                            borderRadius: "5px",
                          }}
                          required
                        >
                          <option value={selectedClient}>Select Client</option>
                          {Array.isArray(client) &&
                            client.map((data, index) => {
                              const key = data._id || index;
                              console.log(
                                `Rendering Client with Key: ${key}`,
                                data
                              );
                              return (
                                <option key={key} value={data._id}>
                                  {data.clientFirmName
                                    ? data.clientFirmName
                                    : `${data.firstName || ""} ${
                                        data.lastName || ""
                                      }`}
                                </option>
                              );
                            })}
                        </Form.Control>
                        <Form.Control.Feedback type="invalid">
                          required
                        </Form.Control.Feedback>
                        {/* <Link to="#" onClick={() => setShowClient(true)}>
                          <span
                            className="py-1 px-2 m-0 mt-2 bg-primary text-white"
                            style={{ cursor: "pointer", borderRadius: "5px" }}
                          >
                            Add new client
                          </span>
                        </Link> */}
                      </Form.Group>
                    </Form>
                  </Col>
                )}
              </div>
              <div
                className="row ms-4 my-3 pb-4"
                style={{ borderBottom: "1px solid #c8c9ca" }}
              >
                <Col md={6} sm={12}>
                  <div className="my-2">
                    <Row>
                      <span
                        className="m-0 p-0 fw-semibold"
                        style={{ fontSize: "0.8rem" }}
                      >
                        From:{" "}
                      </span>
                    </Row>
                  </div>
                  <div>
                    <Row>
                      <Col
                        sm={11}
                        md={6}
                        className="p-2"
                        style={{
                          border: "1px solid #e5e5e5",
                          borderRadius: "5px",
                        }}
                      >
                        <span className="m-0 p-0 fw-semibold">Name: </span>
                        <div
                          className="m-0 p- d-inline"
                          onChange={handleChange}
                          name="firmName"
                        >{`${
                          firmDetails === undefined ||
                          firmDetails.name === undefined
                            ? ""
                            : firmDetails.name
                        }`}</div>
                      </Col>
                      <Col
                        sm={11}
                        md={5}
                        className="p-2 ms-2"
                        style={{
                          border: "1px solid #e5e5e5",
                          borderRadius: "5px",
                        }}
                      >
                        <span className="m-0 p-0 fw-semibold">Phone No: </span>
                        <div
                          className="m-0 p-0 d-inline"
                          name="firmphone"
                          onChange={handleChange}
                        >
                          {firmDetails.phone === undefined
                            ? ""
                            : firmDetails.phone}
                        </div>
                      </Col>
                      <Col
                        sm={12}
                        className="p-2 my-2"
                        style={{
                          width: "93%",
                          maxWidth: "93%",
                          border: "1px solid #e5e5e5",
                          borderRadius: "5px",
                        }}
                      >
                        <span className="m-0 p-0 fw-semibold">Email: </span>
                        <div
                          className="m-0 p-0 d-inline"
                          name="firmEmail"
                          onChange={handleChange}
                        >
                          {firmDetails.email === undefined
                            ? ""
                            : firmDetails.email}
                        </div>
                      </Col>
                      <Col
                        sm={12}
                        className="p-2 my-2"
                        style={{
                          width: "93%",
                          maxWidth: "93%",
                          border: "1px solid #e5e5e5",
                          borderRadius: "5px",
                        }}
                      >
                        <span className="m-0 p-0 fw-semibold">GST: </span>
                        <div
                          className="m-0 p-0 d-inline"
                          name="firmGst"
                          onChange={handleChange}
                          style={{ textTransform: "uppercase" }}
                        >
                          {firmDetails.taxId === undefined
                            ? ""
                            : firmDetails.taxId}
                        </div>
                      </Col>
                    </Row>
                    <Row>
                      <Col
                        sm={12}
                        md={11}
                        className="p-2"
                        style={{
                          width: "93%",
                          maxWidth: "93%",
                          border: "1px solid #e5e5e5",
                          borderRadius: "5px",
                        }}
                      >
                        <span className="m-0 p-0 fw-semibold">Address: </span>
                        <div className="m-0 mt-1 p-0" name="firmAddress">
                          <p className="m-0 p-0">
                            {firmAdd === undefined ||
                            firmAdd.address1 === undefined
                              ? ""
                              : firmAdd.address1}
                          </p>
                          <p className="m-0 p-0">
                            {firmAdd === undefined ||
                            firmAdd.address2 === undefined
                              ? ""
                              : firmAdd.address2}
                          </p>
                          <p className="m-0 p-0">
                            {`${
                              firmAdd === undefined ||
                              firmAdd.city === undefined
                                ? ""
                                : `${firmAdd.city}, `
                            } 
                               ${
                                 firmAdd === undefined ||
                                 firmAdd.state === undefined
                                   ? ""
                                   : `${firmAdd.state}, `
                               } 
                               ${
                                 firmAdd === undefined ||
                                 firmAdd.country === undefined
                                   ? ""
                                   : `${firmAdd.country}, `
                               } 
                               ${
                                 firmAdd === undefined ||
                                 firmAdd.pinCode === undefined
                                   ? ""
                                   : `${firmAdd.pinCode}, `
                               }`}
                          </p>
                        </div>
                      </Col>
                    </Row>
                  </div>
                </Col>
                <Col md={6} sm={12}>
                  <div className="my-2">
                    <Row>
                      <span
                        className="m-0 p-0 fw-semibold"
                        style={{ fontSize: "0.8rem" }}
                      >
                        To:{" "}
                      </span>
                    </Row>
                  </div>
                  {/* <Row>
                    <Col
                      sm={11}
                      md={6}
                      className="p-2"
                      style={{
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Name: </span>
                      {singleClient.clientFirmName
    ? singleClient.clientFirmName
    : `${singleClient.firstName || ""} ${singleClient.lastName || ""}`}
                      {/* <div className="m-0 p-0 d-inline ms-1" name="name" onChange={handleChange}>{`${singleClient.firstName === undefined ? '' : singleClient.firstName + ' ' + singleClient.lastName}`}</div> */}
                  {/* </Col>
                    <Col
                      sm={11}
                      md={5}
                      className="p-2 ms-2"
                      style={{
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Phone No: </span>
                      <div
                        className="m-0 p-0 d-inline ms-1"
                        name="phone"
                        onChange={handleChange}
                      >
                        {singleClient.phone === undefined
                          ? ""
                          : singleClient.phone}
                      </div>
                    </Col>
                    <Col
                      className="p-2 my-2"
                      style={{
                        width: "93%",
                        maxWidth: "93%",
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Email: </span>
                      <div
                        className="m-0 p-0 d-inline ms-1"
                        name="email"
                        onChange={handleChange}
                      >
                        {singleClient.email === undefined
                          ? ""
                          : singleClient.email}
                      </div>
                    </Col>
                    <Col
                      sm={12}
                      className="p-2 my-2"
                      style={{
                        width: "93%",
                        maxWidth: "93%",
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">GST: </span>
                      <div
                        className="m-0 p-0 d-inline ms-1"
                        name="gst"
                        onChange={handleChange}
                        style={{ textTransform: "uppercase" }}
                      >
                        {singleClient.taxId === undefined
                          ? ""
                          : singleClient.taxId}
                      </div>
                    </Col>
                  </Row>
                  <Row>
                    <Col
                      sm={12}
                      md={11}
                      className="p-2"
                      style={{
                        width: "93%",
                        maxWidth: "93%",
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Address: </span>
                      <div className="m-0 mt-1 p-0" name="address">
                        <p className="m-0 p-0">
                          {clientAdd.address1 === undefined
                            ? ""
                            : clientAdd.address1}
                        </p>
                        <p className="m-0 p-0">
                          {clientAdd.address2 === undefined
                            ? ""
                            : clientAdd.address2}
                        </p>
                        <p className="m-0 p-0">
                          {`${
                            clientAdd.city === undefined
                              ? ""
                              : `${clientAdd.city}, `
                          } 
                               ${
                                 clientAdd.state === undefined
                                   ? ""
                                   : `${clientAdd.state}, `
                               } 
                               ${
                                 clientAdd.country === undefined
                                   ? ""
                                   : `${clientAdd.country}, `
                               } 
                               ${
                                 clientAdd.pinCode === undefined
                                   ? ""
                                   : `${clientAdd.pinCode}, `
                               }`}
                        </p>
                      </div>
                    </Col>
                  </Row> */}
                  <Row>
                    <Col
                      sm={11}
                      md={6}
                      className="p-2"
                      style={{
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Name: </span>
                      {console.log("singleClient:", singleClient)}
                      {console.log(
                        "clientFirmName:",
                        singleClient?.clientFirmName
                      )}
                      <div className="m-0 p-0 d-inline ms-1">
                        {singleClient?.clientFirmName
                          ? singleClient.clientFirmName
                          : `${singleClient?.firstName || ""} ${
                              singleClient?.lastName || ""
                            }`}
                      </div>
                    </Col>
                    <Col
                      sm={11}
                      md={5}
                      className="p-2 ms-2"
                      style={{
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Phone No: </span>
                      {console.log("Phone:", singleClient?.phone)}
                      <input
                        type="text"
                        className="m-0 p-0 d-inline ms-1"
                        name="phone"
                        value={singleClient?.phone || ""}
                        onChange={(e) => handleChange(e)} // Trigger handleChange on edit
                        style={{
                          border: "none",
                          outline: "none",
                          width: "100%",
                        }}
                      />
                    </Col>
                    <Col
                      sm={12}
                      className="p-2 my-2"
                      style={{
                        width: "93%",
                        maxWidth: "93%",
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Email: </span>
                      {console.log("Email:", singleClient?.email)}
                      <input
                        type="text"
                        className="m-0 p-0 d-inline ms-1"
                        name="clientEmail"
                        value={singleClient?.email || ""}
                        onChange={(e) => handleChange(e)} // Trigger handleChange on edit
                        style={{
                          border: "none",
                          outline: "none",
                          width: "100%",
                        }}
                      />
                    </Col>
                    <Col
                      sm={12}
                      className="p-2 my-2"
                      style={{
                        width: "93%",
                        maxWidth: "93%",
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">GST: </span>
                      {console.log("GST Tax ID:", singleClient?.taxId)}
                      <div
                        className="m-0 p-0 d-inline ms-1"
                        style={{ textTransform: "uppercase" }}
                      >
                        {singleClient?.taxId || ""}
                      </div>
                    </Col>
                  </Row>

                  <Row>
                    <Col
                      sm={12}
                      md={11}
                      className="p-2"
                      style={{
                        width: "93%",
                        maxWidth: "93%",
                        border: "1px solid #e5e5e5",
                        borderRadius: "5px",
                      }}
                    >
                      <span className="m-0 p-0 fw-semibold">Address: </span>
                      {console.log("Address:", singleClient?.address)}
                      <div className="m-0 mt-1 p-0">
                        <p className="m-0 p-0">
                          {singleClient?.address?.address1 || ""}
                        </p>
                        <p className="m-0 p-0">
                          {singleClient?.address?.address2 || ""}
                        </p>
                        <p className="m-0 p-0">
                          {`${singleClient?.address?.city || ""}, ${
                            singleClient?.address?.state || ""
                          }, ${singleClient?.address?.country || ""}, ${
                            singleClient?.address?.pinCode || ""
                          }`}
                        </p>
                      </div>
                    </Col>
                  </Row>
                </Col>
              </div>
              <Col
                sm={3}
                className="ms-4 py-3 px-2 mx-2"
                style={{
                  position: "relative",
                  border: "1px solid #c8c9ca",
                  borderRadius: "5px",
                }}
              >
                <span className="m-0 p-0 fw-semibold">Tax: </span>
                <span
                  className="m-0 ms-3 my-2 p-0 py-2 px-4 bg-primary text-white"
                  onClick={calculateTax}
                  style={{ borderRadius: "5px", cursor: "pointer" }}
                >
                  <span className="m-0 p-0">Apply Taxes</span>
                </span>
              </Col>
              <div
                className="row mx-4 mt-4 pb-3"
                style={{ borderBottom: "1px solid #c8c9ca" }}
              >
                <Row className="m-0 mb-2 p-0">
                  <Col sm={9} className="m-0 p-0">
                    <span
                      className="m-0 mb-3 p-0 fw-semibold"
                      style={{ fontSize: "0.8rem" }}
                    >
                      Item Details*
                    </span>
                    {validation && (
                      <>
                        {form.items[items.length - 1].unitPrice < 1 ? (
                          <p
                            className="m-0 p-0 text-danger"
                            style={{ fontSize: "0.7rem" }}
                          >
                            reqiured
                          </p>
                        ) : (
                          <p style={{ display: "none" }}>iojoijojio </p>
                        )}
                      </>
                    )}
                  </Col>
                  <Col
                    className="m-0 p-0 pt-2 text-primary text-end"
                    onClick={() => setShowTaxNDiscount(true)}
                    style={{ cursor: "pointer" }}
                  >
                    <span className="m-0 py-1 px-3 rounded bg-primary text-white fw-semibold">
                      Customize
                    </span>
                  </Col>
                </Row>
                <div className="m-0 p-0 table-responsive">
                  <table className="w-100">
                    <thead
                      className="bg-primary p-2 text-white"
                      style={{
                        borderBottom: "1px solid #c8c9ca",
                        borderRadius: "10px 0 10px 0",
                      }}
                    >
                      <th
                        className="ps-2"
                        style={{ borderRadius: "10px 0 0 0" }}
                      >
                        Item
                      </th>
                      {showHSNColumn ? (
                        <th className="text-center ps-2">HSN</th>
                      ) : null}
                      {showSACColumn ? (
                        <th className="text-center ps-2">SAC</th>
                      ) : null}
                      <th className="text-center">Qty</th>
                      <th className="text-start">Price</th>
                      {showTaxColumn ? (
                        <th className="text-center">Tax</th>
                      ) : null}
                      {showDiscountColumn ? (
                        <th className="text-center">Discount (%)</th>
                      ) : null}
                      <th className="text-start ps-3">Amount</th>
                      <th
                        className="pe-2"
                        style={{ borderRadius: "0 10px 0 0" }}
                      >
                        Actions
                      </th>
                    </thead>
                    <tbody>
                      {items.map((data, i) => {
                        return (
                          <InvoiceTable
                            // includeTax={includeTax}
                            setIncludeTax={setIncludeTax} // include tax state
                            itemId={data.id}
                            index={i}
                            firmId={firmId}
                            setAllProducts={setAllProducts}
                            allProducts={allProducts}
                            dropIndex={dropIndex}
                            validateFirm={validateFirm}
                            setValidated={setValidateFirm}
                            setDropIndex={setDropIndex}
                            setShowCreateProducts={setShowCreateProducts}
                            allItems={items}
                            setValidateFirm={setValidateFirm}
                            includeTax={includeTax}
                            taxApplied={taxApplied}
                            taxTotal={taxRates}
                            items={data}
                            key={data.id}
                            handleChange={handleChange}
                            showHSNColumn={showHSNColumn}
                            showTaxColumn={showTaxColumn}
                            showDiscountColumn={showDiscountColumn}
                            showSACColumn={showSACColumn}
                            isOpenItems={isOpenItems}
                            setIsOpenItems={setIsOpenItems}
                            onInputChange={onInputChange}
                            handleDeleteRow={handleDeleteRow}
                            {...data}
                            allTaxes={allTaxes}
                          />
                        );
                      })}
                      <div>
                        <Tooltip title="Add new row">
                          <Link to="#" onClick={handleChange}>
                            <MdAddCircle
                              className="fs-3 mt-1 text-primary"
                              onClick={addNewItem}
                              style={{ cursor: "pointer" }}
                            />
                          </Link>
                        </Tooltip>
                      </div>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="mx-4 my-3 p-0 row">
                <Col className="text-start py-2 px-0" style={{ width: "40%" }}>
                  <span className="m-0 p-0 fw-semibold">Add Remark</span>
                  <div
                    className="m-0 my-2"
                    style={{ border: "1px solid #c8c9ca", borderRadius: "5px" }}
                  >
                    <div className="">
                      <Form.Control
                        type="text"
                        name="remark"
                        as="textarea"
                        rows={1}
                        onChange={handleChange}
                        placeholder="Add Remark"
                        className="border-0"
                      />
                    </div>
                  </div>
                  <span className="m-0 p-0 fw-semibold">Add Note</span>
                  <div
                    className="m-0 my-2"
                    style={{ border: "1px solid #c8c9ca", borderRadius: "5px" }}
                  >
                    <div className="">
                      <Form.Control
                        type="text"
                        name="notes"
                        as="textarea"
                        rows={1}
                        onChange={handleChange}
                        placeholder="Add Note"
                        className="border-0"
                      />
                    </div>
                  </div>
                  <span className="m-0 p-0 fw-semibold">
                    Terms & Conditions
                  </span>
                  <div
                    className="m-0 my-2"
                    style={{ border: "1px solid #c8c9ca", borderRadius: "5px" }}
                  >
                    <div className="">
                      <Form.Control
                        type="text"
                        name="termsNcondition"
                        as="textarea"
                        rows={5}
                        onInput={handleChange}
                        onChange={handleTerms}
                        placeholder="Add Terms & Conditions"
                        className="border-0"
                      />
                    </div>
                  </div>
                </Col>
                <Col
                  className="text-start m-0 ms-5 py-2 px-0"
                  style={{ width: "50%" }}
                >
                  <span className="m-0 p-0 me-3 fw-semibold">Total</span>
                  <div
                    className="m-0 my-2 py-3 px-0"
                    style={{ border: "1px solid #c8c9ca", borderRadius: "5px" }}
                  >
                    <div className="mt-2 p-0" style={{ fontSize: "0.8rem" }}>
                      <Row className="m-0 px-0 text-end">
                        <Col sm={8} className="text-end">
                          Subtotal:{" "}
                        </Col>
                        <Col
                          sm={4}
                          className="text-end"
                          name="subTotal"
                          style={{ maxWidth: "100%", overflowX: "scroll" }}
                        >
                          {curr}
                          {subTotal}
                          {/* {basePrice.toFixed(2)} */}
                        </Col>
                      </Row>
                      {showDiscountColumn ? (
                        <Row className="m-0 px-0 text-end">
                          <Col sm={8} className="text-end">
                            Discount:{" "}
                          </Col>
                          <Col
                            sm={4}
                            className="text-end"
                            name="subTotal"
                            style={{ maxWidth: "100%", overflowX: "scroll" }}
                          >
                            {`${curr} ${(subTotal - discountedPrice).toFixed(
                              2
                            )}`}
                          </Col>
                        </Row>
                      ) : null}
                      {console.log("itemstaxTotal value:", itemstaxTotal)}
                      {itemstaxTotal > 0 && (
                        <Row className="m-0 px-0 text-end">
                          <Col sm={8} className="text-end">
                            Tax:{" "}
                          </Col>
                          <Col
                            sm={4}
                            className="text-end"
                            name="subTotal"
                            style={{ maxWidth: "100%", overflowX: "scroll" }}
                          >
                            {curr} {itemstaxTotal.toFixed(2)}
                          </Col>
                        </Row>
                      )}
                      {addedtax.map((data, index) => (
                        <Row
                          className="m-0 p-0"
                          style={{ display: !taxApplied && "none" }}
                          key={index}
                        >
                          <Col sm={8} className="text-end">
                            {Object.keys(data)}:
                          </Col>
                          <Col
                            sm={4}
                            className="text-end"
                            name="tax"
                            style={{ maxWidth: "100%", overflowX: "scroll" }}
                          >
                            {`${curr} `}
                            {parseFloat(
                              (Object.values(data) / 100) * basePrice
                            ).toFixed(2)}
                          </Col>
                        </Row>
                      ))}
                      <Row className="m-0 px-0 text-end">
                        <Col sm={8} className="text-end">
                          Roundoff:{" "}
                        </Col>
                        <Col
                          sm={4}
                          className="text-end"
                          name="subTotal"
                          style={{ maxWidth: "100%", overflowX: "scroll" }}
                        >
                          {roundOperation} {curr} {roundoff.toFixed(2)}
                        </Col>
                      </Row>
                      <Row className="m-0 p-0 text-primary py-1 bg-soft-primary fw-semibold">
                        <Col sm={8} className="text-end">
                          Total:{" "}
                        </Col>
                        <Col
                          sm={4}
                          className="text-end"
                          name="total"
                          style={{ maxWidth: "100%", overflowX: "scroll" }}
                        >
                          {curr} {grandTotal.toFixed(2)}
                        </Col>
                      </Row>
                    </div>
                  </div>
                  <Row className="mt-5">
                    <Col sm={6}></Col>
                    <Col
                      sm={6}
                      className="mt-5"
                      style={{
                        alignItems: "end",
                        display: "flex",
                        justifyContent: "flex-end",
                      }}
                    >
                      <button
                        type="submit"
                        className="m-0 p-0 border border-none bg-white"
                      >
                        <span
                          className="ms-2 py-2 px-3 rounded bg-primary text-white"
                          onClick={handleValidation}
                          onMouseOver={handleChange}
                          style={{ cursor: "pointer" }}
                        >
                          Save Invoice
                        </span>
                      </button>
                    </Col>
                  </Row>
                </Col>
              </div>
            </Form>
          </Col>
          <ActivityBar options={invoiceOptions} hide={true} />
        </div>
        <InvoicePreview
          addedtax={addedtax}
          setShow={setShow}
          show={show}
          firmDetails={firmDetails}
          firmAdd={firmAdd}
          clientDetails={clientDetails}
          clientAdd={clientAdd}
          items={items}
          form={form}
          currency={curr}
          terms={terms}
        />

        <TaxModal
          includeTax={includeTax} //passing options to set include tax
          setIncludeTax={setIncludeTax}
          getAllTaxes={getAllTaxes}
          setFirmTaxes={setFirmTaxes}
          getGlobalTaxes={getGlobalTaxes}
          setAllGlobalTaxes={setAllGlobalTaxes}
          getSingleFirm={getSingleFirm}
          globaltaxes={globaltaxes}
          firmId={firmId}
          saveDraft={saveDraft}
          setDraft={setDraft}
          newState={newState}
          setNewState={setNewState}
          taxes={firmTaxes}
          addedTax={addedtax}
          setAddedtax={setAddedtax}
          showTax={showTax}
          setShowTax={setShowTax}
          showDraft={showDraft}
          setShowDraft={setShowDraft}
          draft={setDraft}
          handleSaveDraft={handleSaveDraft}
          calculateTax={calculateTax}
          setAllSelectedTaxes={setAllSelectedTaxes}
        />

        <RecurringModal
          setRecurring={setRecurring}
          form={form}
          setForm={setForm}
          setDueDate={setEndDate}
          invoiceDate={invoiceDate}
          showRecurring={showRecurring}
          setShowRecurring={setShowRecurring}
        />
        <Addclientmodal
          getClients={getClients}
          showClient={showClient}
          setShowClient={setShowClient}
        />
        <Addfirmmodal
          getFirms={getFirms}
          showFirm={showFirm}
          setShowFirm={setShowFirm}
        />
        <div className="d-none">
          <Notification notifs={notificationAdded} />
        </div>
        <CreateProducts
          firmId={firmId}
          allFirms={allFirms}
          showCreateProducts={showCreateProducts}
          setShowCreateProducts={setShowCreateProducts}
          firmTaxes={firmTaxes}
        />
        <SetReminderModal
          showAddReminder={showAddReminder}
          setShowAddReminder={setShowAddReminder}
          form={form}
          setForm={setForm}
        />
        <Modal
          centered
          show={showTaxNDiscount}
          onHide={() => setShowTaxNDiscount(false)}
        >
          <Modal.Body className="my-2">
            <Row className="mb-2 ms-1">
              {/* <Col sm={12} className=" text-center px-2 m-0 p-0 fs-3">Delete Invoice</Col> */}
              <Col sm={12} className="text-center px-2 m-0 p-0 fs-3">
                Add Taxes and Discounts to Items
              </Col>
            </Row>
            <div className="ms-2 w-100">
              <Row className="mx-5">
                <Col
                  sm={2}
                  className="text-end"
                  style={{ cursor: "pointer" }}
                  onClick={() => {
                    console.log("Before Click: includeTax =", includeTax); // Log before toggling
                    setShowTaxColumn(!showTaxColumn); // Toggle showTaxColumn
                    setIncludeTax((prev) => {
                      console.log("After Click: includeTax =", !prev); // Log after toggling
                      return !prev; // Toggle includeTax
                    });
                  }}
                >
                  <Form.Check.Input
                    type="checkbox"
                    name="taxColumn"
                    onChange={() => setShowTaxColumn(!showTaxColumn)}
                    checked={showTaxColumn}
                    style={{ cursor: "pointer" }}
                  />
                </Col>
                <Col
                  sm={2}
                  onClick={() => {
                    console.log("Before Click: includeTax =", taxable); // Log before toggling
                    setShowTaxColumn(!showTaxColumn); // Toggle showTaxColumn
                    setTaxable((prev) => {
                      console.log("After Click: includeTax =", !prev); // Log after toggling
                      return !prev; // Toggle includeTax
                    });
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <label style={{ fontSize: "0.8rem", cursor: "pointer" }}>
                    Tax
                  </label>
                </Col>
              </Row>

              <Row className="mx-5">
                <Col
                  sm={2}
                  onClick={() => setShowDiscountColumn(!showDiscountColumn)}
                  className="text-end"
                  style={{ cursor: "pointer" }}
                >
                  <Form.Check.Input
                    type="checkbox"
                    name="discountColumn"
                    onChange={() => setShowDiscountColumn(!showDiscountColumn)}
                    checked={showDiscountColumn}
                    style={{ cursor: "pointer" }}
                  />
                </Col>
                <Col
                  sm={2}
                  onClick={() => setShowDiscountColumn(!showDiscountColumn)}
                >
                  <label style={{ fontSize: "0.8rem", cursor: "pointer" }}>
                    Discounts
                  </label>
                </Col>
              </Row>

              <Row className="mx-5">
                <Col
                  sm={2}
                  onClick={() => setShowHSNColumn(!showHSNColumn)}
                  className="text-end"
                  style={{ cursor: "pointer" }}
                >
                  <Form.Check.Input
                    type="checkbox"
                    name="discountColumn"
                    onChange={() => setShowHSNColumn(!showHSNColumn)}
                    checked={showHSNColumn}
                    style={{ cursor: "pointer" }}
                  />
                </Col>
                <Col sm={2} onClick={() => setShowHSNColumn(!showHSNColumn)}>
                  <label style={{ fontSize: "0.8rem", cursor: "pointer" }}>
                    HSN
                  </label>
                </Col>
              </Row>

              <Row className="mx-5">
                <Col
                  sm={2}
                  onClick={() => setShowSACColumn(!showSACColumn)}
                  className="text-end"
                  style={{ cursor: "pointer" }}
                >
                  <Form.Check.Input
                    type="checkbox"
                    name="discountColumn"
                    onChange={() => setShowSACColumn(!showSACColumn)}
                    checked={showSACColumn}
                    style={{ cursor: "pointer" }}
                  />
                </Col>
                <Col sm={2} onClick={() => setShowSACColumn(!showSACColumn)}>
                  <label style={{ fontSize: "0.8rem", cursor: "pointer" }}>
                    SAC
                  </label>
                </Col>
              </Row>

              {/* <Row className="mx-5">
                <Col sm={2} onClick={handleShowHSN} className="text-end" style={{ cursor: "pointer" }}>
                  <input type="radio" name="radio" onChange={handleShowHSN} checked={showHSNColumn} style={{ cursor: "pointer" }} />
                </Col>
                <Col sm={2} onClick={handleShowHSN}>
                  <label style={{ fontSize: '0.8rem', cursor: "pointer" }}>HSN</label>
                </Col>
              </Row>

              <Row className="mx-5">
                <Col sm={2} onClick={handleShowSAC} className="text-end" style={{ cursor: "pointer" }}>
                  <input type="radio" name="radio" onChange={handleShowSAC} checked={showSACColumn} style={{ cursor: "pointer" }} />
                </Col>
                <Col sm={2} onClick={handleShowSAC}>
                  <label style={{ fontSize: '0.8rem', cursor: "pointer" }}>SAC</label>
                </Col>
              </Row> */}
            </div>
          </Modal.Body>
        </Modal>
        {loader}
      </div>
    </div>
  );
};

export default InvoiceAdd;
