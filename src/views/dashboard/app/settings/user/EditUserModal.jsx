

//  import React, { useState, useEffect } from "react";
// import { Modal, Button, Form, Row, Col } from "react-bootstrap";
// import { updateUser } from "../../Hook/userHooks";
// import { SuccessToast, ErrorToast } from "../../../components/toast";
// import { PERMISSIONS } from "../../../../../enums/role.enum";
// import { ROLE_PERMISSIONS_MAP } from "../../../../../constants/rolePermissions";

// const EditUserModal = ({ show, onClose, user, onSave }) => {
//   console.log("user in edit user" ,user);
//   const [formData, setFormData] = useState({
//     memberId:"",
//     role: "",
//     permissions: [],
//   });

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     console.log(user.memberId, "se effect");
//     if (user) {
//       console.log(user);
//       setFormData({
//         memberId:user.memberId||"",
//         role: user.role || "",
//         permissions: user.permissions || [],
//       });
//     }
//   }, [user]);

//   const handleRoleChange = (e) => {
//     const selectedRole = e.target.value;
//     const defaultPermissions = ROLE_PERMISSIONS_MAP[selectedRole] || [];

//     setFormData((prev) => ({
//       ...prev,
//       role: selectedRole,
//       permissions: defaultPermissions,
//     }));
//   };

//   const togglePermission = (perm) => {
//     setFormData((prev) => ({
//       ...prev,
//       permissions: prev.permissions.includes(perm)
//         ? prev.permissions.filter((p) => p !== perm)
//         : [...prev.permissions, perm],
//     }));
//   };

//   const handleSave = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const overridePermissions = Object.entries(PERMISSIONS).map(
//         ([module, actionsObj]) => {
//           const nestedPermissions = typeof actionsObj === "object"
//             ? Object.values(actionsObj).flatMap((sub) =>
//                 typeof sub === "string" ? [sub] : Object.values(sub)
//               )
//             : [actionsObj];

//           const allowedActions = nestedPermissions.filter((perm) =>
//             formData.permissions.includes(perm)
//           );

//           return allowedActions.length > 0
//             ? { module: module.toLowerCase(), actions: allowedActions }
//             : null;
//         }
//       ).filter(Boolean);

//       const apiData = {
//         Role: formData.role,
//         custom: !ROLE_PERMISSIONS_MAP[formData.role]?.every((perm) =>
//           formData.permissions.includes(perm)
//         ),
//         overridePermissions,
//       };

//       const response = await updateUser(apiData, formData.memberId);

//       if (response.status === 200) {
//         SuccessToast("User updated successfully");
//         onSave(response);
//         onClose();
//       } else {
//         ErrorToast("Failed to update user");
//       }
//     } catch (err) {
//       console.error("Error updating user:", err);
//       setError("Failed to update the user. Please try again.");
//       ErrorToast("Something went wrong while updating");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} backdrop="static" keyboard={false} size="lg">
//       <Modal.Header closeButton>
//         <Modal.Title>Edit User</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         {error && <p className="text-danger">{error}</p>}
//         <Form>
//           <Form.Group className="mb-3" controlId="editRole">
//             <Form.Label>Role</Form.Label>
//             <Form.Select
//               name="role"
//               value={formData.role}
//               onChange={handleRoleChange}
//             >
//               <option value="">Select Role</option>
//               {Object.keys(ROLE_PERMISSIONS_MAP).map((roleKey) => (
//                 <option key={roleKey} value={roleKey}>
//                   {roleKey}
//                 </option>
//               ))}
//             </Form.Select>
//           </Form.Group>

//           {/* Show all modules with permission checkboxes */}
//           {Object.entries(PERMISSIONS).map(([moduleName, actionsObj], index) => {
//             const permissions = typeof actionsObj === "object"
//               ? Object.values(actionsObj).flatMap((sub) =>
//                   typeof sub === "string" ? [sub] : Object.values(sub)
//                 )
//               : [actionsObj];

//             return (
//               <div key={index} className="mb-3">
//                 <h6 className="text-primary text-capitalize">{moduleName.replace(/_/g, ' ')}</h6>
//                 <Row>
//                   {permissions.map((perm) => (
//                     <Col key={perm} xs={12} sm={6} md={4}>
//                       <Form.Check
//                         type="checkbox"
//                         label={perm}
//                         value={perm}
//                         checked={formData.permissions.includes(perm)}
//                         onChange={() => togglePermission(perm)}
//                       />
//                     </Col>
//                   ))}
//                 </Row>
//               </div>
//             );
//           })}
//         </Form>
//       </Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={onClose} disabled={loading}>
//           Cancel
//         </Button>
//         <Button variant="primary" onClick={handleSave} disabled={loading}>
//           {loading ? "Saving..." : "Save"}
//         </Button>
//       </Modal.Footer>
//     </Modal>
//   );
// };

