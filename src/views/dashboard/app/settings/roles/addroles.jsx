// import React, { useState, useEffect } from "react";
// import topHeader from "../../../../../assets/images/dashboard/top-header.png";
// import { Row, Col, Container, Form, Button } from "react-bootstrap";
// import Card from "../../../../../components/Card";
// import { API } from "../../../../../backend";
// import { BsChevronDown, BsChevronUp } from "react-icons/bs";
// import { toast, Toaster } from "react-hot-toast";
// import SubHeader from "../../../../../components/partials/dashboard/HeaderStyle/sub-header";
// import { ErrorToast, SuccessToast } from "../../../components/toast";
// import { PERMISSIONS } from "../../../../../enums/role.enum";
// import { addRole } from "../../Hook/userHooks";
// const Roles = () => {
  
//   const [formData, setFormData] = useState({
//   role: "",
//   permissions: [], // ✅ avoid undefined
// });

//   const [isChecked, setIsChecked] = useState([]);
//   const [showUser, setShowUser] = useState(true);
//   const [showLead, setShowLead] = useState(false);
//   const [showInvoice, setShowInvoice] = useState(false);
//   const [userRole, setUserRole] = useState([]);
//   const [screenWidth, setScreenWidth] = useState(window.innerWidth);
//   const [role, setRole] = useState("");

//   // const handleSubmit = async (e) => {
//   //   e.preventDefault();
//   //   await fetch(`${API}/`, {
//   //     method: "POST",
//   //     mode: "no-cors",
//   //     headers: {
//   //       "Content-Type": "application/json",
//   //       "Access-Control-Allow-Origin": "*",
//   //     },
//   //     body: JSON.stringify(formData),
//   //   })
//   //     .then((res) => res.json())
//   //     .then((response) => {
//   //       console.log("Role added");
//   //       if (response.status === 200) {
//   //         setFormData({
//   //           ...formData,
//   //           [e.target.name]: e.target.value,
//   //         });
//   //         SuccessToast("Role added successfully");
//   //       } else {
//   //         ErrorToast("Something went wrong");
//   //       }
//   //     })
//   //     .catch((err) => ErrorToast(err.message));
//   // };


//  const handleSubmit = async (e) => {
//   e.preventDefault();

//   // Group permissions by module
//   const groupedPermissions = {};

//   userRole.forEach((perm) => {
//     const module = perm.split("_")[1]?.toLowerCase() || "misc";
//     if (!groupedPermissions[module]) {
//       groupedPermissions[module] = [];
//     }
//     groupedPermissions[module].push(perm);
//   });

//   // Convert to array of { module, actions }
//   const permissionsArray = Object.entries(groupedPermissions).map(
//     ([module, actions]) => ({
//       module,
//       actions,
//     })
//   );

//   const formData = {
//     name: role, // or roleName
//     role: "Custom",
   
//     permissions: permissionsArray,
//   };

//   try {
//     const res = await addRole(formData);

//     if (res.status === 201 || res.data?.success) {
//       SuccessToast("Role created successfully");
//       setUserRole([]);
//       setRole("");
//     } else {
//       ErrorToast("Failed to create role");
//     }
//   } catch (err) {
//     console.error(err);
//     ErrorToast("Something went wrong");
//   }
// };


//   const handleChange = (e) => {
//     setRole(e.target.value);
//   };

//   // const handleSelected = (e, data) => {
//   //   if (e.target.checked) {
//   //     setUserRole([...userRole, e.target.value]);
//   //   } else {
//   //     setUserRole(userRole.filter((perm) => perm.id !== data.id));
//   //   }
//   // };
//   const handleSelected = (e) => {
//   const { value, checked } = e.target;

//   setUserRole((prev) => {
//     if (checked) {
//       // Add permission
//       return [...prev, value];
//     } else {
//       // Remove permission
//       return prev.filter((perm) => perm !== value);
//     }
//   });

//   setFormData((prev) => ({
//     ...prev,
//     permissions: checked
//       ? [...prev.permissions, value]
//       : prev.permissions.filter((perm) => perm !== value),
//   }));
// };


