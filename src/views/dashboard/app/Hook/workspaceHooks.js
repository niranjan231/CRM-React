import axios from "axios";
import { API } from "../../../../backend";
import { ErrorToast } from "../../components/toast";

const orgid = localStorage.getItem("orgID");
const userToken = localStorage.getItem('user_token');
const loginToken=localStorage.getItem("loginToken");
const orgToken=localStorage.getItem("orgToken");
console.log("orgtoken in firm hooks",orgToken)
export const getAllWorkspaces = async ( ) => {
  
  

  let url = `${API}/workspace/my-workspace/all`;
  const config = {
    method: "GET",
    url: url,
    headers: {
      "Content-Type": "application/json",
      ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
      ...(orgToken && { "X-Org-Token": orgToken }),
    },
  };

  try {
    const response = await axios(config);
    console.log("API Response:", response);

    if (response.status === 200) {
      
       
    
       return response; // Return response for chaining
    }
  } catch (err) {
    console.error("Error in API call:", err);
   
  }
};


export const getAllFirmsList = async () => {
    let url = `${API}/firm/getAllFirm/${orgid}`;
    const config = {
        method: "GET",
        url: url,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${typeof window !== "undefined" && JSON.parse(JSON.stringify(localStorage.getItem("user_token")))}`,
        },
    }
    const response = await axios(config);
    return response
}

export const getFirmList = async () => {
    let url = `${API}/firm/getFirmList/${orgid}`;
    const config = {
        method: "GET",
        url: url,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${typeof window !== "undefined" && JSON.parse(JSON.stringify(localStorage.getItem("user_token")))}`,
        },
    }
    try {
        const response = await axios(config);
        return response;
    }
    catch (err) {
        console.log(err.message);
    }
}

export const WorkSpaceById = async (wsId) => {
    console.log("firmId in api call",wsId)
    let url = `${API}/workspace/${wsId}`;
    const config = {
        method: "GET",
        url: url,
        headers: {
            "Content-Type": "application/json",
         ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
      ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
           
        },
    }
    const response = await axios(config);
    return response;
}

export const getWorkspaceAnalytics = async (wsId) => {
    console.log("wsId in api call",wsId)
    let url = `${API}/workspace/${wsId}/Analytics`;
    const config = {
        method: "GET",
        url: url,
        headers: {
            "Content-Type": "application/json",
         ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
      ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
           
        },
    }
    const response = await axios(config);
    return response;
}


export const addNewWorkspace = async (form) => {
    console.log("form passed to add new firm",form)
  const url = `${API}/workspace/create`;
  const orgToken = localStorage.getItem("orgToken");
  const loginToken = localStorage.getItem("loginToken");
  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "POST",
    url: url,
    data: form,
    headers: {
      "Content-Type": "application/json",
     ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
      ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header

    },
  };

  try {
    const response = await axios(config);
    console.log(response)
    //adding consoles in add firm and tokens
    return response; // Adjust based on your API response structure
  } catch (error) {
     ErrorToast(error.message);
    throw error.response ? error.response.data : error.message;
   
  }
};
//changed add new firm logic
export const deleteWorkspace = async (id) => {
    console.log("id in delete workspace api", id);
    const url = `${API}/workspace/delete/${id}`;
    const config = {
        method: "PATCH",
        url: url,
        headers: {
            "Content-Type": "application/json",
            ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
             ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
        }
    }
    const response = await axios(config);
    return response;
}

export const getFirmInvoices = async (id, setinvoiceData, setDetails, getDeletedInvoices, selected, getAllDrafts) => {
    const url = `${API}/invoice/getInvoiceByFirm`;
    const config = {
        method: "POST",
        url: url,
        body: {
            firmID: id,
            orgId: orgid,
            delete: false
        },
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${typeof window !== "undefined" && JSON.parse(JSON.stringify(localStorage.getItem("user_token")))}`,
        },
    }
    try {
        const response = await axios(config);
        if (response.status === 200) {
            setinvoiceData(response.data.data)
            if (selected === "All") {
                setDetails(response.data.data);
            } else if (selected === "Pending") {
                const paid = response.data.data;
                setDetails(paid.filter((data, i) => data.status === "Pending"));
            } else if (selected === "Paid") {
                const paid = response.data.data;
                setDetails(paid.filter((data, i) => data.status === "Paid"));
            } else if (selected === "Partial Paid") {
                const paid = response.data.data;
                setDetails(paid.filter((data, i) => data.status === "Partial Paid"));
            } else if (selected === "Overdue") {
                const paid = response.data.data;
                setDetails(paid.filter((data, i) => data.status === "Overdue"));
            } else if (selected === "Deleted") {
                getDeletedInvoices(setDetails);
            } else if (selected === "Draft") {
                getAllDrafts();
            }
        }
        else {
            setinvoiceData([]);
        }
    }
    catch {
        setinvoiceData([]);
    }
}

export const createNewProduct = async (form, id) => {
    let url = `${API}/firm/createProduct/${orgid}/${id}`;
    let config = {
        method: "POST",
        url: url,
        data: form,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${typeof window !== "undefined" && JSON.parse(JSON.stringify(localStorage.getItem("user_token")))}`,
        },
    }
    try {
        const response = await axios(config);
        return response;
    }
    catch (err) {
        ErrorToast("Something went wrong");
    }
}

export const updateWorkspace = async (form,wsId) => {
    console.log(form, "data in update firm");
  const url = `${API}/workspace/update/${wsId}`;
  const config = {
    method: "PATCH",
    url: url,
    data: form,
    headers: {
      "Content-Type": "application/json",
      ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
      ...(orgToken && { "X-Org-Token": orgToken }),
    },
  };

  console.log("API Request Data in updateFirm:", JSON.stringify(form, null, 2));
  console.log("API Config:", config);

  try {
    const response = await axios(config);
    console.log("API Response:", response.data);
    return response;
  } catch (error) {
    console.error("API Error:", error.response?.data || error.message);
    throw error;
  }
};

//changed update firm call to send proper data

export const updateFirmLogo = async (formData, id) => {
    const url = `${API}/firm/insertlogo/${id}`;
    const config = {
        method: "PATCH",
        url: url,
        data: formData,
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${typeof window !== 'undefined' && JSON.parse(JSON.stringify(userToken))}`,
        },
    };

    const response = await axios(config);
    return response;
}
export const getAllDeletedFirms = async () => {
    const url = `${API}/firm/deleted`;
    const config = {
        method: "GET",
        url: url,
        headers: {
            "Content-Type": "application/json",
            ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
             ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
        }
    }
    const response = await axios(config);
    return response;
}
export const restoreFirm = async (id) => {
    const url = `${API}/firm/restore/${id}`;
    const config = {
        method: "PATCH",
        url: url,
        headers: {
            "Content-Type": "application/json",
            ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
             ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
        }
    }
    const response = await axios(config);
    return response;
}
