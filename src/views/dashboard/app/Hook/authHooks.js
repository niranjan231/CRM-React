import {axiosInstance as axios} from "../../../../lib/axios";
import { API } from "../../../../backend";







export const logoutUser = async () => {
    try {
    // 🟢 1. Hit logout API
    await axios.post("/auth/logout");

    // 🧹 2. Clear local storage
    localStorage.clear();

    // 🔁 3. Redirect to login page
    window.location.href = "/"; // or useNavigate("/login") if using react-router

  } catch (error) {
    console.error("Logout failed:", error.message);
  }
};
 //added the api call for logout



// const token= localStorage.getItem("authToken")
// console.log("token in authooks",token)
// export const forgotPassword = async (form) => {
//     const url = `${API}/auth/forgot`;
//     const config = {
//         method: "POST",
//         url: url,
//         data: form,
//         headers: {
//             'Content-Type': 'application/json',
//               ...(token && { Authorization: `Bearer ${token}` }), // Include Authorization header if token exists
//         }
//     }
//     const response = await axios(config);
//     return response;
// };
{/*added sample forgot route*/}
// Using the 'macaddress' library
// export const signInUser = async (form) => {
//   try {
//     const macAddress = await getMacAddress();
    
//     const payload = {
//       ...form,
//       macAddress, // 🟢 Include MAC address
//     };

//     const response = await axios.post("/auth/signin", payload);

//     return response;
//   } catch (error) {
//     console.error("Error signing in user:", error.response?.data?.message || error.message);
//     throw error;
//   }
// };

export const signInUser = async (form) => {
  try {
    const response = await axios.post("/auth/signin", form);
    
    // ✅ No need to access token from response
    // Authentication is now managed via secure cookies
    return response;
  } catch (error) {
    console.error("Error signing in user:", error.response?.data?.message);
    throw error;
  }
};




export const updateUser = async (form, id) => {
  const url = `/auth/updateUser/${id}`;
  const response = await axios.patch(url, form);
  return response;
};


export const resetPassword = async (token, password) => {
  try {
    const response = await axios.post("/auth/reset", {
      token,
      password,
    });
    return response;
  } catch (error) {
    throw error.response?.data || { message: "An error occurred" };
  }
};

//updated paswword to resetpassword after recieving link

export const generateQr = async () => {
  try {
    const response = await axios.post("/auth/generate-2fa-qr");
    
    // ✅ No need to access token from response
    // Authentication is now managed via secure cookies
    return response;
  } catch (error) {
    console.error("Error signing in user:", error.response?.data?.message);
    throw error;
  }
};

export const verifyQr = async (otp) => {
  try {
    const response = await axios.post("/auth/verify-2fa-setup", {
      otp: otp, // or simply { otp } using ES6 shorthand
    });

    return response;
  } catch (error) {
    console.error("Error verifying 2FA:", error.response?.data?.message);
    throw error;
  }
};
export const twofaLogin = async ({otp,uid}) => {
  try {
    const response = await axios.post("/auth/verify-2fa-login", {
      uid:uid,
      otp: otp, // or simply { otp } using ES6 shorthand
    });

    return response;
  } catch (error) {
    console.error("Error verifying 2FA:", error.response?.data?.message);
    throw error;
  }
};
export const pwlessLogin = async (email) => {
  try {
    const response = await axios.post("/auth/send-login-otp", {
      email:email
    });

    return response;
  } catch (error) {
    console.error("Error verifying 2FA:", error.response?.data?.message);
    throw error;
  }
};
export const otpLogin = async (email,otp) => {
  try {
    const response = await axios.post("/auth/verify-login-otp", {
      email:email,
      otp:otp,
    });

console.log(response,"response of otp logij");
    return response;
    
  } catch (error) {
    console.error("Error verifying 2FA:", error.response?.data?.message);
    throw error;
  }
};