//   const submitForm = (e) => {
//     e.preventDefault();
//     setFormData({
//       ...formData,
//       [e.target.name]: e.target.value,
//       permissions: userRole,
//     });
//   };

//   const permissions = [
//     {
//       id: 1,
//       name: "Read",
//     },
//     {
//       id: 2,
//       name: "Write",
//     },
//     {
//       id: 3,
//       name: "Delete",
//     },
//   ];

//   const [allPermissions, setAllPermissions] = useState([]);

//   useEffect(() => {
//     const handleResize = setScreenWidth(window.innerWidth);
//     window.addEventListener("resize", handleResize);
//     return () => {
//       window.removeEventListener("resize", handleResize);
//     };
//   });

//   //   console.log("checked", userRole);
//   console.log("form data", formData);

//   return (
//     <div>
//       <SubHeader title="Roles & Permissions" />
//       <Row
//         className="text-dark pb-5"
//         style={{
//           width: "70%",
//           marginLeft: "15%",
//           minHeight: "70vh",
//           marginTop: screenWidth >= 1200 ? "-1%" : "-3%",
//         }}
//       >
//         <Col>
//           <form onSubmit={handleSubmit}>
//             <Col>
//               <div className="bg-white mb-2 px-3 rounded text-dark w-100">
//                 <Card.Header style={{ width: "100%" }}>
//                   <div
//                     sm={6}
//                     className="w-100"
//                     // onClick={() => setShowUser(!showUser)}
//                     style={{ cursor: "pointer" }}
//                   >
//                     <h5 className=" text-primary">Role</h5>
//                   </div>
//                 </Card.Header>
//                 <div className="px-4 pb-3">
//                   <Row>
//                     <Col sm={12} md={6}>
//                       <Form.Label>Enter Role</Form.Label>
//                       <Form.Control
//                         type="text"
//                         name="role"
//                         placeholder="Enter Role"
//                         className="text-dark border border-primary"
//                         onChange={handleChange}
//                         autoComplete="off"
//                       />
//                     </Col>

//                     <Row className="mt-5">
//                       <h5 className="text-primary">Permissions</h5>
//                     </Row>

//           {Object.entries(PERMISSIONS).map(([moduleName, actions]) => {
//   const permissionValues = typeof actions === "string"
//     ? [actions]
//     : Object.values(actions).flatMap((perm) =>
//         typeof perm === "string" ? [perm] : Object.values(perm)
//       );

//   return ( // ✅ This return is necessary
//     <Row key={moduleName} className="my-2">
//       <Col sm={12}>
//         <h6 className="text-primary text-capitalize">
//           {moduleName.replace(/_/g, " ")}
//         </h6>
//         <Row>
//           {permissionValues.map((perm) => (
//             <Col key={perm} sm={6} md={4} lg={3}>
//               <input
//                 type="checkbox"
//                 className="mt-2 border border-primary"
//                 name="permission"
//                 value={perm}
//                 style={{ cursor: "pointer" }}
//                 checked={formData?.permissions?.includes(perm)} // ✅ safe access
//                 onChange={(e) => handleSelected(e)}
//               />
//               <span className="ms-2">{perm}</span>
//             </Col>
//           ))}
//         </Row>
//       </Col>
//     </Row>
//   );
// })}


//                     <Row className="mt-3">
//                       <Col sm={3}>
//                         <Button type="Submit">Add</Button>
//                       </Col>
//                     </Row>
//                   </Row>
//                 </div>
//               </div>

//               {/* <div className="bg-white mb-2 px-3 rounded text-dark w-100">
//                 <Card.Header style={{ width: "100%" }}>
//                   <div
//                     sm={6}
//                     className="w-100"
//                     onClick={() => setShowLead(!showLead)}
//                     style={{ cursor: "pointer" }}
//                   >
//                     <h4 className=" text-primary fw-bold">Lead</h4>
//                   </div>
//                   <div sm={1}>
//                     {showLead === false ? (
//                       <BsChevronDown
//                         className="fs-4 fw-bold"
//                         onClick={() => setShowLead(true)}
//                         style={{ cursor: "pointer" }}
//                       />
//                     ) : (
//                       <BsChevronUp
//                         className="fs-4 fw-bold"
//                         onClick={() => setShowLead(false)}
//                         style={{ cursor: "pointer" }}
//                       />
//                     )}
//                   </div>
//                 </Card.Header>
//                 {showLead === true && (
//                   <div className="px-4">
//                     <Row>
//                       <Col sm={12} md={6}>
//                         <Form.Label>Enter Role</Form.Label>
//                         <Form.Control
//                           type="text"
//                           name="role"
//                           placeholder="Enter Role"
//                           className="text-dark border border-primary"
//                           onChange={handleChange}
//                           autoComplete="off"
//                         />
//                       </Col>

