import axios from "axios";

// Base API URL
const BASE_URL = "https://api.countrystatecity.in/v1";

// Environment Variables (replace with your environment setup)
const API_TOKEN = process.env.REACT_APP_API_TOKEN || "RzhpMjBuRlI0RWdma3ZwOWpmQlV3SlRVWDdXald2d2drSlBpQ25GSA==";

const headers = {
  Accept: "application/json",
  "X-CSCAPI-KEY": API_TOKEN,
};

// Get countries
export const getCountries = async () => {
  try {
    const response = await axios.get(`${BASE_URL}/countries`, { headers });
    return response.data;
  } catch (error) {
    console.error("Error fetching countries:", error.message);
    throw error;
  }
};

// Get states for a country (country ISO code required)
export const getState = async (countryISO) => {
  if (!countryISO) throw new Error("Country ISO code is required");

  try {
    const response = await axios.get(`${BASE_URL}/countries/${countryISO}/states`, { headers });
    return response.data;
  } catch (error) {
    console.error("Error fetching states:", error.message);
    throw error;
  }
};

// Get cities for a country and state (both ISO codes required)
export const getCity = async (countryISO, stateISO) => {
  if (!countryISO || !stateISO) throw new Error("Country and State ISO codes are required");

  try {
    const response = await axios.get(`${BASE_URL}/countries/${countryISO}/states/${stateISO}/cities`, { headers });
    return response.data;
  } catch (error) {
    console.error("Error fetching cities:", error.message);
    throw error;
  }
};

// Update organization (your existing backend API)
export const updateOrganization = async (data, id) => {
  const url = `https://crm-backend-xb27.onrender.com/api/org/update/${id}`;
  try {
    const response = await axios.patch(url, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response.status === 201 ? response.data : null;
  } catch (error) {
    console.error("Error updating organization:", error.message);
    throw error;
  }
};