// export default EditUserModal;
// import React, { useState, useEffect } from "react";
// import { Modal, Button, Form, Row, Col } from "react-bootstrap";
// import { updateUser } from "../../Hook/userHooks";
// import { SuccessToast, ErrorToast } from "../../../components/toast";
// import { PERMISSIONS } from "../../../../../enums/role.enum";
// import { ROLE_PERMISSIONS_MAP } from "../../../../../constants/rolePermissions";
// import useFullPageLoader from "../../Hook/useFullPageLoader";
// const EditUserModal = ({ show, onClose, user, onSave }) => {
//   const [formData, setFormData] = useState({
//     memberId: "",
//     role: "",
//     customRoleName: "",
//     permissions: [],
//   });
// const [loader, showLoader, hideLoader]= useState("");
//   const [showPermissions, setShowPermissions] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

 
// useEffect(() => {
//   if (user) {
//     const flatPermissions = (user.permissions || []).flatMap(p => p.actions || []);

//     setFormData({
//       memberId: user.memberId || "",
//       role: user.role || "",
//       customRoleName: user.role === "Custom" ? user.roleName || "" : "",
//       permissions: flatPermissions,
//     });
//   }
// }, [user]);

//   const handleRoleChange = (e) => {
//     const selectedRole = e.target.value;
//     const defaultPermissions = ROLE_PERMISSIONS_MAP[selectedRole] || [];
//     setFormData((prev) => ({
//       ...prev,
//       role: selectedRole,
//       customRoleName: selectedRole === "Custom" ? "" : "",
//       permissions: defaultPermissions,
//     }));
//     setShowPermissions(false);
//   };

//   const togglePermission = (perm) => {
//     setFormData((prev) => ({
//       ...prev,
//       permissions: prev.permissions.includes(perm)
//         ? prev.permissions.filter((p) => p !== perm)
//         : [...prev.permissions, perm],
//     }));
//   };

//   const handleSave = async () => {
//     try {
//       setLoading(true);
//       setError("");

//       const overridePermissions = Object.entries(PERMISSIONS).map(([module, actionsObj]) => {
//         const nested = typeof actionsObj === "object"
//           ? Object.values(actionsObj).flatMap((sub) => typeof sub === "string" ? [sub] : Object.values(sub))
//           : [actionsObj];

//         const allowed = nested.filter((perm) => formData.permissions.includes(perm));
//         return allowed.length > 0 ? { module: module.toLowerCase(), actions: allowed } : null;
//       }).filter(Boolean);

//       const isCustom = formData.role === "Custom";
//       const apiData = {
//         Role: isCustom ? formData.customRoleName : formData.role,
//         custom: isCustom,
//         overridePermissions,
//       };
//      showLoader();
//       const response = await updateUser(apiData, formData.memberId);
//       if (response.status === 200) {
//         SuccessToast("User updated successfully");
//         onSave(response);
//         onClose();
//         hideLoader();
//       } else {
//         hideLoader();
//         ErrorToast("Failed to update user");

//       }
//     } catch (err) {
//       hideLoader();

//       console.error("Error updating user:", err);
//       setError("Failed to update the user. Please try again.");
//       ErrorToast("Something went wrong while updating");
//     } finally {
//       hideLoader();
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} backdrop="static" keyboard={false} size="lg">
//       <Modal.Header closeButton>
//         <Modal.Title>Edit User</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         {error && <p className="text-danger">{error}</p>}
//         <Form>
//           {/* Role Dropdown */}
//           <Form.Group className="mb-3" controlId="editRole">
//             <Form.Label>Role</Form.Label>
//             <Form.Select
//               name="role"
//               value={formData.role}
//               onChange={handleRoleChange}
//             >
//               <option value="">Select Role</option>
//               {Object.keys(ROLE_PERMISSIONS_MAP).map((roleKey) => (
//                 <option key={roleKey} value={roleKey}>
//                   {roleKey}
//                 </option>
//               ))}
//               <option value="Custom">Custom</option>
//             </Form.Select>
//           </Form.Group>