//                       <Row sm={12} className="my-3">
//                         {permissions.map((data) => (
//                           <Col sm={6} md={4} lg={3}>
//                             <input
//                               type="checkbox"
//                               className="mt-2 border border-primary"
//                               name="permission"
//                               value={data.name}
//                               style={{ cursor: "pointer" }}
//                               // checked={isChecked}
//                               onChange={(e) => {
//                                 handleSelected(e, data);
//                               }}
//                             />
//                             <span>{data.name}</span>
//                           </Col>
//                         ))}
//                       </Row>
//                     </Row>
//                   </div>
//                 )}
//               </div> */}

//               {/* <div className="bg-white mb-2 px-3 rounded text-dark w-100">
//                 <Card.Header style={{ width: "100%" }}>
//                   <div
//                     sm={6}
//                     className="w-100"
//                     onClick={() => setShowInvoice(!showInvoice)}
//                     style={{ cursor: "pointer" }}
//                   >
//                     <h4 className=" text-primary fw-bold">Invoice</h4>
//                   </div>
//                   <div sm={1}>
//                     {showInvoice === false ? (
//                       <BsChevronDown
//                         className="fs-4 fw-bold"
//                         onClick={() => setShowInvoice(true)}
//                         style={{ cursor: "pointer" }}
//                       />
//                     ) : (
//                       <BsChevronUp
//                         className="fs-4 fw-bold"
//                         onClick={() => setShowInvoice(false)}
//                         style={{ cursor: "pointer" }}
//                       />
//                     )}
//                   </div>
//                 </Card.Header>
//                 {showInvoice === true && (
//                   <div className="px-4">
//                     <Row>
//                       <Col sm={12} md={6}>
//                         <Form.Label>Enter Role</Form.Label>
//                         <Form.Control
//                           type="text"
//                           name="role"
//                           placeholder="Enter Role"
//                           className="text-dark border border-primary"
//                           onChange={handleChange}
//                           autoComplete="off"
//                         />
//                       </Col>

//                       <Row sm={12} className="my-3">
//                         {permissions.map((data) => (
//                           <Col sm={6} md={4} lg={3}>
//                             <input
//                               type="checkbox"
//                               className="mt-2 border border-primary"
//                               name="permission"
//                               value={data.name}
//                               style={{ cursor: "pointer" }}
//                               // checked={isChecked}
//                               onChange={(e) => {
//                                 handleSelected(e, data);
//                               }}
//                             />
//                             <span>{data.name}</span>
//                           </Col>
//                         ))}
//                       </Row>
//                     </Row>
//                   </div>
//                 )}
//                 <Row className="mx-2 pb-3">
//                   <Col sm={3}>
//                     <Button type="submit">Add</Button>
//                   </Col>
//                 </Row>
//               </div> */}
//             </Col>
//           </form>
//         </Col>
//       </Row>
//     </div>
//   );
// };

// export default Roles;
import React, { useState, useEffect } from "react";
import { Row, Col, Form, Button } from "react-bootstrap";
import Card from "../../../../../components/Card";
import SubHeader from "../../../../../components/partials/dashboard/HeaderStyle/sub-header";
import { ErrorToast, SuccessToast } from "../../../components/toast";
import { PERMISSIONS } from "../../../../../enums/role.enum";
import { addRole } from "../../Hook/userHooks";

