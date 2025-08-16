import React, { useState } from "react";
import { Modal, Form, Button, Col } from "react-bootstrap";
import { MdClear } from "react-icons/md";
import { AiOutlineSend } from "react-icons/ai";
import { ErrorToast, SuccessToast } from "../../../../components/toast";
import { inviteUser } from "../../../Hook/userHooks";

const SendInvitation = ({ show, onHide }) => {
  const [form, setForm] = useState({ email: "", role: "" });
  const [btnDisabled, setBtnDisabled] = useState(false);

  const handleChangeInvitation = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value, // Dynamically set either `email` or `role`
    }));
  };

  const capitalizeFirstLetter = (string) =>
    string.charAt(0).toUpperCase() + string.slice(1);

  const sendInvitation = (e) => {
    e.preventDefault();
    setBtnDisabled(true);

    const payload = {
      email: form.email,
      role: capitalizeFirstLetter(form.role), // Capitalize the role
    };

    inviteUser(payload)
      .then((response) => {
        if (response.status === 200) {
          SuccessToast("Invitation sent");
          setBtnDisabled(false);
          onHide(); // Close the modal
        } else {
          setBtnDisabled(false);
          ErrorToast("Unable to send invitation");//error for not sending invitation
        }
      })
      .catch((err) => {
        console.log("err in catch sendi nvite",err);
        setBtnDisabled(false);
        ErrorToast(err.response.data.message); //might change format in future
      });
  };

  return (
    <Modal size="md" centered show={show} onHide={onHide}>
      <Modal.Header className="bg-primary">
        <Col sm={11} className="text-white">
          <h4 className="text-white">Send Invitation</h4>
        </Col>
        <Col sm={1} className="text-end text-white">
          <MdClear
            className="fs-4"
            onClick={onHide}
            style={{ cursor: "pointer" }}
          />
        </Col>
      </Modal.Header>
      <Modal.Body>
        <Form onSubmit={sendInvitation}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <Form.Control
              type="email"
              className="border border-primary me-2 w-75"
              name="email"
              onChange={handleChangeInvitation}
              value={form.email}
              placeholder="Enter email"
              required
            />
            <Button
              className="bg-primary text-white p-2 w-25 cursor-pointer"
              type="submit"
              disabled={btnDisabled}
              style={{ borderRadius: "5px" }}
            >
              Send
              <AiOutlineSend className="ms-2" />
            </Button>
          </div>
          <div className="d-flex justify-content-between align-items-center">
            <Form.Select
              name="role"
              className="border border-primary me-2 w-75"
              onChange={handleChangeInvitation}
              value={form.role}
              required
            >
              <option value="">Select Role</option>
              <option value="user">User</option>
              <option value="manager">Manager</option>
            </Form.Select>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default SendInvitation;
