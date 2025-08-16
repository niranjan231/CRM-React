

import { axiosInstance as axios} from "../../../../lib/axios";
import { ErrorToast } from "../../components/toast";

const orgId = localStorage.getItem("orgID");

// ✅ Get all firms (optionally updates state)
export const getAllFirms = async (setAllFirms) => {
  try {
    const response = await axios.get("/firm/getAllFirm");
    const firms = response?.data?.firms || [];

    if (typeof setAllFirms === "function") {
      setAllFirms(firms);
    }

    return response;
  } catch (err) {
    console.error("getAllFirms error:", err);
    ErrorToast("Failed to fetch firms.");
    if (typeof setAllFirms === "function") setAllFirms([]);
    throw err;
  }
};

// ✅ Get firms scoped by org ID
export const getAllFirmsList = async () => {
  try {
    const response = await axios.get(`/firm/getAllFirm/${orgId}`);
    return response;
  } catch (err) {
    ErrorToast("Failed to fetch firms list.");
    throw err;
  }
};

// ✅ Get firm list
export const getFirmList = async () => {
  try {
    const response = await axios.get("/firm/getFirmList");
    return response;
  } catch (err) {
    console.error(err.message);
    throw err;
  }
};

// ✅ Get a single firm by ID
export const getFirmById = async (firmId) => {
  try {
    const response = await axios.get(`/firm/getFirm/${firmId}`);
    return response;
  } catch (err) {
    throw err;
  }
};

// ✅ Get firm with firm ID & org ID
export const getSingleFirm = async (firmId, orgId) => {
  try {
    const response = await axios.get(`/firm/getFirm/${firmId}`);
    return response;
  } catch (err) {
    throw err;
  }
};

// ✅ Create a new firm
export const addNewFirm = async (form) => {
  try {
      const config = {
        method: "POST",
        url: `/firm/create`,
        data: form,
        headers: {
            "Content-Type": "files/json"
        },
    };
     const response = await axios(config);
    // const response = await axios.post("/firm/create", form);
    return response;
  } catch (error) {
    ErrorToast(error.message || "Failed to create firm.");
    throw error.response?.data || error.message;
  }
};

// ✅ Delete a firm
export const deleteFirm = async (id) => {
  try {
    const response = await axios.delete(`/firm/delete/${id}`);
    return response;
  } catch (err) {
    throw err;
  }
};

// ✅ Update a firm
export const updateFirm = async (form, firmId) => {
  try {
    const response = await axios.patch(`/firm/update/${firmId}`, form);
    return response;
  } catch (err) {
    ErrorToast("Failed to update firm.");
    throw err;
  }
};

// ✅ Update firm logo
export const updateFirmLogo = async (formData, id) => {
  try {
    const response = await axios.patch(`/firm/insertlogo/${id}`, formData);
    return response;
  } catch (err) {
    throw err;
  }
};

// ✅ Get all deleted firms
export const getAllDeletedFirms = async () => {
  try {
    const response = await axios.get("/firm/deleted");
    return response;
  } catch (err) {
    throw err;
  }
};

// ✅ Restore deleted firm
export const restoreFirm = async (id) => {
  try {
    const response = await axios.patch(`/firm/restore/${id}`);
    return response;
  } catch (err) {
    throw err;
  }
};

// ✅ Get invoices by firm
export const getFirmInvoices = async (
  firmId,
  setInvoiceData,
  setDetails,
  getDeletedInvoices,
  selected,
  getAllDrafts
) => {
  try {
    const response = await axios.post("/invoice/getInvoiceByFirm", {
      firmID: firmId,
      orgId,
      delete: false,
    });

    const data = response?.data?.data || [];
    setInvoiceData(data);

    switch (selected) {
      case "All":
        setDetails(data);
        break;
      case "Pending":
      case "Paid":
      case "Partial Paid":
      case "Overdue":
        setDetails(data.filter((d) => d.status === selected));
        break;
      case "Deleted":
        getDeletedInvoices(setDetails);
        break;
      case "Draft":
        getAllDrafts();
        break;
      default:
        setDetails([]);
    }
  } catch (err) {
    setInvoiceData([]);
  }
};

// ✅ Create new product
export const createNewProduct = async (form, firmId) => {
  try {
    const response = await axios.post(`/firm/createProduct/${orgId}/${firmId}`, form);
    return response;
  } catch (err) {
    ErrorToast("Failed to create product.");
    throw err;
  }
};
