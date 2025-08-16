// import React from 'react'
// import {Row,Col,Form,Button} from 'react-bootstrap'
// import Card from '../../../../../components/Card'

// import { addNewWorkspace } from '../../Hook/workspaceHooks';
// const handleSubmit =()=>{
  
// }
// const CreateWorkspaceForm = () => {
//     return (
//         <>
//             <div>
//                 <Row>
//                     <Col sm="12" lg="6">
//                         <Card>
//                             <Card.Header className="d-flex justify-content-between">
//                                 <div className="header-title">
//                                     <h4 className="card-title">Create Workspace</h4>
//                                 </div>
//                             </Card.Header>
//                             <Card.Body>
//                                 <p>You're creating a workspace under {orgName}.
// Workspaces help organize projects, boards, and teams within your organization.

// Please fill in the details below to set up your new workspace.</p>
//                                 <Form noValidate onSubmit={handleSubmit}>
//                                     <Form.Group className="form-group">
//                                         <Form.Label htmlFor="name">Workspace Name</Form.Label>
//                                         <Form.Control type="name"  id="wsname"/>
//                                     </Form.Group>
//                                     <Form.Group className="form-group">
//                                         <Form.Label htmlFor="desc">Description</Form.Label>
//                                         <Form.Control type="text"  id="desc"/>
//                                     </Form.Group>
//                                     {/* <div className="checkbox mb-3">
//                                         <Form.Check className="form-check ">
//                                             <Form.Check.Input  type="checkbox" defaultValue="" id="flexCheckDefault3"/>
//                                             <Form.Check.Label  htmlFor="flexCheckDefault3">
//                                                 Remember me
//                                             </Form.Check.Label>
//                                         </Form.Check>
//                                     </div> */}
//                                     <Button type="button" variant="btn btn-primary">Submit</Button>{' '}
//                                     <Button type="button" variant="btn btn-danger">cancel</Button>
//                                 </Form>
//                             </Card.Body>
//                         </Card>
                     
//                     </Col>
                   
//                 </Row>
//             </div>
//         </>
//     )
// }

// export default CreateWorkspaceForm;
// import React, { useState } from "react";
// import { Row, Col, Card, Form, Button, Container } from "react-bootstrap";
// import { addNewWorkspace } from "../../Hook/workspaceHooks";
// import { SuccessToast, ErrorToast } from "../../../components/toast";

// // Get organization name from localStorage
// const orgName = localStorage.getItem("orgName");

// const CreateWorkspaceForm = () => {
//   // Form data state
//   const [formData, setFormData] = useState({
//     name: "",
//     description: "",
//   });

//   // Error state for form validation
//   const [errors, setErrors] = useState({
//     name: "",
//   });

//   // Handle input changes
//   const handleChange = (e) => {
//     const { id, value } = e.target;
//     setFormData((prev) => ({
//       ...prev,
//       [id]: value,
//     }));

//     // Clear error message as user types
//     if (id === "name" && value.trim() !== "") {
//       setErrors((prev) => ({ ...prev, name: "" }));
//     }
//   };

//   // Handle form submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     // Basic validation for required field
//     if (formData.name.trim() === "") {
//       setErrors({ name: "Workspace name is required." });
//       return;
//     }

//     const payload = {
//       name: formData.name.trim(),
//       description: formData.description.trim(),
//     };

//     try {
//       // Call custom hook to add new workspace
//       await addNewWorkspace(payload);
//       SuccessToast("Workspace created successfully!");

//       // Reset form after success
//       setFormData({ name: "", description: "" });
//     } catch (error) {
//       console.error("Error creating workspace:", error);
//       ErrorToast("Failed to create workspace.");
//     }
//   };

//   return (
//     <Container fluid className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh" }}>
//       <Row className="w-100 justify-content-center">
//         <Col sm="12" md="8" lg="6">
//           <Card>
//             <Card.Header className="d-flex justify-content-between">
//               <div className="header-title">
//                 <h4 className="card-title">Create Workspace</h4>
//               </div>
//             </Card.Header>
//             <Card.Body>
//               <p>
//                 You're creating a workspace under <strong>{orgName}</strong>.<br />
//                 Workspaces help organize projects, boards, and teams within your organization.
//                 <br />
//                 Please fill in the details below to set up your new workspace.
//               </p>

//               <Form noValidate onSubmit={handleSubmit}>
//                 {/* Workspace Name */}
//                 <Form.Group className="form-group mb-3">
//                   <Form.Label htmlFor="name">Workspace Name<span className="text-danger ">*</span></Form.Label>
//                   <Form.Control
//                     type="text"
//                     id="name"
//                     value={formData.name}
//                     onChange={handleChange}
//                     isInvalid={!!errors.name}
//                     placeholder="Enter workspace name"
//                     required
//                   />
//                   <Form.Control.Feedback type="invalid">
//                     {errors.name}
//                   </Form.Control.Feedback>
//                 </Form.Group>

//                 {/* Description */}
//                 <Form.Group className="form-group mb-4">
//                   <Form.Label htmlFor="description">Description</Form.Label>
//                   <Form.Control
//                     type="text"
//                     id="description"
//                     value={formData.description}
//                     onChange={handleChange}
//                     placeholder="Optional"
//                   />
//                 </Form.Group>

//                 {/* Submit and Cancel buttons */}
//                 <Button type="submit" variant="primary" className="me-2">
//                   Submit
//                 </Button>
//                 <Button
//                   type="button"
//                   variant="danger"
//                   onClick={() => setFormData({ name: "", description: "" })}
//                 >
//                   Cancel
//                 </Button>
//               </Form>
//             </Card.Body>
//           </Card>
//         </Col>
//       </Row>
//     </Container>
//   );
// };

