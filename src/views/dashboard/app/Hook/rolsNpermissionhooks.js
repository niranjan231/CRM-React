// import axios from "axios";
// import { API } from "../../../../backend";
// import { useState } from "react";
// import { LocalSee } from "@mui/icons-material";

// const orgId = localStorage.getItem("orgID");
// const token = localStorage.getItem("loginToken");
// const orgToken = localStorage.getItem("orgToken");

// // export const adduser = async (data) => {
// //     let url = `${API}/org/adduser`;
// //     let config = {
// //         method: "POST",
// //         url: url,
// //         data: data,
// //         headers: {
// //             "Content-Type": "application/json",
// //             "Access-Control-Allow-Origin": "*",
// //         },
// //        withCredentials:true,
// //     };
// //     try {
// //         const res = await axios(config);
// //         if (res.status === 201) {
// //             console.log("User added succssfully");
// //             return res.data;
// //         }
// //         else {
// //             console.log("Something went wrong");
// //         }
// //     }
// //     catch (err) {
// //         return err.message
// //     }
// // }

// // export const createUser = async (data) => {
// //   const url = `${API}/auth/signup`; // Endpoint for user registration

// //   const config = {
// //     method: "POST",
// //     url: url,
// //     data: data,
// //     headers: {
// //       "Content-Type": "application/json",
// //     },
// //     withCredentials: true, // Include credentials in the request
// //   };

// //   try {
// //     // Make the API call to register the user
// //     const response = await axios(config);

// //     // Check if the response contains a token
// //     if (response.data && response.data.user.token) {
// //       const token = response.data.user.token;

// //       // Store the token in localStorage
// //       localStorage.setItem("loginToken", token);

// //       console.log("Token successfully stored in localStorage:", token);
// //     } else {
// //       console.warn("Token not found in the response.");
// //     }

// //     return response.data; // Return the response data for further use
// //   } catch (error) {
// //     console.error("Error during user creation:", error.response ? error.response.data : error.message);
// //     throw error; // Re-throw the error for handling at a higher level
// //   }
// // };

// export const updateRole = async (form, id) => {
//   console.log("id in update role", id);
//   const token = localStorage.getItem("loginToken");
//   const orgToken = localStorage.getItem("orgToken");
//   const url = `${API}/role-permission/${id}`;

//   if (!token) {
//     console.error("No token found in localStorage.");
//     return;
//   }

//   const config = {
//     method: "PATCH", // Use PUT method for updates
//     url: url,
//     data: JSON.stringify(form), // Serialize the form data
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };

//   // Log the entire configuration object
//   console.log("API Request Config:", JSON.stringify(config, null, 2));

//   try {
//     const res = await axios(config);

//     // Log the entire response
//     console.log("API Response:", JSON.stringify(res, null, 2));

//     if (res.status === 200) {
//       console.log("User updated successfully:", res.data);
//       return res;
//     } else {
//       console.error("Unexpected status code:", res.status);
//       return null;
//     }
//   } catch (err) {
//     console.error("Error during API call:", {
//       message: err.message,
//       responseData: err.response?.data,
//       responseStatus: err.response?.status,
//       responseHeaders: err.response?.headers,
//       config: err.config,
//     });

//     // Log individual components for easier debugging
//     if (err.response) {
//       console.error("Error response data:", err.response.data);
//       console.error("Error response status:", err.response.status);
//       console.error("Error response headers:", err.response.headers);
//     }

//     console.error("Error message:", err.message);
//     return err.message;
//   }
// };

// //added consoles in update user to debug

// export const userById = async (setSingleUser, id) => {
//   // Retrieve the token from localStorage
//   const token = localStorage.getItem("loginToken");
//   console.log("token at user by id", token);

//   if (!token) {
//     console.error("No token found in localStorage.");
//     return;
//   }

//   console.log("Token retrieved:", token);

//   try {
//     // Make the API call with the Authorization header
//     const response = await axios.get(`${API}/auth/getprofile`, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`, // Add the Bearer token here
//       },
//     });

//     // Update the state with the user data
//     setSingleUser(response.data.user);

//     console.log(response.data.user);
//   } catch (err) {
//     console.error("Error fetching user profile:", err.message);
//   }
// };
// export const userNewDetails = async () => {
//   // Retrieve the token from localStorage
//   const token = localStorage.getItem("loginToken");
//   console.log("token at user by id", token);

