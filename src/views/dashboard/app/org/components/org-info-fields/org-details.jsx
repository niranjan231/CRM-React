import React, { useState, useEffect } from "react";
import { Col, Row, Form } from "react-bootstrap";
import useOrgStore from "../../../store/orgStore/orgStore"; // zustand store

const OrgDetails = () => {
  const form = useOrgStore((state) => state.form);
  const setFormField = useOrgStore((state) => state.setFormField);
  const setContactEmail = useOrgStore((state) => state.setContactEmail);

  // For cleaning up object URLs for logo preview
  const [logoPreview, setLogoPreview] = useState("");

  useEffect(() => {
    //   const email = localStorage.getItem("AdminEmail");
    //   if (email) {
    //     setContactEmail(email);
    //     console.log("Admin email fetched:", email);
    //   }
    // }, [setContactEmail]
  });

  // Update logo preview whenever logo file changes
  // useEffect(() => {
  //   if (form.orgLogo) {
  //     const objectUrl = URL.createObjectURL(form.orgLogo);
  //     setLogoPreview(objectUrl);

  //     // Cleanup the object URL on component unmount or when orgLogo changes
  //     return () => URL.revokeObjectURL(objectUrl);
  //   } else {
  //     setLogoPreview("");
  //   }
  // }, [form.orgLogo]);
//   useEffect(() => {
//   if (form.orgLogo) {
//     // Create an object URL for the selected logo file
//     const objectUrl = URL.createObjectURL(form.orgLogo);
//     setLogoPreview(objectUrl);

//     // Cleanup the object URL on unmount or when orgLogo changes
//     return () => URL.revokeObjectURL(objectUrl);
//   } else {
//     // Reset the preview if no logo is selected
//     setLogoPreview(null);
//   }
// }, [form.orgLogo]);


  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    const fieldValue = type === "file" ? files[0] : value;

    console.log("Input Changed: ", { name, value: fieldValue });

    setFormField(name, fieldValue);

    console.log("Updated Form State:", useOrgStore.getState().form);
  };

  return (
    <div>
      {/* <Row>
         <Col className="mt-3" sm={6}>
          <Form.Group controlId="orgLogo">
            <Form.Label>Organization Logo</Form.Label>
            <Form.Control
              type="file"
              onChange={handleChange}
              className="border border-primary"
              placeholder="Organization Logo"
              name="orgLogo"
              accept="image/*"
            />
          </Form.Group>
        </Col>

        <Col sm={6} className="mt-3 d-flex align-items-center">
          {logoPreview ? (
            <img
              src={logoPreview}
              alt="Logo Preview"
              width="80"
              height="80"
              className="rounded-circle"
            />
          ) : (
            <div style={{ width: 80, height: 80 }} />
          )}
        </Col>
        <Col className="mt-3" sm={12} md={6}>
          <Form.Group controlId="orgName">
            <Form.Label> Name *</Form.Label>
            <Form.Control
              type="text"
              value={form.name || ""}
              placeholder="Organization name"
              name="name"
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Required
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col className="mt-3" sm={12} md={6}>
          <Form.Group controlId="contactName">
            <Form.Label>Contact Name *</Form.Label>
            <Form.Control
              type="text"
              value={form.contactName || ""}
              placeholder="Contact Person Name"
              name="contactName"
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Required
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

       
      </Row> */}

      <Row>
        <Col className="mt-3" sm={12} md={6}>
          <Form.Group controlId="contactEmail">
            <Form.Label>Email *</Form.Label>
            <Form.Control
              type="email"
              name="contactEmail"
              value={form.contactEmail || ""} // Dynamically bind the value
              placeholder="Enter email"
              onChange={handleChange}
              required
            />
            <Form.Control.Feedback type="invalid">
              Required
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

        <Col className="mt-3" sm={12} md={6}>
          <Form.Group controlId="contactPhone">
            <Form.Label>Phone no.</Form.Label>
            <Form.Control
              type="tel"
              name="contactPhone"
              value={form.contactPhone || ""}
              onChange={handleChange}
              placeholder="Enter phone no."
              className="border border-primary"
            />
          </Form.Group>
        </Col>

        <Col className="mt-3" sm={12} md={6}>
          <Form.Group controlId="address">
            <Form.Label>Address line 1</Form.Label>
            <Form.Control
              type="text"
              name="address"
              value={form.address || ""}
              placeholder="Address "
              className="border border-primary"
              onChange={handleChange}
            />
            <Form.Control.Feedback type="invalid">
              Required
            </Form.Control.Feedback>
          </Form.Group>
        </Col>

         <Col className="mt-3" sm={12} md={6}>
          <Form.Group controlId="address2">
            <Form.Label>Address line 2</Form.Label>
            <Form.Control
              type="text"
              name="address2"
              value={form.address2 || ""}
              placeholder="Address line 2"
              className="border border-primary"
              onChange={handleChange}
            />
            <Form.Control.Feedback type="invalid">Required</Form.Control.Feedback>
          </Form.Group>
        </Col> 
      </Row>
    </div>
  );
};

export default OrgDetails;
