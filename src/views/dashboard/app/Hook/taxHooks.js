

import { axiosInstance as axios } from "../../../../lib/axios";
import { API } from "../../../../backend";
import { ErrorToast, SuccessToast } from "../../components/toast";

export const addFirmTax = async (form) => {
  const url = `${API}/taxRates/addTaxInFirm`;
  const response = await axios.post(url, form);
  return response;
};

export const addGlobalTax = async (form) => {
  const url = `${API}/taxRates/postGlobalTax`;
  const response = await axios.post(url, form);
  return response;
};

export const getAllOrgTaxes = async () => {
  const url = `${API}/taxRates/getAllTaxes`;
  const response = await axios.get(url);
  return response;
};

export const getAllTaxes = async (firmId) => {
  const url = `${API}/taxRates/gettaxRates/${firmId}`;
  const response = await axios.get(url);
  return response;
};

export const getClientTax = async (invoiceTaxId) => {
  const url = `${API}/taxRates/clientByTax`;
  const response = await axios.post(url, invoiceTaxId);
  return response;
};

export const getInvoiceByTax = async (invoiceTaxId) => {
  const url = `${API}/taxRates/invoiceByTax`;
  const response = await axios.post(url, invoiceTaxId);
  return response;
};

export const getGlobalTaxes = async () => {
  const url = `${API}/taxRates/getGlobalTaxs`;
  try {
    const response = await axios.get(url);
    return response;
  } catch (err) {
    console.error("Error in getGlobalTaxes:", err);
    throw err;
  }
};

export const addTaxes = async (data) => {
  const url = `${API}/`;
  try {
    const response = await axios.post(url, data);
    response.status === 200
      ? SuccessToast("Tax Added")
      : ErrorToast("Unable to add tax");
  } catch (err) {
    ErrorToast("Something went wrong");
  }
};

export const updateTax = async (payload) => {
  try {
    const form = { newRate: payload.rate };
    const id = payload.taxId;
    const url = `${API}/taxRates/updateRates/${id}`;
    const response = await axios.patch(url, form);
    return response;
  } catch (error) {
    console.error("Error in updateTax:", error);
    throw error;
  }
};
export const disableTax = async (taxId) => {
  const url = `${API}/taxRates/disableTax/${taxId}`;
  try {
    const response = await axios.patch(url);
    return response; // ✅ don't show toast here
  } catch (err) {
    throw err; // Let the caller handle errors
  }
};


// ✅ Simplified enableTax to only return the result
export const enableTax = async (taxId) => {
  const url = `${API}/taxRates/enableTax/${taxId}`;
  return await axios.patch(url);
};
