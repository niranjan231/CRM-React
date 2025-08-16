import React from "react";
import { useFormContext } from "react-hook-form";
import { Row, Col, Form } from "react-bootstrap";

const AddressDetailsAddFirm = () => {
  const { register, formState: { errors } } = useFormContext();

  return (
    <Row>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>State</Form.Label>
          <Form.Control
            type="text"
            {...register("add.state", { required: "State is required" })}
          />
          {errors.add?.state && (
            <p className="text-danger">{errors.add.state.message}</p>
          )}
        </Form.Group>
      </Col>
      <Col md={6}>
        <Form.Group className="mb-3">
          <Form.Label>Country</Form.Label>
          <Form.Control
            type="text"
            {...register("add.country", { required: "Country is required" })}
          />
          {errors.add?.country && (
            <p className="text-danger">{errors.add.country.message}</p>
          )}
        </Form.Group>
      </Col>
    </Row>
  );
};

export default AddressDetailsAddFirm;
