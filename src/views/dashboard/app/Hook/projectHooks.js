  import { API } from "../../../../backend";
  import axios from "axios";
  import { ErrorToast } from "../../components/toast";
  
  const orgToken = localStorage.getItem("orgToken");
  const loginToken = localStorage.getItem("loginToken");

export const addNewProject = async (wsId,form) => {
    console.log("form passed to add new firm",wsId,form)
  const url = `${API}/project/create/${wsId}`;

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

export const MyProject = async (wsId) => {
  
  const url = `${API}/project/workspace/${wsId}/my-projects`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "GET",
    url: url,
   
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

export const getProjectById = async (wsId,projectId) => {
  
  const url = `${API}/project/${projectId}`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "GET",
    url: url,
   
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

export const getProjectAnalytics = async (projectId) => {
  
  const url = `${API}/project/${projectId}/Analytics`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "GET",
    url: url,
   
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
//get project analytics

export const getProjectMembers = async (projectId) => {
  
  const url = `${API}/projects/${projectId}/members`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "GET",
    url: url,
   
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
};//get project members


export const addProjectMembers = async (projectId,form) => {
  
  const url = `${API}/projects/${projectId}/members`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "POST",
    url: url,
   data:form,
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
};//get project members


export const updateProjectMembers = async (projectId,memberId,form) => {
  
  const url = `${API}/projects/${projectId}/members/${memberId}`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "PATCH",
    url: url,
   data:form,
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
};//update project members
export const deleteProjectMembers = async (memberId) => {
  
  const url = `${API}/projects/${memberId}`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "DELETE",
    url: url,
  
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
};//delelte project members