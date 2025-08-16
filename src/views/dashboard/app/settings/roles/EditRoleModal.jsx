// // import React, { useState, useEffect } from "react";
// // import { Modal, Button, Form, Row, Col } from "react-bootstrap";
// // import { PERMISSIONS } from "../../../../../enums/role.enum";
// // import { updateRole } from "../../Hook/rolsNpermissionhooks";
// // import { SuccessToast, ErrorToast } from "../../../components/toast";


// // const EditRoleModal = ({ show, onClose, roleData, onSave,roles }) => {
// //     console.log("props",  roles)
// //   const [formData, setFormData] = useState({
// //     role: roleData?.name || "",
// //     permissions: roleData?.permissions || [],
// //   });
// //   const [showPermissions, setShowPermissions] = useState(true);
// //   const [loading, setLoading] = useState(false);

// //   useEffect(() => {
// //     if (roleData) {
// //       setFormData({
// //         role: roleData.name,
// //         permissions: roleData.permissions || [],
// //       });
// //     }
// //   }, [roleData]);

// //   const togglePermission = (perm) => {
// //     setFormData((prev) => {
// //       const hasPerm = prev.permissions.includes(perm);
// //       return {
// //         ...prev,
// //         permissions: hasPerm
// //           ? prev.permissions.filter((p) => p !== perm)
// //           : [...prev.permissions, perm],
// //       };
// //     });
// //   };

// //   const handleSave = async () => {
// //     setLoading(true);

// //     // Group permissions by module
// //     const groupedPermissions = {};
// //     formData.permissions.forEach((perm) => {
// //       const module = perm.split("_")[1]?.toLowerCase() || "misc";
// //       if (!groupedPermissions[module]) groupedPermissions[module] = [];
// //       groupedPermissions[module].push(perm);
// //     });

// //     const formattedPermissions = Object.entries(groupedPermissions).map(
// //       ([module, actions]) => ({ module, actions })
// //     );

// //     const updatedRole = {
// //       name: formData.role,
// //       role: formData.role === "Custom" ? "Custom" : "Standard",
// //       permissions: formattedPermissions,
// //     };

// //     try {
// //       const res = await updateRole(roleData._id, updatedRole);
// //       if (res.status === 200 || res.data?.success) {
// //         SuccessToast("Role updated successfully");
// //         onSave(); // optional refresh callback
// //         onClose();
// //       } else {
// //         ErrorToast("Failed to update role");
// //       }
// //     } catch (err) {
// //       console.error(err);
// //       ErrorToast("Something went wrong");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   return (
// //     <Modal show={show} onHide={onClose} backdrop="static" keyboard={false} size="lg">
// //       <Modal.Header closeButton>
// //         <Modal.Title>Edit Role</Modal.Title>
// //       </Modal.Header>
// //       <Modal.Body>
// //         <Form>
// //           <Form.Group className="mb-3" controlId="editRole">
// //             <Form.Label>Role Name</Form.Label>
// //             <Form.Control
// //               type="text"
// //               value={formData.role}
// //               readOnly={formData.role === "Custom"}
// //               disabled={formData.role === "Custom"}
// //             />
// //           </Form.Group>

// //           <div className="mb-3 d-flex gap-2 align-items-center">
// //             {!showPermissions ? (
// //               <Button variant="outline-primary" onClick={() => setShowPermissions(true)}>
// //                 Set Permissions
// //               </Button>
// //             ) : (
// //               <Button variant="outline-secondary" onClick={() => setShowPermissions(false)}>
// //                 Close Permissions
// //               </Button>
// //             )}
// //           </div>

// //           {showPermissions && (
// //             <>
// //               <hr />
// //               {Object.entries(PERMISSIONS).map(([moduleName, actionsObj], index) => {
// //                 const permissions =
// //                   typeof actionsObj === "object"
// //                     ? Object.values(actionsObj).flatMap((sub) =>
// //                         typeof sub === "string" ? [sub] : Object.values(sub)
// //                       )
// //                     : [actionsObj];

