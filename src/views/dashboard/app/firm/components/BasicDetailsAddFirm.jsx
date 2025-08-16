import React, { useEffect } from "react";
import { useFormContext } from "react-hook-form";
import { Row, Col, Form } from "react-bootstrap";

const BasicDetailsAddFirm = () => {
  const { register, setValue, formState: { errors } } = useFormContext();

  useEffect(() => {
    const storedOrgId = localStorage.getItem("orgId");
    if (storedOrgId) {
      setValue("orgId", storedOrgId); // Set the prefilled value for orgId
    } else {
      console.error("No orgId found in local storage.");
    }
  }, [setValue]);

  return (
    <Row>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Firm Name</Form.Label>
          <Form.Control
            type="text"
            {...register("FirmName", { required: "Firm name is required" })}
          />
          {errors.FirmName && <p className="text-danger">{errors.FirmName.message}</p>}
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            {...register("email", { required: "Email is required" })}
          />
          {errors.email && <p className="text-danger">{errors.email.message}</p>}
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Phone</Form.Label>
          <Form.Control
            type="text"
            {...register("phone", { required: "Phone is required" })}
          />
          {errors.phone && <p className="text-danger">{errors.phone.message}</p>}
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Invoice Prefix</Form.Label>
          <Form.Control
            type="text"
            {...register("invoicePrefix", { required: "Invoice prefix is required" })}
          />
          {errors.invoicePrefix && (
            <p className="text-danger">{errors.invoicePrefix.message}</p>
          )}
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Organization ID</Form.Label>
          <Form.Control
            type="text"
            readOnly
            {...register("orgId", { required: "Organization ID is required" })}
          />
          {errors.orgId && <p className="text-danger">{errors.orgId.message}</p>}
        </Form.Group>
      </Col>
    </Row>
  );
};

export default BasicDetailsAddFirm;