//           {/* Custom Role Input */}
//           {formData.role === "Custom" && (
//             <Form.Group className="mb-3" controlId="customRoleName">
//               <Form.Label>Custom Role Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 placeholder="Enter new role name"
//                 value={formData.customRoleName}
//                 onChange={(e) =>
//                   setFormData((prev) => ({
//                     ...prev,
//                     customRoleName: e.target.value,
//                   }))
//                 }
//               />
//             </Form.Group>
//           )}

//           {/* Show Permissions Button */}
//       {formData.role && (
//   <div className="mb-3 d-flex gap-2 align-items-center">
//     {!showPermissions && (
//       <Button variant="outline-primary" onClick={() => setShowPermissions(true)}>
//         Set Permissions
//       </Button>
//     )}
//     {showPermissions && (
//       <>
//         <Button variant="outline-secondary" onClick={() => setShowPermissions(false)}>
//           Close Permissions
//         </Button>
//       </>
//     )}
//   </div>
  
// )}

//           {/* Permissions Section */}
//           {showPermissions && (
//             <>
//               <hr />
//               {Object.entries(PERMISSIONS).map(([moduleName, actionsObj], index) => {
//                 const permissions = typeof actionsObj === "object"
//                   ? Object.values(actionsObj).flatMap((sub) =>
//                       typeof sub === "string" ? [sub] : Object.values(sub)
//                     )
//                   : [actionsObj];

//                 return (
//                   <div key={index} className="mb-3">
//                     <h6 className="text-primary text-capitalize">{moduleName.replace(/_/g, " ")}</h6>
//                     <Row>
//                       {permissions.map((perm) => (
//                         <Col key={perm} xs={12} sm={6} md={4}>
//                           <Form.Check
//                             type="checkbox"
//                             label={perm}
//                             value={perm}
//                             checked={formData.permissions.includes(perm)}
//                             onChange={() => togglePermission(perm)}
//                           />
//                         </Col>
//                       ))}
//                     </Row>
//                   </div>
//                 );
//               })}
//             </>
//           )}
//         </Form>
//       </Modal.Body>
//       <Modal.Footer>
//         <Button variant="secondary" onClick={onClose} disabled={loading}>
//           Cancel
//         </Button>
//         <Button variant="primary" onClick={handleSave} disabled={loading}>
//           {loading ? "Saving..." : "Save"}
//         </Button>
//       </Modal.Footer>
//     </Modal>
   
//   );
// };