//   if (!token) {
//     console.error("No token found in localStorage.");
//     return;
//   }

//   console.log("Token retrieved:", token);

//   try {
//     // Make the API call with the Authorization header
//     const response = await axios.get(`${API}/auth/getprofile`, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`, // Add the Bearer token here
//       },
//     });

//     // // Update the state with the user data
//     // setSingleUser(response.data.user);

//     console.log(response.data.user);
//     return response;
//   } catch (err) {
//     console.error("Error fetching user profile:", err.message);
//   }
// };

// export const getUsersByDept = async (department) => {
//   const url = `${API}/auth/getUsersByDept`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: {
//       orgId: orgId,
//       department: department,
//     },
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };
//   const response = await axios(config);
//   return response;
// };
// // export const inviteUser = async (form) => {
// //   // Retrieve tokens from localStorage
// //   const token = localStorage.getItem("loginToken");
// //   const orgToken = localStorage.getItem("orgToken"); // Retrieve stored orgToken
// //   console.log(orgToken);

// //   console.log("Login Token:", token);
// //   console.log("Organization Token:", orgToken);

// //   const url = `${API}/organization/createInvite`;
// //   const config = {
// //     method: "POST",
// //     url: url,
// //     data: form,
// //     headers: {
// //       "Content-Type": "application/json",
// //       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
// //       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
// //     },
// //   };

// //   try {
// //     const response = await axios(config);
// //     return response;
// //   } catch (error) {
// //     console.error("Error in inviteUser API call:", error);
// //     throw error; // Rethrow the error for handling in the calling function
// //   }
// // };
// export const useAcceptInvite = () => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(null);

//   const acceptInvite = async (token) => {
//     const url = `${API}/organization/acceptInvite/${token}`;

//     console.log("Incoming token:", token); // Debugging: Ensure token is received correctly
//     console.log("sending empty body"); // Debugging: Ensure proper payload structure

//     setLoading(true);
//     setError(null);
//     setSuccess(null);

//     try {
//       console.log("rols");
      
//       const response = await axios.post(
//         url,
//         {},
//         {
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       console.log("API Response:", response); // Debugging: Check API response
//       setSuccess(response.data.message || "Invitation accepted successfully!");
//       return response.data;
//     } catch (err) {
//       console.error("Error during API call:", err); // Debugging: Log error
//       setError(err.response?.data?.message || "An error occurred.");
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { acceptInvite, loading, error, success };
// };

// // export const getUserById = async (id) => {
// //     const token = localStorage.getItem("authToken")
// //     const url = `${API}/auth/getprofile`;

// //     const config = {
// //         method: "GET",
// //         url: url,
// //         headers: {
// //             "Content-Type": "application/json"
// //         }
// //     };

// //     const response = await axios(config);
// //     return response;
// // }

