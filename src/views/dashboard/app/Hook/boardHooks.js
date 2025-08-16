  import { API } from "../../../../backend";
  import axios from "axios";
  import { ErrorToast } from "../../components/toast";
  
  const orgToken = localStorage.getItem("orgToken");
  const loginToken = localStorage.getItem("loginToken");

export const addNewColumn = async (boardId,form) => {
    console.log("form passed to add new firm",boardId,form)
  const url = `${API}/board/${boardId}/add-column`;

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

export const deleteColumn = async (boardId,form) => {
  
  const url = `${API}/board/${boardId}/delete-column`;

  console.log(orgToken,"orgtoken")
  console.log(loginToken,"login at firm create")

  const config = {
    method: "DELETE",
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
};
//changed add new firm logic

export const getAllBoards= async (projectId) => {
  
  const url = `${API}/board/${projectId}/all`;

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
//get all boards  api 
export const getBoardById= async (boardId) => {
  
  const url = `${API}/board/${boardId}`;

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
//get specific board api 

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
    method: "GET",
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


export const updateBoardCloumn = async (boardId,form) => {
  
  const url = `${API}/board/${boardId}/update-column`;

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
};//get project members