// export default EditUserModal;
import React, { useState, useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { useHistory } from "react-router-dom";
import { updateUser } from "../../Hook/userHooks";
import { SuccessToast, ErrorToast } from "../../../components/toast";
import { PERMISSIONS } from "../../../../../enums/role.enum";
import { ROLE_PERMISSIONS_MAP } from "../../../../../constants/rolePermissions";
import useFullPageLoader from "../../Hook/useFullPageLoader";
import EditRoleModal from "../roles/EditRoleModal";
const EditUserModal = ({ show, onClose, user, onSave }) => {
  const [formData, setFormData] = useState({
    memberId: "",
    role: "",
    customRoleName: "",
    permissions: [],
  });
  const [loader, showLoader, hideLoader] = useFullPageLoader();
  const [showPermissions, setShowPermissions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const history = useHistory();

  useEffect(() => {
    if (user) {
      const flatPermissions = (user.permissions || []).flatMap((p) => p.actions || []);
      setFormData({
        memberId: user.memberId || "",
        role: user.role || "",
        customRoleName: user.role === "Custom" ? user.roleName || "" : "",
        permissions: flatPermissions,
      });
    }
  }, [user]);

  const handleRoleChange = (e) => {
    const selectedRole = e.target.value;
    const defaultPermissions = ROLE_PERMISSIONS_MAP[selectedRole] || [];

    setFormData((prev) => ({
      ...prev,
      role: selectedRole,
      customRoleName: selectedRole === "Custom" ? "" : "",
      permissions: defaultPermissions,
    }));
    setShowPermissions(false);
const orgName= localStorage.getItem("orgName");
    // Redirect to role settings if custom role is selected
     if (selectedRole === "Custom") {
       history.push(`/${orgName}/dashboard/settings/roles/roles`);
     }
  };

  const togglePermission = (perm) => {
    setFormData((prev) => ({
      ...prev,
      permissions: prev.permissions.includes(perm)
        ? prev.permissions.filter((p) => p !== perm)
        : [...prev.permissions, perm],
    }));
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      setError("");
      showLoader();

      const overridePermissions = Object.entries(PERMISSIONS).map(([module, actionsObj]) => {
        const nested = typeof actionsObj === "object"
          ? Object.values(actionsObj).flatMap((sub) =>
              typeof sub === "string" ? [sub] : Object.values(sub)
            )
          : [actionsObj];

        const allowed = nested.filter((perm) => formData.permissions.includes(perm));
        return allowed.length > 0 ? { module: module.toLowerCase(), actions: allowed } : null;
      }).filter(Boolean);

      const isCustom = formData.role === "Custom";
      const apiData = {

        Role: isCustom ? formData.customRoleName : formData.role,
        custom: isCustom,
        overridePermissions,

      };

      const response = await updateUser(apiData, formData.memberId);
      if (response.status === 200) {
        SuccessToast("User updated successfully");
        onSave(response);
        onClose();
      } else {
        ErrorToast("Failed to update user");
      }


      console.log("Form data before API call:", formData);
      // Log the data to be sent to the API
      console.log("API Data to update user:", apiData, formData._id);
      // Ensure the user ID is included
      console.log("User ID for update:", formData._id);

      // Call the API to update the user
     
      console.log("User updated successfully:", response);

      // Notify the parent component of the update
      onSave(response);
      console.log("User updated successfully:", response);
      if (response.status === 200) {
        SuccessToast("User updated successfully:");
      } else {
        ErrorToast("Failed to update user");
      }
      // else if{}
      onClose();

    } catch (err) {
      console.error("Error updating user:", err);
      setError("Failed to update the user. Please try again.");
      ErrorToast("Something went wrong while updating");
    } finally {
      hideLoader();
      setLoading(false);
    }
  };

  return (

    <>
      {loader}
      <Modal show={show} onHide={onClose} backdrop="static" keyboard={false} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {error && <p className="text-danger">{error}</p>}
          <Form>
            <Form.Group className="mb-3" controlId="editRole">
              <Form.Label>Role</Form.Label>
              <Form.Select name="role" value={formData.role} onChange={handleRoleChange}>
                <option value="">Select Role</option>
                {Object.keys(ROLE_PERMISSIONS_MAP).map((roleKey) => (
                  <option key={roleKey} value={roleKey}>
                    {roleKey}
                  </option>
                ))}
                <option value="Custom">Custom</option>
              </Form.Select>

            </Form.Group>

            {formData.role === "Custom" && (
              <Form.Group className="mb-3" controlId="customRoleName">
                <Form.Label>Custom Role Name</Form.Label>
                <Form.Control
                  type="text"
                  placeholder="Enter new role name"
                  value={formData.customRoleName}
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      customRoleName: e.target.value,
                    }))
                  }
                />
              </Form.Group>
            )}

            {formData.role && (
              <div className="mb-3 d-flex gap-2 align-items-center">
                {!showPermissions ? (
                  <Button variant="outline-primary" onClick={() => setShowPermissions(true)}>
                    Set Permissions
                  </Button>
                ) : (
                  <Button variant="outline-secondary" onClick={() => setShowPermissions(false)}>
                    Close Permissions
                  </Button>
                )}
              </div>
            )}

            {showPermissions && (
              <>
                <hr />
                {Object.entries(PERMISSIONS).map(([moduleName, actionsObj], index) => {
                  const permissions = typeof actionsObj === "object"
                    ? Object.values(actionsObj).flatMap((sub) =>
                        typeof sub === "string" ? [sub] : Object.values(sub)
                      )
                    : [actionsObj];

                  return (
                    <div key={index} className="mb-3">
                      <h6 className="text-primary text-capitalize">
                        {moduleName.replace(/_/g, " ")}
                      </h6>
                      <Row>
                        {permissions.map((perm) => (
                          <Col key={perm} xs={12} sm={6} md={4}>
                            <Form.Check
                              type="checkbox"
                              label={perm}
                              value={perm}
                              checked={formData.permissions.includes(perm)}
                              onChange={() => togglePermission(perm)}
                            />
                          </Col>
                        ))}
                      </Row>
                    </div>
                  );
                })}
              </>
            )}
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleSave} disabled={loading}>
            {loading ? "Saving..." : "Save"}
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
};

export default EditUserModal;

//changed edit user modal according to fields expected in backend

