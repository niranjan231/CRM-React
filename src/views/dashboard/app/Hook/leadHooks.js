// 

// import axios from "../../../utils/axiosInstance"; // using configured instance
import { axiosInstance as axios } from "../../../../lib/axios";
import { toast } from "react-hot-toast";
import { API } from "../../../../backend";
import { ErrorToast, SuccessToast } from "../../components/toast";

const baseLeadUrl = `${API}/lead`;
const leadId = localStorage.getItem("leadId");

// 🟩 Get all leads
export const getLeadListByOrg = async () => {
  try {
    const response = await axios.get(`${baseLeadUrl}/getAllLeads`);
    return response;
  } catch (error) {
    console.error("Error fetching lead list:", error);
    throw error;
  }
};

// 🟩 Get leads filtered by status and firmId
export const getOrgLeadByStatus = async (status, firmId) => {
  const url = `${baseLeadUrl}/filter/status`;
  const data = { firmId, status };

  const response = await axios.post(url, data);
  return response;
};

// 🟩 Create a new lead
export const createLead = async (firmId, leadData) => {
  try {
    const response = await axios.post(`${baseLeadUrl}/create`, leadData);
    return response.data;
  } catch (err) {
    console.error("Error during createLead API call:", err);
    return { success: false, error: err?.response?.data?.message || err.message };
  }
};

// 🟩 Bulk Add Leads
export const bulkAddLead = async (excelData) => {
  const url = `${baseLeadUrl}/add-leadbyExcel`;
  const response = await axios.post(url, excelData);
  return response;
};

// 🟩 Get lead by ID
export const getLeadById = async (id) => {
  const response = await axios.get(`${baseLeadUrl}/${id}`);
  return response;
};

// 🟩 Update lead
export const updateLead = async (form) => {
  if (!leadId) throw new Error("Lead ID must be present.");

  const response = await axios.patch(`${baseLeadUrl}/update/${leadId}`, form);
  return response;
};

// 🟩 Update lead status
export const updateLeadStatus = async (id, status) => {
  const response = await axios.patch(`${baseLeadUrl}/update/status/${id}`, status);
  return response;
};

// 🟩 Delete multiple leads
export const deleteLead = async (leadIds) => {
  try {
    const response = await axios.delete(`${baseLeadUrl}/bulk-delete`, {
      data: { leadIds },
    });

    if (response.status === 200) {
      SuccessToast("Lead Deleted");
      return response.data;
    } else {
      ErrorToast("Unable to delete lead");
      throw new Error("Failed to delete lead");
    }
  } catch (err) {
    console.error("Error deleting lead:", err);
    ErrorToast(err.message || "Error occurred while deleting lead");
    throw err;
  }
};

// 🟩 Search leads
export const searchLead = async (search) => {
  try {
    const response = await axios.post(`${baseLeadUrl}/leadSearch`, {
      search,
      orgId: localStorage.getItem("orgID"),
    });
    return response;
  } catch (err) {
    ErrorToast("Something went wrong");
  }
};

// 🟩 Lead Activity APIs
export const addLeadActivity = async (formData) =>
  axios.post(`${API}/leadActivity/addLeadActivity`, formData);

export const getAllActivities = async (id) =>
  axios.get(`${API}/leadActivity/getAllActivities/${id}`);

export const getActivitiesByType = async (type, id) =>
  axios.get(`${API}/leadActivity/getActivitiesByType/${type}/${id}`);

export const getActivityById = async (id) =>
  axios.get(`${API}/leadActivity/getLeadActivityById/${id}`);

export const updateActivity = async (id, form) =>
  axios.patch(`${API}/leadActivity/updateLeadActivity/${id}`, form);

export const updateAttachment = async (id, formData) =>
  axios.patch(`${API}/leadActivity/updateAttachment/${id}`, formData);

export const deleteLeadActivity = async (id) =>
  axios.delete(`${API}/leadActivity/deleteLeadActivity/${id}`);

export const addLeadActivityComment = async (data) =>
  axios.post(`${API}/leadActivity/addLeadActivityComment`, data);

export const getLeadActivityComments = async (id) =>
  axios.get(`${API}/leadActivity/getLeadActivityComment/${id}`);

// 🟩 Bulk Delete Leads (from trash view)
export const bulkDeleteLeads = async (selectedValues) =>
  axios.post(`${baseLeadUrl}/bulkDelete`, {
    leadIds: selectedValues,
  });

// 🟩 Get stage history
export const getStageHistory = async () =>
  axios.get(`${baseLeadUrl}/${leadId}/stage-history`);

// 🟩 Update lead stage
export const updateLeadStage = async (stage) => {
  try {
    const response = await axios.patch(`${baseLeadUrl}/${leadId}/stage`, { stage });
    return response.data;
  } catch (error) {
    console.error("Error updating stage:", error);
    throw new Error(error.response?.data?.message || "Failed to update stage.");
  }
};

// 🟩 Get all deleted leads
export const getAllDeletedLeads = async () =>
  axios.get(`${baseLeadUrl}/deleted/all`);

// 🟩 Get activities specific to lead module
export const getActivityForLead = async () =>
  axios.get(`${API}/activities/module/lead`);

// 🟩 Restore deleted lead
export const restoreLead = async (id) =>
  axios.patch(`${baseLeadUrl}/restore/${id}`);