// export default CreateWorkspaceForm;
import React, { useState } from "react";
import { Row, Col, Card, Form, Button, Container } from "react-bootstrap";
import { addNewWorkspace } from "../Hook/workspaceHooks";
import { SuccessToast,ErrorToast } from "../../components/toast";
import { useHistory } from "react-router-dom";


// Get organization name from localStorage
const orgName = localStorage.getItem("orgName");


const CreateWorkspaceForm = () => {
  const history= useHistory();
  // Form data state
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  // Error state for form validation
  const [errors, setErrors] = useState({
    name: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }));

    // Clear error message as user types
    if (id === "name" && value.trim() !== "") {
      setErrors((prev) => ({ ...prev, name: "" }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic validation for required field
    if (formData.name.trim() === "") {
      setErrors({ name: "Workspace name is required." });
      return;
    }

    const payload = {
      name: formData.name.trim(),
      description: formData.description.trim(),
    };

    try {
      // Call custom hook to add new workspace
      const res= await addNewWorkspace(payload);
      if(res.status== 201){
          SuccessToast("Workspace created successfully!");

      const wsId= res?.data?.workspace?._id;
      console.log(wsId)
       history.push(  `/${orgName}/dashboard/workspace/about-workspace/${wsId}`);
      }
    

      // Reset form after success
      setFormData({ name: "", description: "" });
    } catch (error) {
      // console.error("Error creating workspace:", error);
      ErrorToast(error.message);
    }
  };
   const handleClick = () => {
    setFormData({ name: "", description: "" });
    history.push(`/${orgName}/dashboard/settings/workspace/workspace-list`);
  };


  return (
    <Container fluid className="d-flex justify-content-center align-items-center" style={{ minHeight: "100vh", backgroundColor: "#f1f5f9" }}>
      <Row className="w-100 justify-content-center">
        <Col sm="12" md="8" lg="6" xl="5">
          <Card 
            className="shadow-sm border-0" 
            style={{ 
              borderRadius: "16px",
              backgroundColor: "#ffffff"
            }}
          >
            <Card.Header 
              className="d-flex justify-content-between align-items-center border-0 bg-white"
              style={{ 
                borderRadius: "16px 16px 0 0",
                padding: "20px 24px 16px 24px"
              }}
            >
              <div className="header-title">
                <h4 className="card-title mb-0" style={{ color: "#1e293b", fontWeight: "600", fontSize: "20px" }}>
                  Create Workspace
                </h4>
              </div>
              <Button 
                variant="outline-secondary" 
                size="sm"
                className="border-0 p-1"
                onClick={() => setFormData({ name: "", description: "" })}
                style={{ 
                  width: "32px", 
                  height: "32px",
                  borderRadius: "8px",
                  fontSize: "18px",
                  color: "#6b7280",
                  backgroundColor: "transparent"
                }}
              >
                ×
              </Button>
            </Card.Header>
            <Card.Body style={{ padding: "0 24px 24px 24px" }}>
              <div className="mb-4">
                <p style={{ color: "#64748b", fontSize: "14px", margin: "0", lineHeight: "1.5" }}>
                  You're creating a workspace under <strong style={{ color: "#1e293b" }}>{orgName}</strong>.<br />
                  Workspaces help organize projects, boards, and teams within your organization.
                  <br />
                  Please fill in the details below to set up your new workspace.
                </p>
              </div>

              <Form noValidate onSubmit={handleSubmit}>
                {/* Workspace Name */}
                <Form.Group className="form-group mb-3">
                  <Form.Label htmlFor="name" style={{ color: "#374151", fontWeight: "500", marginBottom: "8px", fontSize: "14px" }}>
                    Workspace Name<span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    isInvalid={!!errors.name}
                    placeholder="Enter workspace name"
                    required
                    style={{ 
                      borderRadius: "8px",
                      border: errors.name ? "1px solid #dc3545" : "1px solid #d1d5db",
                      backgroundColor: "#f9fafb",
                      padding: "12px 16px",
                      fontSize: "14px",
                      color: "#1f2937"
                    }}
                  />
                  <Form.Control.Feedback type="invalid" style={{ fontSize: "12px", marginTop: "4px" }}>
                    {errors.name}
                  </Form.Control.Feedback>
                </Form.Group>

                {/* Description */}
                <Form.Group className="form-group mb-4">
                  <Form.Label htmlFor="description" style={{ color: "#374151", fontWeight: "500", marginBottom: "8px", fontSize: "14px" }}>
                    Description
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    id="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Optional description for your workspace"
                    style={{ 
                      borderRadius: "8px",
                      border: "1px solid #d1d5db",
                      backgroundColor: "#f9fafb",
                      padding: "12px 16px",
                      fontSize: "14px",
                      color: "#1f2937",
                      resize: "vertical",
                      minHeight: "80px"
                    }}
                  />
                </Form.Group>

                {/* Submit and Cancel buttons */}
                <div className="d-flex justify-content-end gap-2">
                  <Button
                    type="button"
                    variant="outline-secondary"
                    onClick={handleClick}
                    style={{
                      borderRadius: "8px",
                      padding: "10px 20px",
                      fontSize: "14px",
                      fontWeight: "500",
                      border: "1px solid #d1d5db",
                      color: "#6b7280",
                      backgroundColor: "#ffffff"
                    }}
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    style={{
                      borderRadius: "8px",
                      padding: "10px 20px",
                      fontSize: "14px",
                      fontWeight: "500",
                      backgroundColor: "#1e40af",
                      borderColor: "#1e40af",
                      color: "#ffffff"
                    }}
                  >
                    Create
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default CreateWorkspaceForm;