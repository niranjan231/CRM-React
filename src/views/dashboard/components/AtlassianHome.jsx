import React, { useState, useEffect } from "react";
import { getOrgById } from "../app/Hook/orgHooks";
import useFullPageLoader from "../app/Hook/useFullPageLoader";
import { ErrorToast } from "./toast";
import { getUserProfile } from "../app/Hook/userHooks";
import useUserStore from "../app/store/userStore";

const MINIMUM_LOADER_TIME = 20000; // 20 seconds

export function OrganizationHome() {
  const [selectedOrg, setSelectedOrg] = useState(null);
  const [loader, showLoader, hideLoader] = useFullPageLoader();
  const [loading, setLoading] = useState(true);
  const orgId = localStorage.getItem("orgID");

  const [activeTab, setActiveTab] = useState("Worked on");
  const { user } = useUserStore();
  // Module icons mapping


  const getModuleIcon = (moduleName) => {
    const icons = {
      "project-management": "📊",
      "task-tracker": "✅",
      "time-tracking": "⏱️",
      reporting: "📈",
      collaboration: "👥",
      "document-management": "📄",
      calendar: "📅",
      communication: "💬",
      default: "🔧",
    };
    return icons[moduleName] || icons.default;
  };

  // Get module color
  const getModuleColor = (index) => {
    const colors = [
      "#0052CC",
      "#36B37E",
      "#FF5630",
      "#FFAB00",
      "#6554C0",
      "#00B8D9",
    ];
    return colors[index % colors.length];
  };
  const jiraStyles = {
    body: {
      backgroundColor: "#f4f5f7",
      minHeight: "100vh",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
    },
    card: {
      backgroundColor: "white",
      border: "none",
      borderRadius: "8px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      transition: "box-shadow 0.2s ease",
    },
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Starting fetch for organization with ID:", orgId);
        showLoader();

        const orgData = await getOrgById(orgId);
        console.log("Fetched organization data:", orgData);

        if (orgData) {
          setSelectedOrg(orgData?.data?.organization);
        } else {
          console.warn("No organization data returned.");
        }
      } catch (error) {
        console.error("Error fetching organization details:", error);
        ErrorToast("Error fetching organization details");
      } finally {
        setLoading(false); // Mark as not loading regardless of result
        hideLoader();
        console.log("Loading finished, loader hidden");
      }
    };

    if (orgId) {
      fetchData();
    } else {
      console.warn("No orgID found in localStorage.");
    }
  }, [orgId]);


  return (
    <div style={jiraStyles.body} className="form-wrapper mb-5">
      {loader}

      {/* Don't show any content until selectedOrg is fetched */}
      {console.log("data in selected org", selectedOrg)}
      {selectedOrg && !loading ? (
        <div className="container-fluid px-4 py-4 form-css">
          {/* Header */}
          <div className="mb-4">
            <h1
              style={{
                fontSize: "24px",
                fontWeight: "500",
                color: "#172B4D",
                marginBottom: "8px",
              }}
            >
              G'day,{" "}
              {user?.firstName && user?.lastName
                ? `${user.firstName} ${user.lastName}`
                : "User"}
            </h1>
          </div>

          {/* Your Apps Section */}
          <div className="mb-5">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2
                style={{
                  fontSize: "16px",
                  fontWeight: "600",
                  color: "#172B4D",
                  margin: 0,
                }}
              >
                Your modules
              </h2>
              <button
                className="btn btn-link p-0 text-decoration-none d-flex align-items-center gap-1"
                style={{
                  color: "#6B778C",
                  fontSize: "14px",
                }}
              >
                Show all
                <i className="bi bi-chevron-down"></i>
              </button>
            </div>

            <div className="row g-3">
              {selectedOrg?.modules?.map((mod, index) => (
                <div key={index} className="col-6 col-md-4 col-lg-2">
                  <div
                    className="card h-100 text-center"
                    style={jiraStyles.card}
                    onMouseEnter={(e) => {
                      Object.assign(
                        e.currentTarget.style,
                        jiraStyles.cardHover
                      );
                    }}
                    onMouseLeave={(e) => {
                      Object.assign(e.currentTarget.style, jiraStyles.card);
                    }}
                  >
                    <div className="card-body p-3">
                      <div
                        className="mx-auto"
                        style={{
                          ...jiraStyles.moduleIcon,
                          backgroundColor: getModuleColor(index),
                        }}
                      >
                        {getModuleIcon(mod)}
                      </div>
                      <h6
                        className="card-title mb-1 text-capitalize"
                        style={{
                          fontSize: "14px",
                          fontWeight: "500",
                          color: "#172B4D",
                        }}
                      >
                        {mod.replace(/-/g, " ")}
                      </h6>
                      <small
                        className="text-muted"
                        style={{ fontSize: "12px" }}
                      >
                        {selectedOrg?.name}
                      </small>
                    </div>
                  </div>
                </div>
              ))}

              {/* Administration Card */}
              {/* <div className="col-6 col-md-4 col-lg-2">
                <div
                  className="card h-100 text-center"
                  style={jiraStyles.card}
                  onMouseEnter={(e) => {
                    Object.assign(e.currentTarget.style, jiraStyles.cardHover);
                  }}
                  onMouseLeave={(e) => {
                    Object.assign(e.currentTarget.style, jiraStyles.card);
                  }}
                >
                  <div className="card-body p-3">
                    <div
                      className="mx-auto"
                      style={{
                        ...jiraStyles.moduleIcon,
                        backgroundColor: "#6B778C",
                      }}
                    >
                      ⚙️
                    </div>
                    <h6
                      className="card-title mb-1"
                      style={{
                        fontSize: "14px",
                        fontWeight: "500",
                        color: "#172B4D",
                      }}
                    >
                      Administration
                    </h6>
                    <small className="text-muted" style={{ fontSize: "12px" }}>
                      Settings
                    </small>
                  </div>
                </div>
              </div> */}
            </div>
          </div>

          {/* Frequent Places Section */}
          <div className="mb-5">
            <h2
              style={{
                fontSize: "16px",
                fontWeight: "600",
                color: "#172B4D",
                marginBottom: "16px",
              }}
            >
              Frequent places
            </h2>

            <div className="row g-3">
              {" "}
              {/* Organization Card */}
              <div className="col-12 col-md-6 col-lg-4">
                <div className="card" style={jiraStyles.card}>
                  <div className="card-body p-3">
                    <div className="d-flex align-items-center">
                      <div
                        className="me-3"
                        style={{
                          ...jiraStyles.frequentIcon,
                          backgroundColor: "#FF5630",
                        }}
                      >
                        🏢
                      </div>
                      <div>
                        <h6
                          className="mb-1"
                          style={{
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "#172B4D",
                          }}
                        >
                          {selectedOrg?.name || "Organization"}
                        </h6>
                        <div className="d-flex align-items-center">
                          <span
                            className="me-2"
                            style={{
                              ...jiraStyles.frequentIcon,
                              width: "16px",
                              height: "16px",
                              backgroundColor: "#0052CC",
                              fontSize: "10px",
                            }}
                          >
                            🏢
                          </span>
                          <small
                            style={{
                              color: "#6B778C",
                              fontSize: "12px",
                            }}
                          >
                            Organization
                          </small>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Billing Plan Card */}
              {selectedOrg?.billingPlan && (
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card" style={jiraStyles.card}>
                    <div className="card-body p-3">
                      <div className="d-flex align-items-center">
                        <div
                          className="me-3"
                          style={{
                            ...jiraStyles.frequentIcon,
                            backgroundColor: "#00B8D9",
                          }}
                        >
                          💳
                        </div>
                        <div>
                          <h6
                            className="mb-1"
                            style={{
                              fontSize: "14px",
                              fontWeight: "500",
                              color: "#172B4D",
                            }}
                          >
                            {selectedOrg.billingPlan.name} 
                          </h6>
                          <div className="d-flex align-items-center">
                            <span
                              className="me-2"
                              style={{
                                ...jiraStyles.frequentIcon,
                                width: "16px",
                                height: "16px",
                                backgroundColor: "#6554C0",
                                fontSize: "10px",
                              }}
                            >
                              💰
                            </span>
                            <small
                              style={{
                                color: "#6B778C",
                                fontSize: "12px",
                              }}
                            >
                              Billing
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {/* Team Members Card */}
              {selectedOrg?.users?.length > 0 && (
                <div className="col-12 col-md-6 col-lg-4">
                  <div className="card" style={jiraStyles.card}>
                    <div className="card-body p-3">
                      <div className="d-flex align-items-center">
                        <div
                          className="me-3"
                          style={{
                            ...jiraStyles.frequentIcon,
                            backgroundColor: "#36B37E",
                          }}
                        >
                          👥
                        </div>
                        <div>
                          <h6
                            className="mb-1"
                            style={{
                              fontSize: "14px",
                              fontWeight: "500",
                              color: "#172B4D",
                            }}
                          >
                            Team Members ({selectedOrg.users.length})
                          </h6>
                          <div className="d-flex align-items-center">
                            <span
                              className="me-2"
                              style={{
                                ...jiraStyles.frequentIcon,
                                width: "16px",
                                height: "16px",
                                backgroundColor: "#FFAB00",
                                fontSize: "10px",
                              }}
                            >
                              👤
                            </span>
                            <small
                              style={{
                                color: "#6B778C",
                                fontSize: "12px",
                              }}
                            >
                              Team
                            </small>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
          {/* What's Next Section */}
          <div className="mb-5">
            <h2
              style={{
                fontSize: "16px",
                fontWeight: "600",
                color: "#172B4D",
                marginBottom: "16px",
              }}
            >
              What's next
            </h2>
            {/* Tabs */}
            <div className="mb-3">
              <div className="d-flex gap-3">
                {["Worked on", "Viewed", "Recommended"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      ...jiraStyles.tabButton,
                      ...(activeTab === tab ? jiraStyles.tabButtonActive : {}),
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Content based on active tab */}
            <div className="card" style={jiraStyles.card}>
              {" "}
              <div className="card-body p-3">
                {activeTab === "Worked on" && (
                  <div className="d-flex align-items-center">
                    <div
                      className="me-3"
                      style={{
                        ...jiraStyles.frequentIcon,
                        backgroundColor: "#0052CC",
                      }}
                    >
                      📊
                    </div>
                    <div>
                      <h6
                        className="mb-1"
                        style={{
                          fontSize: "14px",
                          fontWeight: "500",
                          color: "#172B4D",
                        }}
                      >
                        Organization Dashboard
                      </h6>
                      <small
                        style={{
                          color: "#6B778C",
                          fontSize: "12px",
                        }}
                      >
                        Last updated: {new Date().toLocaleDateString()}
                      </small>
                    </div>
                  </div>
                )}

                {activeTab === "Viewed" && (
                  <div className="text-center py-4">
                    <div style={{ color: "#6B778C", fontSize: "14px" }}>
                      No recently viewed items
                    </div>
                  </div>
                )}

                {activeTab === "Recommended" && (
                  <div>
                    <div className="d-flex align-items-center mb-3">
                      <div
                        className="me-3"
                        style={{
                          ...jiraStyles.frequentIcon,
                          backgroundColor: "#36B37E",
                        }}
                      >
                        💡
                      </div>
                      <div>
                        <h6
                          className="mb-1"
                          style={{
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "#172B4D",
                          }}
                        >
                          Explore Team Collaboration
                        </h6>
                        <small
                          style={{
                            color: "#6B778C",
                            fontSize: "12px",
                          }}
                        >
                          Connect with {selectedOrg?.users?.length || 0} team
                          members
                        </small>
                      </div>
                    </div>

                    <div className="d-flex align-items-center">
                      <div
                        className="me-3"
                        style={{
                          ...jiraStyles.frequentIcon,
                          backgroundColor: "#FFAB00",
                        }}
                      >
                        📈
                      </div>
                      <div>
                        <h6
                          className="mb-1"
                          style={{
                            fontSize: "14px",
                            fontWeight: "500",
                            color: "#172B4D",
                          }}
                        >
                          Upgrade to {selectedOrg?.billingPlan?.name} Pro
                        </h6>
                        <small
                          style={{
                            color: "#6B778C",
                            fontSize: "12px",
                          }}
                        >
                          Get advanced features and more storage
                        </small>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Organization Details Section */}
          {selectedOrg && (
            <div className="row g-4">
              {/* Organization Info */}
              <div className="col-12 col-lg-6">
                <div className="card" style={jiraStyles.card}>
                  <div className="card-body p-4">
                    <div className="d-flex align-items-center mb-4">
                      {selectedOrg?.OrgLogo?.url && (
                        <img
                          src={selectedOrg.OrgLogo.url}
                          alt="Org Logo"
                          className="me-3"
                          style={{
                            width: "48px",
                            height: "48px",
                            borderRadius: "50%",
                            objectFit: "cover",
                          }}
                        />
                      )}
                      <div>
                        <h5
                          className="mb-1"
                          style={{
                            fontSize: "18px",
                            fontWeight: "600",
                            color: "#172B4D",
                          }}
                        >
                          {selectedOrg.name}
                        </h5>
                        <small style={{ color: "#6B778C" }}>
                          Organization Details
                        </small>
                      </div>
                    </div>

                    <div className="row g-3">
                      <div className="col-12 col-md-6">
                        <p
                          className="mb-2"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>Contact:</strong> {selectedOrg.contactName}
                        </p>
                        <p
                          className="mb-2"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>Email:</strong> {selectedOrg.contactEmail}
                        </p>
                        <p
                          className="mb-2"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>Phone:</strong> {selectedOrg.contactPhone}
                        </p>
                      </div>
                      <div className="col-12 col-md-6">
                        <p
                          className="mb-2"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>Address:</strong> {selectedOrg.address}
                        </p>
                        <p
                          className="mb-2"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>City:</strong> {selectedOrg.orgCity}
                        </p>
                        <p
                          className="mb-2"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>State:</strong> {selectedOrg.orgState}
                        </p>
                        <p
                          className="mb-2"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>Country:</strong> {selectedOrg.orgCountry}
                        </p>
                        <p
                          className="mb-0"
                          style={{ fontSize: "14px", color: "#172B4D" }}
                        >
                          <strong>Timezone:</strong> {selectedOrg.timezone}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Team Members */}
              {selectedOrg?.users?.length > 0 && (
                <div className="col-12 col-lg-6">
                  <div className="card" style={jiraStyles.card}>
                    <div className="card-body p-4">
                      <h5
                        className="mb-3"
                        style={{
                          fontSize: "18px",
                          fontWeight: "600",
                          color: "#172B4D",
                        }}
                      >
                        Team Members
                      </h5>
                      <div style={{ maxHeight: "300px", overflowY: "auto" }}>
                        {selectedOrg.users.map((user) => (
                          <div
                            key={user.id}
                            className="d-flex align-items-center p-3 mb-2 rounded"
                            style={{ backgroundColor: "#f8f9fa" }}
                          >
                            <div
                              className="me-3 d-flex align-items-center justify-content-center rounded-circle"
                              style={{
                                width: "40px",
                                height: "40px",
                                backgroundColor: "#0052CC",
                                color: "white",
                                fontSize: "14px",
                                fontWeight: "500",
                              }}
                            >
                              {user.firstName?.[0]}
                              {user.lastName?.[0]}
                            </div>
                            <div className="flex-grow-1">
                              <h6
                                className="mb-0"
                                style={{
                                  fontSize: "14px",
                                  fontWeight: "500",
                                  color: "#172B4D",
                                }}
                              >
                                {user.firstName} {user.lastName}
                              </h6>
                              <small
                                style={{ color: "#6B778C", fontSize: "12px" }}
                              >
                                {user.role}
                              </small>
                              <br />
                              <small
                                style={{ color: "#6B778C", fontSize: "12px" }}
                              >
                                {user.email} • {user.phone}
                              </small>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Billing Plan */}
              {selectedOrg?.billingPlan && (
                <div className="col-12">
                  <div className="card" style={jiraStyles.card}>
                    <div className="card-body p-4">
                      <h5
                        className="mb-3"
                        style={{
                          fontSize: "18px",
                          fontWeight: "600",
                          color: "#172B4D",
                        }}
                      >
                        Current Billing Plan
                      </h5>
                      <div className="row g-3">
                        <div className="col-6 col-md-4 col-lg-2">
                          <div
                            className="p-3 rounded"
                            style={{ backgroundColor: "#e3f2fd" }}
                          >
                            <h6
                              className="mb-1"
                              style={{
                                fontSize: "14px",
                                fontWeight: "500",
                                color: "#172B4D",
                              }}
                            >
                              Plan
                            </h6>
                            <p
                              className="mb-0"
                              style={{
                                fontSize: "16px",
                                fontWeight: "600",
                                color: "#1976d2",
                              }}
                            >
                              {selectedOrg.billingPlan.name}
                            </p>
                          </div>
                        </div>
                        <div className="col-6 col-md-4 col-lg-2">
                          <div
                            className="p-3 rounded"
                            style={{ backgroundColor: "#e8f5e8" }}
                          >
                            <h6
                              className="mb-1"
                              style={{
                                fontSize: "14px",
                                fontWeight: "500",
                                color: "#172B4D",
                              }}
                            >
                              Price
                            </h6>
                            <p
                              className="mb-0"
                              style={{
                                fontSize: "16px",
                                fontWeight: "600",
                                color: "#2e7d32",
                              }}
                            >
                              ₹{selectedOrg.billingPlan.price}
                            </p>
                          </div>
                        </div>
                        <div className="col-6 col-md-4 col-lg-2">
                          <div
                            className="p-3 rounded"
                            style={{ backgroundColor: "#f3e5f5" }}
                          >
                            <h6
                              className="mb-1"
                              style={{
                                fontSize: "14px",
                                fontWeight: "500",
                                color: "#172B4D",
                              }}
                            >
                              Users
                            </h6>
                            <p
                              className="mb-0"
                              style={{
                                fontSize: "16px",
                                fontWeight: "600",
                                color: "#7b1fa2",
                              }}
                            >
                              {selectedOrg.billingPlan.maxUsers}
                            </p>
                          </div>
                        </div>
                        <div className="col-6 col-md-4 col-lg-2">
                          <div
                            className="p-3 rounded"
                            style={{ backgroundColor: "#fff3e0" }}
                          >
                            <h6
                              className="mb-1"
                              style={{
                                fontSize: "14px",
                                fontWeight: "500",
                                color: "#172B4D",
                              }}
                            >
                              Storage
                            </h6>
                            <p
                              className="mb-0"
                              style={{
                                fontSize: "16px",
                                fontWeight: "600",
                                color: "#f57c00",
                              }}
                            >
                              {selectedOrg.billingPlan.maxStorageGB} GB
                            </p>
                          </div>
                        </div>
                        <div className="col-6 col-md-4 col-lg-2">
                          <div
                            className="p-3 rounded"
                            style={{ backgroundColor: "#ffebee" }}
                          >
                            <h6
                              className="mb-1"
                              style={{
                                fontSize: "14px",
                                fontWeight: "500",
                                color: "#172B4D",
                              }}
                            >
                              Cycle
                            </h6>
                            <p
                              className="mb-0"
                              style={{
                                fontSize: "16px",
                                fontWeight: "600",
                                color: "#d32f2f",
                              }}
                            >
                              {selectedOrg.billingPlan.billingCycle}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
