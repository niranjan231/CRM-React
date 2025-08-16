// import axios from "axios";
// import { API } from "../../../../backend";
// import { toast } from "react-hot-toast";
// import { ErrorToast } from "../../components/toast";
// const orgId = localStorage.getItem("orgID");
// const orgName = localStorage.getItem("orgName");
// const userToken = localStorage.getItem('user_token');
// const loginToken = localStorage.getItem("loginToken");
// const orgToken = localStorage.getItem("orgToken");
// console.log("orgtoken is client hooks", orgToken);
// console.log("login token in client hooks", loginToken);
// export const getAllClients = async () => {
//     let url = `${API}/client/all`;//call changed to get all clients
//     const config = {
//         method: 'get',
//         url: url,
//         headers: {
//             "Content-Type": "application/json",
//             ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//              ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//         }
//     };
//     const response = await axios(config);
//     return response;
// }

// export const getClientById = async (id) => {
//     let url = `${API}/client/singleUser/${id}`;
//     const config = {
//         method: "GET",
//         url: url,
//         headers: {
//             "Content-Type": "application/json",
//             ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//              ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//         },
//     };

//     const response = await axios(config);
//     return response;
// }

// export const deleteClient = async (id) => {
//     const url = `${API}/client/delete/${id}`;
//     const config = {
//         method: "DELETE",
//         url: url,
//         headers: {
//             "Content-Type": "application/json",
//            ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//              ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//         }
//     }
//     const response = await axios(config);
//     return response;
// }

// export const addClient = async (formData) => {
//     const url = `${API}/client/create`;
//     const config = {
//         method: "POST",
//         url: url,
//         data: formData,
//         headers: {
//             "Content-Type": "application/json",
//              ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//              ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//         }
//     }
//     const response = await axios(config);
//     return response;
// }

// export const updateClient = async (formData, id) => {


//     console.log("api called");
//     console.log("formdata in update client",formData)

//     const url = `${API}/client/update/${id}`;
//     const config = {
//         method: 'PATCH',
//         url: url,
//         data: formData,
//         headers: {
//             "Content-Type": "application/json",
//              ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//              ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header //changed token is update client
//         }
//     };

//     const response = await axios(config);
//     return response;
// };

// export const getAllDeletedClients= async () => {
//     const url = `${API}/client/deleted/all`;
//     const config = {
//         method: "GET",
//         url: url,
//         headers: {
//             "Content-Type": "application/json",
//             ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//              ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//         }
//     }
//     const response = await axios(config);
//     return response;
// }
// //all deleted clients added in hooks
// export const restoreClient = async (id) => {
//     const url = `${API}/client/restore/${id}`;
//     const config = {
//         method: "PATCH",
//         url: url,
//         headers: {
//             "Content-Type": "application/json",
//             ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//              ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//         }
//     }
//     const response = await axios(config);
//     return response;
// }
// //restore client added in hook
import { axiosInstance as axios } from "../../../../lib/axios";
import { API } from "../../../../backend";

// ✅ Get all clients
export const getAllClients = async () => {
  const url = `${API}/client/all`;
  const response = await axios.get(url);
  return response;
};

// ✅ Get client by ID
export const getClientById = async (id) => {
  const url = `${API}/client/singleUser/${id}`;
  const response = await axios.get(url);
  return response;
};

// ✅ Delete client
export const deleteClient = async (id) => {
  const url = `${API}/client/delete/${id}`;
  const response = await axios.delete(url);
  return response;
};

// ✅ Add new client
export const addClient = async (formData) => {
  const url = `${API}/client/create`;
  const response = await axios.post(url, formData);
  return response;
};

// ✅ Update client
export const updateClient = async (formData, id) => {
  console.log("api called");
  console.log("formdata in update client", formData);
  console.log("id in update", id);
  const url = `${API}/client/update/${id}`;
  const response = await axios.patch(url, formData);
  return response;
};

// ✅ Get all deleted clients
export const getAllDeletedClients = async () => {
  const url = `${API}/client/deleted/all`;
  const response = await axios.get(url);
  return response;
};

// ✅ Restore deleted client
export const restoreClient = async (id) => {
  const url = `${API}/client/restore/${id}`;
  const response = await axios.patch(url);
  return response;
};
