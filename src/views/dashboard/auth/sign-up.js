import React, { useEffect, useState } from "react";
import { Row, Col, Image, Form, Button, ListGroup, Modal } from "react-bootstrap";
import { Link, useHistory } from "react-router-dom";
import Card from "../../../components/Card";
import { API } from "../../../backend";
import { toast } from 'react-hot-toast';
// img
// import facebook    from     '../../../assets/images/brands/fb.svg'
// import google    from     '../../../assets/images/brands/gm.svg'
// import instagram    from     '../../../assets/images/brands/im.svg'
// import linkedin  from     '../../../assets/images/brands/li.svg';
import auth1 from "../../../assets/images/auth/01.png";
import auth5 from "../../../assets/images/auth/05.png";
import { createUser } from "../app/Hook/userHooks";
import { ErrorToast, SuccessToast } from "../components/toast";
import { cubicle2 } from "../../../assets/images";
import { AiFillEye, AiFillEyeInvisible } from "react-icons/ai";
import SignupForm
 from "./components/SignupForm";
import SignupSuccessModal from "./components/SignupSuccessModal";
const SignUp = () => {
  const [form, setForm] = useState({});
  const [inputType, setInputType] = useState("password");
  const [disable, setDisable] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const location = useHistory();

  

  // const handleChange = (e) => {
  //    e.preventDefault();
  //   setForm({
  //     ...form,
  //     [e.target.name]: e.target.value,
  //     role: "User",
  //     // permissions: [
  //     //   {
  //     //     module: "firm",
  //     //     action: ["Create", "Read", "Update", "Delete"]
  //     //   },
  //     //   {
  //     //     module: "client",
  //     //     action: ["Create", "Read", "Update", "Delete"]
  //     //   },
  //     //   {
  //     //     module: "tax",
  //     //     action: ["Create", "Read", "Update", "Delete"]
  //     //   },
  //     //   {
  //     //     module: "invoice",
  //     //     action: ["Create", "Read", "Update", "Delete"]
  //     //   },
  //     //   {
  //     //     module: "lead",
  //     //     action: ["Create", "Read", "Update", "Delete"]
  //     //   },
  //     //   {
  //     //     module: "purchase",
  //     //     action: ["Create", "Read", "Update", "Delete"]
  //     //   },
  //     //   {
  //     //     module: "product",
  //     //     action: ["Create", "Read", "Update", "Delete"]
  //     //   }
  //     // ]
  //   });
  // };
const handleChange = (e) => {
  e.preventDefault();

  // Update the state dynamically based on the input's name and value
  setForm((prevForm) => ({
    ...prevForm,
    [e.target.name]: e.target.value, // Dynamically set the field by name
  
  }));

  console.log("Updated Form State:", {
    ...form,
    [e.target.name]: e.target.value,
  });
};

  const [createOrg, setCreateOrg] = useState(false);

  const register = (e) => {
  // e.preventDefault();
  setDisable(true);
  createUser(form)
    .then((response) => {
      console.log(response)
      if (response.code === 201) {
        // res.email does not exist, so use form.email
        localStorage.setItem("AdminEmail", form.email);
        localStorage.setItem("AdminContact",form.phone);
        localStorage.setItem("ContactName",form.firstName);
        console.log("email set into localstorage", form.email);
         console.log("name set into localstorage", form.firstName);
        SuccessToast("Registered successfully");
        setDisable(false);
        setCreateOrg(true);
        // location.push('/admin-register')
      } else {
        ErrorToast("Unable to register");
      }
    })
    .catch((err) => {
      ErrorToast(err.response?.data?.message || "Registration failed");
      setDisable(false);
    });
};


  return (
    
     <>
      <SignupForm
        cubicle2={cubicle2}
        auth1={auth1}
        form={form}
        inputType={inputType}
        showConfirm={showConfirm}
        disable={disable}
        register={register}
        handleChange={handleChange}
        setInputType={setInputType}
        setShowConfirm={setShowConfirm}
        createOrg={createOrg}
        setCreateOrg={setCreateOrg}
      />
      <SignupSuccessModal createOrg={createOrg} setCreateOrg={setCreateOrg} />
    </>
    
  );
};

export default SignUp;
