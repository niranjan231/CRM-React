import React, { useState, useEffect } from "react";
import OTPInput from "react-otp-input";
import { Button, Form, Alert } from "react-bootstrap";
import { generateQr, verifyQr } from "../../../views/dashboard/app/Hook/authHooks";
import { SuccessToast, ErrorToast } from "../../../views/dashboard/components/toast";
import { useNavigate } from "react-router-dom"; // Add this if using React Router
import { useHistory } from "react-router-dom";

const TwoFactorAuthPage = () => {
  const [otp, setOtp] = useState("");
  const [isVerified, setIsVerified] = useState(null);
  const [qrImage, setQrImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [verifying, setVerifying] = useState(false);
  const orgName= localStorage.getItem("orgName");
  const history = useHistory(); // for back navigation

  const handleSubmit = async (e) => {
    e.preventDefault();
    setVerifying(true);

    try {
      const response = await verifyQr({ otp });
      console.log("2FA Verified:", response.data);
      SuccessToast("2FA setup complete!");
      setIsVerified(true);
    } catch (error) {
      ErrorToast(error.response?.data?.message || "Verification failed");
      setIsVerified(false);
    } finally {
      setVerifying(false);
    }
  };

  useEffect(() => {
    const fetchQr = async () => {
      try {
        const res = await generateQr();
        if (res?.data?.qrImageUrl) {
          setQrImage(res.data.qrImageUrl);
        }
      } catch (err) {
        setError(err.message || "QR generation failed");
      } finally {
        setLoading(false);
      }
    };

    fetchQr();
  }, []);

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      {/* Back Button */}
      <Button variant="secondary" className="mb-3" onClick={() => history.push(`/${orgName}/dashboard`)}>
        ← Back
      </Button>

      <h3 className="mb-4 text-center">Mobile Authenticator Setup</h3>

      <Alert variant="warning" className="text-center">
        ⚠️ You need to set up Mobile Authenticator to activate your account.
      </Alert>

      <ol>
        <li>
          Install one of the following applications on your mobile:<br />
          <strong>Microsoft Authenticator</strong>
        </li>
        <li>
          Open the application and scan the barcode:
          <div className="text-center mt-2">
            <img
              src={qrImage}
              alt="Authenticator QR"
              className="border p-2 rounded"
              width={200}
              height={200}
            />
            <div>
              <a href="#" className="d-block mt-2">Unable to scan?</a>
            </div>
          </div>
        </li>
        <li>
          Enter the one-time code provided by the application and click Submit
          to finish the setup.
        </li>
        <li className="text-danger fw-bold">
          DO NOT DELETE THIS TILL SESSION IS OVER
        </li>
      </ol>

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>One-time code <span className="text-danger">*</span></Form.Label>
          <OTPInput
            value={otp}
            onChange={setOtp}
            numInputs={6}
            renderInput={(props) => (
              <input
                {...props}
                className="form-control m-1"
                style={{
                  width: "40px",
                  display: "inline-block",
                  textAlign: "center",
                }}
              />
            )}
            shouldAutoFocus
            isInputNum
          />
        </Form.Group>

        <Button variant="success" type="submit" className="w-100" disabled={verifying}>
          {verifying ? "Verifying..." : "Submit"}
        </Button>
      </Form>

      {isVerified === true && (
        <Alert variant="success" className="mt-3 text-center">
          ✅ OTP Verified Successfully!
        </Alert>
      )}
      {isVerified === false && (
        <Alert variant="danger" className="mt-3 text-center">
          ❌ Invalid OTP. Try Again.
        </Alert>
      )}
    </div>
  );
};

export default TwoFactorAuthPage;