// export const updateUserProfileImage = async (formData, id) => {
//   const url = `${API}/auth/updateProfilephoto/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: formData,
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const getAllRolesNPermissions = async () => {
//   const url = `${API}/role-permission/all`;
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
//       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//     },
//   };
//   const response = await axios(config);
//   return response;
// };
// export const deleteRole = async (roleId) => {
//   const token = localStorage.getItem("loginToken");
//   const orgToken = localStorage.getItem("orgToken");

//   if (!roleId) {
//     throw new Error("Role ID is required to delete a user.");
//   }

//   const url = `${API}/role-permission/${roleId}`; // Append userId to the URL

//   const config = {
//     method: "DELETE",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
//       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//     },
//   };

//   try {
//     const response = await axios(config);
//     console.log("User deleted successfully:", response.data);
//     return response; // Return the response for further use
//   } catch (error) {
//     console.error(
//       "Error deleting user:",
//       error.response?.data || error.message
//     );
//     throw error; // Re-throw to handle in the calling code
//   }
// };
// //changed delete user call to accept user id

// export const addRole = async (formData) => {
//   const url = `${API}/role-permission/create`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: formData,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
//       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// //  const addRole = async (e) => {
// //     e.preventDefault();
// //       await fetch(`${API}/role-permission/create`, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           "Access-Control-Allow-Origin": "*",
// //         },
// //         body: JSON.stringify({
// //           role: role,
// //           permission: userRole
// //         })
// //       })
// //       .then((res) => res.json())
// //       .then((response) => {
// //         if(response.status === 201){
// //         console.log("role added", response);
// //         }
// //         else{
// //           console.log("else block");
// //         }
// //       })
// //       .catch((err) => console.log(err.message))
// //   }
// ✅ Update Role
import { axiosInstance as axios } from "../../../../lib/axios";
// ✅ Accept Invite Hook
import { useState } from "react";
// import axios from "axios";
// import { API } from "../../../../backend";
// import { useState } from "react";
// import { LocalSee } from "@mui/icons-material";

// const orgId = localStorage.getItem("orgID");
// const token = localStorage.getItem("loginToken");
// const orgToken = localStorage.getItem("orgToken");

// // export const adduser = async (data) => {
// //     let url = `${API}/org/adduser`;
// //     let config = {
// //         method: "POST",
// //         url: url,
// //         data: data,
// //         headers: {
// //             "Content-Type": "application/json",
// //             "Access-Control-Allow-Origin": "*",
// //         },
// //        withCredentials:true,
// //     };
// //     try {
// //         const res = await axios(config);
// //         if (res.status === 201) {
// //             console.log("User added succssfully");
// //             return res.data;
// //         }
// //         else {
// //             console.log("Something went wrong");
// //         }
// //     }
// //     catch (err) {
// //         return err.message
// //     }
// // }

// // export const createUser = async (data) => {
// //   const url = `${API}/auth/signup`; // Endpoint for user registration

// //   const config = {
// //     method: "POST",
// //     url: url,
// //     data: data,
// //     headers: {
// //       "Content-Type": "application/json",
// //     },
// //     withCredentials: true, // Include credentials in the request
// //   };

// //   try {
// //     // Make the API call to register the user
// //     const response = await axios(config);

// //     // Check if the response contains a token
// //     if (response.data && response.data.user.token) {
// //       const token = response.data.user.token;

// //       // Store the token in localStorage
// //       localStorage.setItem("loginToken", token);

// //       console.log("Token successfully stored in localStorage:", token);
// //     } else {
// //       console.warn("Token not found in the response.");
// //     }

// //     return response.data; // Return the response data for further use
// //   } catch (error) {
// //     console.error("Error during user creation:", error.response ? error.response.data : error.message);
// //     throw error; // Re-throw the error for handling at a higher level
// //   }
// // };

// export const updateRole = async (form, id) => {
//   console.log("id in update role", id);
//   const token = localStorage.getItem("loginToken");
//   const orgToken = localStorage.getItem("orgToken");
//   const url = `${API}/role-permission/${id}`;

//   if (!token) {
//     console.error("No token found in localStorage.");
//     return;
//   }

//   const config = {
//     method: "PATCH", // Use PUT method for updates
//     url: url,
//     data: JSON.stringify(form), // Serialize the form data
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//     },
//   };

//   // Log the entire configuration object
//   console.log("API Request Config:", JSON.stringify(config, null, 2));

//   try {
//     const res = await axios(config);

//     // Log the entire response
//     console.log("API Response:", JSON.stringify(res, null, 2));

//     if (res.status === 200) {
//       console.log("User updated successfully:", res.data);
//       return res;
//     } else {
//       console.error("Unexpected status code:", res.status);
//       return null;
//     }
//   } catch (err) {
//     console.error("Error during API call:", {
//       message: err.message,
//       responseData: err.response?.data,
//       responseStatus: err.response?.status,
//       responseHeaders: err.response?.headers,
//       config: err.config,
//     });

//     // Log individual components for easier debugging
//     if (err.response) {
//       console.error("Error response data:", err.response.data);
//       console.error("Error response status:", err.response.status);
//       console.error("Error response headers:", err.response.headers);
//     }

//     console.error("Error message:", err.message);
//     return err.message;
//   }
// };

// //added consoles in update user to debug

// export const userById = async (setSingleUser, id) => {
//   // Retrieve the token from localStorage
//   const token = localStorage.getItem("loginToken");
//   console.log("token at user by id", token);

//   if (!token) {
//     console.error("No token found in localStorage.");
//     return;
//   }

//   console.log("Token retrieved:", token);

//   try {
//     // Make the API call with the Authorization header
//     const response = await axios.get(`${API}/auth/getprofile`, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`, // Add the Bearer token here
//       },
//     });

//     // Update the state with the user data
//     setSingleUser(response.data.user);

//     console.log(response.data.user);
//   } catch (err) {
//     console.error("Error fetching user profile:", err.message);
//   }
// };
// export const userNewDetails = async () => {
//   // Retrieve the token from localStorage
//   const token = localStorage.getItem("loginToken");
//   console.log("token at user by id", token);

//   if (!token) {
//     console.error("No token found in localStorage.");
//     return;
//   }

//   console.log("Token retrieved:", token);

//   try {
//     // Make the API call with the Authorization header
//     const response = await axios.get(`${API}/auth/getprofile`, {
//       headers: {
//         "Content-Type": "application/json",
//         Authorization: `Bearer ${token}`, // Add the Bearer token here
//       },
//     });

//     // // Update the state with the user data
//     // setSingleUser(response.data.user);

//     console.log(response.data.user);
//     return response;
//   } catch (err) {
//     console.error("Error fetching user profile:", err.message);
//   }
// };

// export const getUsersByDept = async (department) => {
//   const url = `${API}/auth/getUsersByDept`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: {
//       orgId: orgId,
//       department: department,
//     },
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };
//   const response = await axios(config);
//   return response;
// };
// export const inviteUser = async (form) => {
//   // Retrieve tokens from localStorage
//   const token = localStorage.getItem("loginToken");
//   const orgToken = localStorage.getItem("orgToken"); // Retrieve stored orgToken
//   console.log(orgToken);

