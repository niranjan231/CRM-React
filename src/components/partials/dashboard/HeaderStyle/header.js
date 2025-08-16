import React, { useState, useRef, useEffect } from "react";
import {
  Navbar,
  Container,
  Nav,
  Button,
  Form,
  InputGroup,
} from "react-bootstrap";
import ToggleOverlayPanel from "./PlainSIdebarLayout";

import useUserStore from "../../../../views/dashboard/app/store/userStore";

import { useHistory } from "react-router-dom";
import { logoutUser } from "../../../../views/dashboard/app/Hook/authHooks";
const Header = () => {
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);
  const wrapperRef = useRef(null);
  const { user } = useUserStore();

  const history = useHistory();

  const toggleOverlay = () => {
    setIsOverlayOpen(!isOverlayOpen);
  };
  const toggleSidebar = () => {
    const sidebar = document.querySelector(".sidebar");
    if (!sidebar) return;

    if (sidebar.classList.contains("sidebar-open")) {
      // Currently open → close it
      sidebar.classList.remove("sidebar-open");
      sidebar.classList.add("sidebar-mini"); // mini means 4rem
    } else {
      // Currently closed → open it
      sidebar.classList.add("sidebar-open");
      sidebar.classList.remove("sidebar-mini");
    }
  };
  const logout = async () => {
    try {
      // ✅ Call imported logout function
      await logoutUser();

      // Option 2: without React Router
      // window.location.href = "/login";
    } catch (error) {
      console.error("Logout failed:", error.message);
    }
  };
  const toggleDropdown = () => {
    setShowDropdown((prev) => !prev);
  };

  const handle2FAToggle = () => {
    setIs2FAEnabled((prev) => {
      const updated = !prev;
      if (updated) {
        history.push("/dashboard/two-factor-auth");
      }
      return updated;
    });
  };

  // Auto-close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  //added toggle overlay function to  remove sidebar-mini when firsti con is clicked in order to open and close sidebar properly
  return (
    <>
      {/* Header */}
      <Navbar
        bg="white"
        variant="light"
        className="border-bottom shadow-sm position-relative"
        style={{ zIndex: 1050 }}
      >
        <Container fluid>
          <div className="d-flex align-items-center justify-content-between w-100">
            {/* Left Section */}
            <div className="d-flex align-items-center">
              {/* Toggle Panel Button */}
              {/* <Button
                variant="light"
                 onClick={toggleSidebar}
                className="p-2 me-3 border-0"
                title="Toggle sidebar"
                style={{ backgroundColor: 'transparent' }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-secondary">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                </svg>
              </Button>
               */}
              {/* Logo and Title */}
              <div className="d-flex align-items-center me-3 border-white">
                <Button
                  className="d-flex align-items-center justify-content-center text-white fw-bold me-2"
                  onClick={toggleSidebar}
                  style={{
                    width: "40px",
                    height: "40px",
                    backgroundColor: "white",
                    // borderRadius: "4px",
                    fontSize: "14px",
                    padding: 0, // remove extra padding for better image fit
                  }}
                >
                  <img
                    src="/favicon.ico"
                    alt="Logo"
                    style={{
                      width: "40px",
                      height: "40px",
                      objectFit: "contain",
                    }}
                  />
                </Button>

                <ToggleOverlayPanel />

                {/* </div> */}
                {/* <span className="fs-5 fw-semibold text-dark">Cubicle</span> */}
              </div>{" "}
              {/*changed logoo of toggle squares to c*/}
              {/* Upgrade Button - Moved to left */}
              <Button
                variant="primary"
                size="sm"
                className="fw-medium"
                style={{ backgroundColor: "#0052CC", borderColor: "#0052CC" }}
              >
                Upgrade
              </Button>
            </div>

            {/* Center Section - Search */}
            <div className="flex-grow-1 mx-4" style={{ maxWidth: "400px" }}>
              <InputGroup>
                <InputGroup.Text className="bg-white border-end-0">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-muted"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                </InputGroup.Text>
                <Form.Control
                  type="text"
                  placeholder="Search"
                  className="border-start-0"
                  style={{ boxShadow: "none" }}
                />
              </InputGroup>
            </div>

            {/* Right Section */}
            <div className="d-flex align-items-center">
              {/* Create Button */}
              <Button
                variant="light"
                className="p-2 border-0"
                title="Create"
                style={{ backgroundColor: "transparent" }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-secondary"
                >
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
              </Button>

              {/* Notifications */}
              <Button
                variant="light"
                className="p-2 me-2 border-0 position-relative"
                title="Notifications"
                style={{ backgroundColor: "transparent" }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-secondary"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <span
                  className="position-absolute bg-danger rounded-circle"
                  style={{
                    top: "4px",
                    right: "4px",
                    width: "12px",
                    height: "12px",
                  }}
                ></span>
              </Button>

              {/* Help */}
              <Button
                variant="light"
                className="p-2 me-2 border-0"
                title="Help"
                style={{ backgroundColor: "transparent" }}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="text-secondary"
                >
                  <circle cx="12" cy="12" r="10" />
                  <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                  <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
              </Button>

              {/* Settings */}
              <div
                ref={wrapperRef}
                className="position-relative d-inline-block"
              >
                <Button
                  variant="light"
                  className="p-2 me-2 border-0"
                  title="Settings"
                  onClick={toggleDropdown}
                  style={{ backgroundColor: "transparent" }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-secondary"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path
                      d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 
          2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 
          1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 
          2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 
          1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 
          2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 
          .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 
          1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 
          4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 
          2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 
          1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1 
          1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 
          1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 
          2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 
          1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 
          1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 
          2h-.09a1.65 1.65 0 0 0-1.51 1z"
                    />
                  </svg>
                </Button>

                {showDropdown && (
                  <div
                    className="dropdown-menu show p-3 mt-1"
                    style={{
                      right: "10px",
                      top: "100%",
                      position: "absolute",
                      zIndex: 1000,
                      minWidth: "200px",
                      border: "1px solid #ddd",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
                    }}
                  >
                    <Form.Check
                      type="switch"
                      id="2fa-toggle"
                      label="Enable 2FA"
                      checked={is2FAEnabled}
                      onChange={handle2FAToggle}
                    />
                  </div>
                )}
              </div>
              {/* Profile */}

              <Button
                variant="light"
                className="p-1 border-0"
                style={{ backgroundColor: "transparent" }}
              >
                <div
                  className="d-flex align-items-center justify-content-center rounded-circle overflow-hidden"
                  onClick={logout}
                  style={{
                    width: "32px",
                    height: "32px",
                    background:
                      "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
                  }}
                >
                  <img
                    src={user?.avatar}
                    alt="avatar"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              </Button>
            </div>
          </div>
        </Container>
      </Navbar>

      {/* Overlay Panel */}
      {isOverlayOpen && (
        <>
          {/* Backdrop */}
          <div
            className="position-fixed w-100 h-100 bg-dark bg-opacity-50"
            style={{
              top: 0,
              left: 0,
              zIndex: 1040,
            }}
            onClick={toggleOverlay}
          />

          {/* Overlay Content */}
          <div
            className="position-fixed bg-white shadow-lg"
            style={{
              left: 0,
              top: "56px",
              width: "320px",
              height: "calc(100vh - 56px)",
              zIndex: 1050,
              transition: "transform 0.3s ease-in-out",
            }}
          >
            <div className="p-4">
              <div className="d-flex align-items-center justify-content-between mb-4">
                <h5 className="fw-semibold text-dark mb-0">Your work</h5>
                <Button
                  variant="light"
                  size="sm"
                  onClick={toggleOverlay}
                  className="p-1 border-0"
                  style={{ backgroundColor: "transparent" }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="18" y1="6" x2="6" y2="18"></line>
                    <line x1="6" y1="6" x2="18" y2="18"></line>
                  </svg>
                </Button>
              </div>

              <div>
                <div className="border-bottom pb-3 mb-3">
                  <h6 className="fw-medium text-dark mb-2">Recent</h6>
                  <div>
                    <div
                      className="d-flex align-items-center p-2 rounded mb-2"
                      style={{ cursor: "pointer" }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center me-3 rounded"
                        style={{
                          width: "32px",
                          height: "32px",
                          backgroundColor: "#e3f2fd",
                          color: "#1976d2",
                          fontSize: "12px",
                          fontWeight: "500",
                        }}
                      >
                        PR
                      </div>
                      <div>
                        <div className="fw-medium small">
                          Project Management
                        </div>
                        <div
                          className="text-muted"
                          style={{ fontSize: "12px" }}
                        >
                          Software project
                        </div>
                      </div>
                    </div>
                    <div
                      className="d-flex align-items-center p-2 rounded mb-2"
                      style={{ cursor: "pointer" }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center me-3 rounded"
                        style={{
                          width: "32px",
                          height: "32px",
                          backgroundColor: "#e8f5e8",
                          color: "#2e7d32",
                          fontSize: "12px",
                          fontWeight: "500",
                        }}
                      >
                        TS
                      </div>
                      <div>
                        <div className="fw-medium small">Team Sprint</div>
                        <div
                          className="text-muted"
                          style={{ fontSize: "12px" }}
                        >
                          Software project
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <h6 className="fw-medium text-dark mb-2">Starred</h6>
                  <div className="text-muted small">
                    Star projects to track progress and return to work quickly
                  </div>
                </div>

                <div className="border-top pt-3">
                  <Button
                    variant="light"
                    className="w-100 text-start p-2 mb-2 border-0 small"
                    style={{ backgroundColor: "transparent" }}
                  >
                    View all projects
                  </Button>
                  <Button
                    variant="light"
                    className="w-100 text-start p-2 border-0 small"
                    style={{ backgroundColor: "transparent" }}
                  >
                    Create project
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default Header;
