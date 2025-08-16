// import axios from "axios";
// import { API } from "../../../../backend"

// const baseUrl = `${API}/activities`
// const loginToken = localStorage.getItem("loginToken");
// const orgToken = localStorage.getItem("orgToken");
// console.log("orgtoken in firm hooks", orgToken);
// console.log("logintoken in firm hooks", loginToken);


// export const addRecentActivity = async (form) => {
//     const url = `${baseUrl}/add`;
//     const config = {
//         method: "POST",
//         url: url,
//         data: form,
//         headers: {
//             "Content-Type": "application/json",
//         },
//     };

//     const response = await axios(config);
//     return response;
// };

// export const getRecentActivities = async (module) => {
    
//     const url = `${baseUrl}/${module}`;
//     const config = {
//         method: "GET",
//         url: url,
//         headers: {
//             "Content-Type": "application/json",
//         },
//     };

//     const response = await axios(config);
//     return response;
// };

// export const getEntityRecentActivities = async (module) => {
//     const url = `${baseUrl}/module/${module}`;
//     const config = {
//         method: "GET",
//         url: url,
//         headers: {
//             "Content-Type": "application/json",
//             ...(loginToken && { Authorization: `Bearer ${loginToken}` }),
//       ...(orgToken && { "X-Org-Token": orgToken }),
//         },
//     };

//     const response = await axios(config);
//     return response;
// };
import { axiosInstance as axios } from "../../../../lib/axios";
import { API } from "../../../../backend";

const baseUrl = `${API}/activities`;

// ✅ Add recent activity
export const addRecentActivity = async (form) => {
  try {
    const response = await axios.post(`${baseUrl}/add`, form, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    return response;
  } catch (err) {
    console.error("Error adding recent activity:", err);
    throw err;
  }
};

// ✅ Get recent activities by module
export const getRecentActivities = async (module) => {
  try {
    const response = await axios.get(`${baseUrl}/${module}`);
    return response;
  } catch (err) {
    console.error("Error fetching recent activities:", err);
    throw err;
  }
};

// ✅ Get entity-specific recent activities
export const getEntityRecentActivities = async (module) => {
  try {
    const response = await axios.get(`${baseUrl}/module/${module}`);
    return response;
  } catch (err) {
    console.error("Error fetching entity recent activities:", err);
    throw err;
  }
};
