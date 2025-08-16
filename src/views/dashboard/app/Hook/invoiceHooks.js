// import axios from "axios";
// import { API } from "../../../../backend";

// const orgid = localStorage.getItem("orgID");
// console.log(orgid, "orgid in invoice");
// const userToken = localStorage.getItem("user_token");
// const loginToken = localStorage.getItem("loginToken");
// const orgToken = localStorage.getItem("orgToken");
// console.log("orgtoken in firm hooks", orgToken);
// console.log("logintoken in firm hooks", loginToken);

// // Get APIs

// export const getAllInvoices = async () => {
//   const url = `${API}/invoice/all`;
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// }; //get all invoices final call

// export const getAllDrafts = async () => {
//   const url = `${API}/invoice/drafts`; //changed drafts api call to updated one
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const getInvoiceById = async (id) => {
//   const url = `${API}/invoice/getSingleInvoice`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: {
//       id: id,
//     },
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const getSharedInvoiceById = async (orgId, id) => {
//   const url = `${API}/invoice/singleInvoice/${orgId}/${id}`;
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const getDeletedInvoices = async () => {
//   const url = `${API}/invoice/getAllDeletedInvoices`;
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const getCancelledInvoices = async () => {
//   const url = `${API}/invoice/getAllCancelInvoices`;
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const getAllReminders = async () => {
//   const url = `${API}/invoice`;
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// // POST APIs

// export const createInvoice = async (form) => {
//   const url = `${API}/invoice/create`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: form,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const getInvoiceByDate = async (form) => {
//   const url = `${API}/invoice`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: form,
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${
//         typeof window !== "undefined" && JSON.parse(JSON.stringify(userToken))
//       }`,
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const getInvoicesByClient = async (clientObj) => {
//   const url = `${API}/invoice/getInvoiceByClient`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: clientObj,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const getInvoicesByFirm = async (firmId) => {
//   const url = `${API}/invoice/getInvoiceByFirm`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: {
//       firmId: firmId,
//       //   orgId: orgid,
//     },
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const getLastInvoiceNumber = async (firmId) => {
//   const url = `${API}/invoice/listInvoiceNo`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: {
//       orgId: orgid,
//       firmId: firmId,
//     },
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${
//         typeof window !== "undefined" && JSON.parse(JSON.stringify(userToken))
//       }`,
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// // PATCH APIs

// export const updateDraft = async (editId, form) => {
//   const url = `${API}/invoice/updateDraft/${editId}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: form,
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${
//         typeof window !== "undefined" && JSON.parse(JSON.stringify(userToken))
//       }`,
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const updateInvoice = async (editId, form) => {
//   const url = `${API}/invoice/updateInvoice/${editId}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: form,
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${
//         typeof window !== "undefined" && JSON.parse(JSON.stringify(userToken))
//       }`,
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const draftToInvoice = async (id) => {
//   const url = `${API}/invoice/drafttoinvoice/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: {
//       draft: false,
//       status: "Pending",
//     },
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const recordPayment = async (form, id) => {
//   const url = `${API}/invoice/payment/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: form,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const softDeleteInvoice = async (id) => {
//   const url = `${API}/invoice/softDeleteInvoice/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const restoreDeletedInvoice = async (id) => {
//   const url = `${API}/invoice/restoreInvoice/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${
//         typeof window !== "undefined" && JSON.parse(JSON.stringify(userToken))
//       }`,
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const cancelInvoice = async (id) => {
//   const url = `${API}/invoice/cancelInvoice/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: {
//       cancel: true,
//       status: "Cancelled",
//     },
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// export const restoreCancelledInvoice = async (id) => {
//   const url = `${API}/invoice/restoreCancelInvoice/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: {
//       cancel: false,
//       status: "Pending",
//     },
//     headers: {
//       "Content-Type": "application/json",
//       ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };
//   const response = await axios(config);
//   return response;
// };

// // Delete APIs

// export const hardDeleteInvoice = async (id) => {
//   const url = `${API}/invoice/deleteInvoice/${id}`;
//   const config = {
//     method: "DELETE",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       Authorization: `Bearer ${
//         typeof window !== "undefined" && JSON.parse(JSON.stringify(userToken))
//       }`,
//     },
//   };
//   const response = await axios(config);
//   return response;
// };
import { API } from "../../../../backend";
import { axiosInstance as axios } from "../../../../lib/axios";

const orgid = localStorage.getItem("orgID");
console.log(orgid, "orgid in invoice");

// GET APIs

export const getAllInvoices = async () => {
  return await axios.get(`${API}/invoice/all`);
};

export const getAllDrafts = async () => {
  return await axios.get(`${API}/invoice/drafts`);
};

export const getInvoiceById = async (id) => {
  return await axios.post(`${API}/invoice/getSingleInvoice`, { id });
};

export const getSharedInvoiceById = async (orgId, id) => {
  return await axios.get(`${API}/invoice/singleInvoice/${orgId}/${id}`);
};

export const getDeletedInvoices = async () => {
  return await axios.get(`${API}/invoice/getAllDeletedInvoices`);
};

export const getCancelledInvoices = async () => {
  return await axios.get(`${API}/invoice/getAllCancelInvoices`);
};

export const getAllReminders = async () => {
  return await axios.get(`${API}/invoice`);
};

// POST APIs

export const createInvoice = async (form) => {
  return await axios.post(`${API}/invoice/create`, form);
};

export const getInvoiceByDate = async (form) => {
  return await axios.post(`${API}/invoice`, form);
};

export const getInvoicesByClient = async (clientObj) => {
  return await axios.post(`${API}/invoice/getInvoiceByClient`, clientObj);
};

export const getInvoicesByFirm = async (firmId) => {
  return await axios.post(`${API}/invoice/getInvoiceByFirm`, {
    firmId,
  });
};

export const getLastInvoiceNumber = async (firmId) => {
  return await axios.post(`${API}/invoice/listInvoiceNo`, {
    orgId: orgid,
    firmId,
  });
};

// PATCH APIs

export const updateDraft = async (editId, form) => {
  return await axios.patch(`${API}/invoice/updateDraft/${editId}`, form);
};

export const updateInvoice = async (editId, form) => {
  return await axios.patch(`${API}/invoice/updateInvoice/${editId}`, form);
};

export const draftToInvoice = async (id) => {
  return await axios.patch(`${API}/invoice/drafttoinvoice/${id}`, {
    draft: false,
    status: "Pending",
  });
};

export const recordPayment = async (form, id) => {
  return await axios.patch(`${API}/invoice/payment/${id}`, form);
};

export const softDeleteInvoice = async (id) => {
  return await axios.patch(`${API}/invoice/softDeleteInvoice/${id}`);
};

export const restoreDeletedInvoice = async (id) => {
  return await axios.patch(`${API}/invoice/restoreInvoice/${id}`);
};

export const cancelInvoice = async (id) => {
  return await axios.patch(`${API}/invoice/cancelInvoice/${id}`, {
    cancel: true,
    status: "Cancelled",
  });
};

export const restoreCancelledInvoice = async (id) => {
  return await axios.patch(`${API}/invoice/restoreCancelInvoice/${id}`, {
    cancel: false,
    status: "Pending",
  });
};

// DELETE API

export const hardDeleteInvoice = async (id) => {
  return await axios.delete(`${API}/invoice/deleteInvoice/${id}`);
};