// //                 return (
// //                   <div key={index} className="mb-3">
// //                     <h6 className="text-primary text-capitalize">
// //                       {moduleName.replace(/_/g, " ")}
// //                     </h6>
// //                     <Row>
// //                       {permissions.map((perm) => (
// //                         <Col key={perm} xs={12} sm={6} md={4}>
// //                           <Form.Check
// //                             type="checkbox"
// //                             label={perm}
// //                             value={perm}
// //                             checked={formData.permissions.includes(perm)}
// //                             onChange={() => togglePermission(perm)}
// //                           />
// //                         </Col>
// //                       ))}
// //                     </Row>
// //                   </div>
// //                 );
// //               })}
// //             </>
// //           )}
// //         </Form>
// //       </Modal.Body>
// //       <Modal.Footer>
// //         <Button variant="secondary" onClick={onClose} disabled={loading}>
// //           Cancel
// //         </Button>
// //         <Button variant="primary" onClick={handleSave} disabled={loading}>
// //           {loading ? "Saving..." : "Save"}
// //         </Button>
// //       </Modal.Footer>
// //     </Modal>
// //   );
// // };

// // export default EditRoleModal;
// import React, { useState, useEffect } from "react";
// import { Modal, Button, Form, Row, Col } from "react-bootstrap";
// import { PERMISSIONS } from "../../../../../enums/role.enum";
// import { updateRole } from "../../Hook/rolsNpermissionhooks";
// import { SuccessToast, ErrorToast } from "../../../components/toast";


// const EditRoleModal = ({ show, onClose, roleData, onSave, roles }) => {
//   const [formData, setFormData] = useState({
//     role: roleData?.name || "",
//     permissions: roleData?.permissions || [],
//   });

//   const [showPermissions, setShowPermissions] = useState(true);
//   const [loading, setLoading] = useState(false);

//   useEffect(() => {
//     if (roleData) {
//       setFormData({
//         role: roleData.name,
//         permissions: roleData.permissions || [],
//       });
//     }
//   }, [roleData]);

//   const togglePermission = (perm) => {
//     setFormData((prev) => {
//       const hasPerm = prev.permissions.includes(perm);
//       return {
//         ...prev,
//         permissions: hasPerm
//           ? prev.permissions.filter((p) => p !== perm)
//           : [...prev.permissions, perm],
//       };
//     });
//   };

//   const handleSave = async () => {
//     setLoading(true);

//     // Group permissions by module
//     const groupedPermissions = {};
//     formData.permissions.forEach((perm) => {
//       const module = perm.split("_")[1]?.toLowerCase() || "misc";
//       if (!groupedPermissions[module]) groupedPermissions[module] = [];
//       groupedPermissions[module].push(perm);
//     });

//     const formattedPermissions = Object.entries(groupedPermissions).map(
//       ([module, actions]) => ({ module, actions })
//     );

//     const updatedRole = {
//       name: formData.role,
//       role: formData.role === "Custom" ? "Custom" : "Standard",
//       permissions: formattedPermissions,
//     };

//     try {
//       const res = await updateRole(roleData._id, updatedRole);
//       if (res.status === 200 || res.data?.success) {
//         SuccessToast("Role updated successfully");
//         onSave?.(); // optional refresh callback
//         onClose();
//       } else {
//         ErrorToast("Failed to update role");
//       }
//     } catch (err) {
//       console.error(err);
//       ErrorToast("Something went wrong");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <Modal show={show} onHide={onClose} backdrop="static" keyboard={false} size="lg">
//       <Modal.Header closeButton>
//         <Modal.Title>Edit Role</Modal.Title>
//       </Modal.Header>
//       <Modal.Body>
//         <Form>
//           <Form.Group className="mb-3" controlId="editRole">
//             <Form.Label>Role Name</Form.Label>
//             <Form.Select
//               value={formData.role}
//               disabled={formData.role === "Custom"} // Disable dropdown if role is "Custom"
//               onChange={(e) => setFormData((prev) => ({ ...prev, role: e.target.value }))}
//             >
//               <option value="">Select Role</option>
//               {roles?.map((r) => (
//                 <option key={r} value={r}>
//                   {r}
//                 </option>
//               ))}
//             </Form.Select>
//           </Form.Group>

//           <div className="mb-3 d-flex gap-2 align-items-center">
//             {!showPermissions ? (
//               <Button variant="outline-primary" onClick={() => setShowPermissions(true)}>
//                 Set Permissions
//               </Button>
//             ) : (
//               <Button variant="outline-secondary" onClick={() => setShowPermissions(false)}>
//                 Close Permissions
//               </Button>
//             )}
//           </div>