// Create a map from permission string to top-level module
const getPermissionModuleMap = (permissionsObj) => {
  const map = {};

  const traverse = (obj, parentKey) => {
    for (const key in obj) {
      const value = obj[key];
      if (typeof value === "string") {
        map[value] = parentKey.toLowerCase();
      } else if (typeof value === "object") {
        traverse(value, parentKey);
      }
    }
  };

  for (const topLevelKey in permissionsObj) {
    traverse(permissionsObj[topLevelKey], topLevelKey);
  }

  return map;
};

const PERMISSION_TO_MODULE = getPermissionModuleMap(PERMISSIONS);

const Roles = () => {
  const [role, setRole] = useState("");
  const [userRole, setUserRole] = useState([]);
  const [formData, setFormData] = useState({ role: "", permissions: [] });
  const [screenWidth, setScreenWidth] = useState(window.innerWidth);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const grouped = {};
    userRole.forEach((perm) => {
      const module = PERMISSION_TO_MODULE[perm] || "misc";
      if (!grouped[module]) grouped[module] = [];
      grouped[module].push(perm);
    });

    const permissionsArray = Object.entries(grouped).map(([module, actions]) => ({
      module,
      actions,
    }));

    const payload = {
      name: role,
      role: "Custom",
     
      permissions: permissionsArray,
    };

    try {
      const res = await addRole(payload);
      if (res.status === 201 || res.data?.success) {
        SuccessToast("Role created successfully");
        setUserRole([]);
        setRole("");
      } else {
        ErrorToast("Failed to create role");
      }
    } catch (err) {
      console.error(err);
      ErrorToast("Something went wrong");
    }
  };

  const handleSelected = (e) => {
    const { value, checked } = e.target;
    setUserRole((prev) =>
      checked ? [...prev, value] : prev.filter((perm) => perm !== value)
    );
    setFormData((prev) => ({
      ...prev,
      permissions: checked
        ? [...prev.permissions, value]
        : prev.permissions.filter((perm) => perm !== value),
    }));
  };

  const handleResize = () => setScreenWidth(window.innerWidth);

  useEffect(() => {
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="form-wrapper">
      <SubHeader title="Roles & Permissions" />
      <Row
        className="text-dark pb-5 form-css "
        style={{
          width: "70%",
          marginLeft: "15%",
          minHeight: "70vh",
          marginTop: screenWidth >= 1200 ? "-1%" : "-3%",
        }}
      >
        <Col>
          <form onSubmit={handleSubmit}>
            <Card className="bg-white mb-2 px-3 rounded text-dark w-100">
              <Card.Header>
                <h5 className="text-primary">Role</h5>
              </Card.Header>
              <div className="px-4 pb-3">
                <Row>
                  <Col sm={12} md={6}>
                    <Form.Label>Enter Role</Form.Label>
                    <Form.Control
                      type="text"
                      name="role"
                      placeholder="Enter Role"
                      className="text-dark border border-primary"
                      onChange={(e) => setRole(e.target.value)}
                      autoComplete="off"
                      value={role}
                    />
                  </Col>
                </Row>
                <Row className="mt-4">
                  <h5 className="text-primary">Permissions</h5>
                </Row>
                {Object.entries(PERMISSIONS).map(([moduleName, actions]) => {
                  const permissionValues = typeof actions === "string"
                    ? [actions]
                    : Object.values(actions).flatMap((perm) =>
                        typeof perm === "string" ? [perm] : Object.values(perm)
                      );

                  return (
                    <Row key={moduleName} className="my-2">
                      <Col sm={12}>
                        <h6 className="text-primary text-capitalize">
                          {moduleName.replace(/_/g, " ")}
                        </h6>
                        <Row>
                          {permissionValues.map((perm) => (
                            <Col key={perm} sm={6} md={4} lg={3}>
                              <Form.Check
                                type="checkbox"
                                className="mt-2 border border-primary"
                                name="permission"
                                value={perm}
                                checked={formData.permissions.includes(perm)}
                                onChange={handleSelected}
                                label={perm}
                              />
                            </Col>
                          ))}
                        </Row>
                      </Col>
                    </Row>
                  );
                })}
                <Row className="mt-3">
                  <Col sm={3}>
                    <Button type="submit">Add</Button>
                  </Col>
                </Row>
              </div>
            </Card>
          </form>
        </Col>
      </Row>
    </div>
  );
};

export default Roles;