//   console.log("Login Token:", token);
//   console.log("Organization Token:", orgToken);

//   const url = `${API}/organization/createInvite`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: form,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
//       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//     },
//   };

//   try {
//     const response = await axios(config);
//     return response;
//   } catch (error) {
//     console.error("Error in inviteUser API call:", error);
//     throw error; // Rethrow the error for handling in the calling function
//   }
// };
// export const useAcceptInvite = () => {
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(null);
//   const [success, setSuccess] = useState(null);

//   const acceptInvite = async (token) => {
//     const url = `${API}/organization/acceptInvite/${token}`;

//     console.log("Incoming token:", token); // Debugging: Ensure token is received correctly
//     console.log("sending empty body"); // Debugging: Ensure proper payload structure

//     setLoading(true);
//     setError(null);
//     setSuccess(null);

//     try {
//       const response = await axios.post(
//         url,
//         {},
//         {
//           headers: { "Content-Type": "application/json" },
//         }
//       );

//       console.log("API Response:", response); // Debugging: Check API response
//       setSuccess(response.data.message || "Invitation accepted successfully!");
//       return response.data;
//     } catch (err) {
//       console.error("Error during API call:", err); // Debugging: Log error
//       setError(err.response?.data?.message || "An error occurred.");
//       throw err;
//     } finally {
//       setLoading(false);
//     }
//   };

//   return { acceptInvite, loading, error, success };
// };

// // export const getUserById = async (id) => {
// //     const token = localStorage.getItem("authToken")
// //     const url = `${API}/auth/getprofile`;

// //     const config = {
// //         method: "GET",
// //         url: url,
// //         headers: {
// //             "Content-Type": "application/json"
// //         }
// //     };

// //     const response = await axios(config);
// //     return response;
// // }

// export const updateUserProfileImage = async (formData, id) => {
//   const url = `${API}/auth/updateProfilephoto/${id}`;
//   const config = {
//     method: "PATCH",
//     url: url,
//     data: formData,
//     headers: {
//       "Content-Type": "application/json",
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// export const getAllRolesNPermissions = async () => {
//   const url = `${API}/role-permission/all`;
//   const config = {
//     method: "GET",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
//       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//     },
//   };
//   const response = await axios(config);
//   return response;
// };
// export const deleteRole = async (roleId) => {
//   const token = localStorage.getItem("loginToken");
//   const orgToken = localStorage.getItem("orgToken");

//   if (!roleId) {
//     throw new Error("Role ID is required to delete a user.");
//   }