//           {showPermissions && (
//             <>
//               <hr />
//               {Object.entries(PERMISSIONS).map(([moduleName, actionsObj], index) => {
//                 const permissions =
//                   typeof actionsObj === "object"
//                     ? Object.values(actionsObj).flatMap((sub) =>
//                         typeof sub === "string" ? [sub] : Object.values(sub)
//                       )
//                     : [actionsObj];

//                 return (
//                   <div key={index} className="mb-3">
//                     <h6 className="text-primary text-capitalize">
//                       {moduleName.replace(/_/g, " ")}
//                     </h6>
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

// export default EditRoleModal;
import React, { useState, useEffect } from "react";
import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { PERMISSIONS } from "../../../../../enums/role.enum";
import { updateRole } from "../../Hook/rolsNpermissionhooks";
import { SuccessToast, ErrorToast } from "../../../components/toast";

const EditRoleModal = ({ show, onClose, roleData, onSave, roles }) => {
  const [formData, setFormData] = useState({
    role: roleData?.name || "",
    permissions: roleData?.permissions || [],
  });

  const [showPermissions, setShowPermissions] = useState(true);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (roleData) {
      setFormData({
        role: roleData.name,
        permissions: extractFlatPermissions(roleData.permissions || []),
      });
    }
  }, [roleData]);

  // 🔹 Helper to flatten module-wise permissions
  const extractFlatPermissions = (permissionsArray) => {
    return permissionsArray.flatMap((p) => p.actions.filter(Boolean));
  };

  const togglePermission = (perm) => {
    setFormData((prev) => {
      const hasPerm = prev.permissions.includes(perm);
      return {
        ...prev,
        permissions: hasPerm
          ? prev.permissions.filter((p) => p !== perm)
          : [...prev.permissions, perm],
      };
    });
  };

  const handleRoleChange = (e) => {
    const selectedRole = roles.find((r) => r.name === e.target.value);
    setFormData({
      role: selectedRole.name,
      permissions: extractFlatPermissions(selectedRole.permissions || []),
    });
  };

 const handleSave = async () => {
  setLoading(true);

  // Build permissions: { module: string, actions: [] }
  const moduleActionMap = {};

  // Step 1: Loop through PERMISSIONS to map each permission to its module
  Object.entries(PERMISSIONS).forEach(([moduleKey, actions]) => {
    const allActions =
      typeof actions === "object"
        ? Object.values(actions).flatMap((sub) =>
            typeof sub === "string" ? [sub] : Object.values(sub)
          )
        : [actions];

    allActions.forEach((action) => {
      if (formData.permissions.includes(action)) {
        if (!moduleActionMap[moduleKey]) {
          moduleActionMap[moduleKey] = [];
        }
        moduleActionMap[moduleKey].push(action);
      }
    });
  });

  // Step 2: Format permissions array
  const formattedPermissions = Object.entries(moduleActionMap).map(
    ([module, actions]) => ({
      module: module.toLowerCase(),
      actions: actions.filter(Boolean),
    })
  );

  const updatedRole = {
    name: formData.role,
    role: formData.role === "Custom" ? "Custom" : "Standard",
    permissions: formattedPermissions,
  };

  try {
    const res = await updateRole( updatedRole,roleData._id);
    if (res.status === 200 || res.data?.success) {
      SuccessToast("Role updated successfully");
      onSave?.();
      onClose();
    } else {
      ErrorToast("Failed to update role");
    }
  } catch (err) {
    console.error(err);
    ErrorToast("Something went wrong");
  } finally {
    setLoading(false);
  }
};

  return (
    <Modal show={show} onHide={onClose} backdrop="static" keyboard={false} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Edit Role</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        <Form>
          <Form.Group className="mb-3" controlId="editRole">
            <Form.Label>Role Name</Form.Label>
            <Form.Select
              value={formData.role}
              disabled={formData.role === "Custom"}
              onChange={handleRoleChange}
            >
              <option value="">Select Role</option>
              {roles?.map((r) => (
                <option key={r._id} value={r.name}>
                  {r.name}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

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

          {showPermissions && (
            <>
              <hr />
              {Object.entries(PERMISSIONS).map(([moduleName, actionsObj], index) => {
                const permissions =
                  typeof actionsObj === "object"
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
  );
};

export default EditRoleModal;
