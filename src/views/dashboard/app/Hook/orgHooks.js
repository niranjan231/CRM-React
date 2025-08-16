import{ axiosInstance as axios }from "../../../../lib/axios";
import { API } from "../../../../backend";
import useOrgStore from "../store/orgStore/orgStore";

const orgId = localStorage.getItem('orgID');
  const token = localStorage.getItem("loginToken");




export const getAllOrg = async () => {
  const response = await axios.get("/organization/org/all");
  return response;
};

export const getOrgDetails = async () => {
  const orgId = localStorage.getItem("orgID"); // You still need orgId from localStorage (unless refactored)

  const response = await axios.get(`/organization/${orgId}`);
  return response;
};



export const getOrgDept = async () => {
  const orgId = localStorage.getItem("orgID");

  const response = await axios.get(`/org/getOrgDeprt/${orgId}`);
  return response;
};


export const createOrg = async (form) => {


  const response = await axios.post("/organization", form);

  return response;
};

//USED BOTH AUTH AND LOGIN TOKEN FOR ORG CREATION AFTER LOGIN AND SIGNUP


export const updateOrg = async (form) => {
  const orgId = localStorage.getItem("orgID");

  const response = await axios.patch(`/org/update/${orgId}`, form);
  return response;
};


export const updateLogo = async (form) => {
  const orgId = localStorage.getItem("orgID");

  const response = await axios.patch(`/org/logo/${orgId}`, form);
  return response;
};




export const fetchUsersApi = async () => {


  const response = await axios.get("/organization/users/all");

  return response.data;
};


export const getOrgById = async (orgId) => {
 
  const response = await axios.get(`/organization/${orgId}`, {
   
  });

  return response;
};


export const switchOrganization = async (orgId) => {
  console.log("switch called");
  try {
    console.log("inside try");
    const response = await axios.post("/organization/switch", { orgId });
    console.log(response);
    return response.data;
  } catch (error) {
    console.error("Error in switchOrganization API call:", error);
    throw error;
  }
};