//   const url = `${API}/role-permission/${roleId}`; // Append userId to the URL

//   const config = {
//     method: "DELETE",
//     url: url,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
//       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//     },
//   };

//   try {
//     const response = await axios(config);
//     console.log("User deleted successfully:", response.data);
//     return response; // Return the response for further use
//   } catch (error) {
//     console.error(
//       "Error deleting user:",
//       error.response?.data || error.message
//     );
//     throw error; // Re-throw to handle in the calling code
//   }
// };
// //changed delete user call to accept user id

// export const addRole = async (formData) => {
//   const url = `${API}/role-permission/create`;
//   const config = {
//     method: "POST",
//     url: url,
//     data: formData,
//     headers: {
//       "Content-Type": "application/json",
//       ...(token && { Authorization: `Bearer ${token}` }), // Add Authorization header
//       ...(orgToken && { "X-Org-Token": orgToken }), // Add Org token header
//     },
//   };

//   const response = await axios(config);
//   return response;
// };

// //  const addRole = async (e) => {
// //     e.preventDefault();
// //       await fetch(`${API}/role-permission/create`, {
// //         method: "POST",
// //         headers: {
// //           "Content-Type": "application/json",
// //           "Access-Control-Allow-Origin": "*",
// //         },
// //         body: JSON.stringify({
// //           role: role,
// //           permission: userRole
// //         })
// //       })
// //       .then((res) => res.json())
// //       .then((response) => {
// //         if(response.status === 201){
// //         console.log("role added", response);
// //         }
// //         else{
// //           console.log("else block");
// //         }
// //       })
// //       .catch((err) => console.log(err.message))
// //   }


export const updateRole = async (form, id) => {
  const url = `/role-permission/${id}`;
  try {
    const res = await axios.patch(url, form);
    if (res.status === 200) {
      console.log("User updated successfully:", res.data);
      return res;
    } else {
      console.error("Unexpected status code:", res.status);
      return null;
    }
  } catch (err) {
    console.error("Error during API call:", err);
    throw err;
  }
};

// ✅ Get User Profile by Token
export const userById = async (setSingleUser) => {
  try {
    const response = await axios.get("/auth/getprofile");
    setSingleUser(response.data.user);
    console.log(response.data.user);
  } catch (err) {
    console.error("Error fetching user profile:", err.message);
  }
};

// ✅ Get User Profile (no state update)
export const userNewDetails = async () => {
  try {
    const response = await axios.get("/auth/getprofile");
    console.log(response.data.user);
    return response;
  } catch (err) {
    console.error("Error fetching user profile:", err.message);
  }
};

// ✅ Get Users By Department
export const getUsersByDept = async (department) => {
  const response = await axios.post("/auth/getUsersByDept", {
    department,
    orgId: localStorage.getItem("orgID"),
  });
  return response;
};

// ✅ Invite User
export const inviteUser = async (form) => {
  try {
    const response = await axios.post("/organization/createInvite", form);
    return response;
  } catch (error) {
    console.error("Error in inviteUser API call:", error);
    throw error;
  }
};



export const useAcceptInvite = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const acceptInvite = async (token) => {
    const url = `/organization/acceptInvite/${token}`;
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await axios.post(url, {});
      setSuccess(response.data.message || "Invitation accepted successfully!");
      return response.data;
    } catch (err) {
      console.error("Error during API call:", err);
      setError(err.response?.data?.message || "An error occurred.");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { acceptInvite, loading, error, success };
};

// ✅ Update User Profile Image
export const updateUserProfileImage = async (formData, id) => {
  const url = `/auth/updateProfilephoto/${id}`;
  const response = await axios.patch(url, formData);
  return response;
};

// ✅ Get All Roles & Permissions
export const getAllRolesNPermissions = async () => {
  const response = await axios.get("/role-permission/all");
  return response;
};

// ✅ Delete Role by ID
export const deleteRole = async (roleId) => {
  if (!roleId) {
    throw new Error("Role ID is required to delete a user.");
  }

  const response = await axios.delete(`/role-permission/${roleId}`);
  console.log("User deleted successfully:", response.data);
  return response;
};

// ✅ Add Role
export const addRole = async (formData) => {
  const response = await axios.post("/role-permission/create", formData);
  return response;
};
