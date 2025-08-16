
import React, { useState, useRef, useEffect } from "react";
import {
  getAllOrg,
  getOrgById,
  switchOrganization,
} from "../../../../views/dashboard/app/Hook/orgHooks";
import { userNewDetails } from "../../../../views/dashboard/app/Hook/userHooks";
import { useModule } from "../SidebarStyle/ModuleContext";
const ToggleOverlayPanel = () => {
  const [open, setOpen] = useState(false);
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const panelRef = useRef(null);
  const avatarColors = [
    "#0d6efd",
    "#6f42c1",
    "#198754",
    "#ffc107",
    "#0dcaf0",
    "#b794f4",
    "#20c997",
  ];
  //colours for avatars in org
  const { selectedModule, setSelectedModule } = useModule();
  const [selectedOrg, setSelectedOrg] = useState(null);
  const handleSelectOrganization = async (orgName, orgId) => {
    try {
      console.log("Starting organization switch process.");

      const response = await switchOrganization(orgId);
      console.log("Response from switchOrganization:", response);

      if (response) {
        console.log("New orgToken received:", response.orgtoken);

        // Remove old token and set new token
        localStorage.removeItem("orgToken");
        console.log("Existing orgToken removed from localStorage.");

        localStorage.setItem("orgToken", response.orgtoken);
        console.log("New orgToken set in localStorage.");

        // Fetch organization details using the new orgId
        const organizationDetails = await userNewDetails();
        console.log("Fetched organization details:", organizationDetails);
        const orgId = organizationDetails.data.user.currentOrganization; // "6856290cfbf1e93f893c4d0a"
        console.log(orgId);
        const organization = await getOrgById(orgId);
        console.log("fetched org based on org id", organization);
        const orgName = organization?.data?.organization.name;
        const orgEmail = organization?.data?.organization.contactEmail;

        localStorage.removeItem("orgId");
        localStorage.removeItem("orgID");
        localStorage.removeItem("orgName");
        localStorage.removeItem("orgEmail");
        //Removed old values from org
        localStorage.setItem("orgID", orgId);
        localStorage.setItem("orgId", orgId);
        localStorage.setItem("orgName", orgName);
        localStorage.setItem("orgEmail", orgEmail);
        console.log("new org values set");
        //setting new org values in local storage

        console.log("setting formatted name");
        // Format the organization name for the URL
        const formattedOrgName = orgName.replace(/\s+/g, "-").toLowerCase();
        console.log("formattedOrg name", formattedOrgName);
        window.location.href = `/${formattedOrgName}/dashboard`;

        // Optionally, you can set the fetched details to state or Redux
        // setOrganizationDetails(organizationDetails); // Example if using state
      } else {
        console.error(
          "Switch organization response does not contain expected data:",
          response
        );
      }
    } catch (error) {
      console.error("Error during organization switch:", error);
    }
  };

  // Fetch orgs on mount
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        setLoading(true);
        const response = await getAllOrg();
        const orgs = response.data.data || [];
        setOrganizations(orgs);

        // ✅ Set the first org as selected by default
        if (orgs.length > 0) {
          setSelectedOrg(orgs[0]);
        }
      } catch (err) {
        setError(err.message || "Failed to fetch organizations.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrganizations();
  }, []);

  // Handle outside click to close panel
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (panelRef.current && !panelRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <div className="position-relative z-3">
      {/* Toggle Button */}
      <span
        onClick={() => setOpen((prev) => !prev)}
        className="cursor-pointer position-relative p-2 rounded hover-bg-light"
      >
        <i className="bi bi-grid-fill fs-4 text-primary"></i>
      </span>

      {/* Panel */}
      {open && (
        <div
          ref={panelRef}
          className="position-absolute top-100 start-0 mt-2 border rounded shadow bg-white overflow-hidden"
          style={{ width: "500px", height: "400px", zIndex: 1050 }}
        >
          <div className="d-flex h-100">
            {/* Left Avatars */}
            <div
              className="d-flex flex-column align-items-center py-3 border-end bg-light overflow-auto"
              style={{ width: "64px", maxHeight: "400px" }}
            >
              <div className="d-flex flex-column gap-2">
                {organizations.map((org, i) => (
                  <div
                    key={i}
                    className="d-flex justify-content-center align-items-center rounded-circle text-white fw-semibold"
                    style={{
                      width: "32px",
                      height: "32px",
                      backgroundColor: avatarColors[i % avatarColors.length],
                      fontSize: "0.75rem",
                      cursor: "pointer",
                    }}
                    title={org.orgName}
                    onClick={() => setSelectedOrg(org)}
                  >
                    {org.orgName?.slice(0, 2).toUpperCase() || "NA"}
                  </div>
                ))}
              </div>
            </div>{" "}
            {/*for mapping the user based orgs*/}
            {/* Right Side */}
            <div
              className="flex-grow-1 bg-white overflow-auto"
              style={{ maxHeight: "400px" }}
            >
              {/* Header */}
              <div className="px-3 py-2">
                {[
                  {
                    icon: "house-door",
                    label: "Home",
                    onClick: () => {
                      console.log("Switching to module: All");
                      setSelectedModule("Dashboard");
                      handleSelectOrganization(
                        selectedOrg?.orgName,
                        selectedOrg?.orgId
                      );
                      setOpen(false); // ✅ Close panel
                    },
                  },
                  {
                    icon: "receipt",
                    label: "Accounting",
                    // custom: "C",
                    // bg: "#0052cc",
                 
                    onClick: () => {
                      console.log("Switching to module: Accounting");
                      setSelectedModule("Accounting");

                      setOpen(false); // ✅ Close panel
                    },
                  },
                  {
                    icon: "bullseye",
                    label: "Client Management",
                    onClick: () => {
                      console.log("Switching to module: Client Management");
                      setSelectedModule("Client Management");
                      setOpen(false); // ✅ Close panel
                    },
                  },
                  {
                    icon: "people",
                    label: "Organization Management",
                    onClick: () => {
                      console.log(
                        "Switching to module: Organization Management"
                      );
                      setSelectedModule("Organization");
                      setOpen(false); // ✅ Close panel
                    },
                  },
                  {
                    icon: "gear",
                    label: "Administration",
                    onClick: () => {
                      console.log("Switching to module: Administration");
                      setSelectedModule("Admin");
                      setOpen(false); // ✅ Close panel
                    },}
                  // },{
                  //   icon: "people",
                  //   label: "Project Management",
                  //   onClick: () => {
                  //     console.log(
                  //       "Switching to module: Project Management"
                  //     );
                  //     setSelectedModule("Project Management");
                  //     setOpen(false); // ✅ Close panel
                  //   },
                  // },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="d-flex align-items-center py-2 text-decoration-none text-dark"
                    style={{ cursor: "pointer" }}
                    onClick={item.onClick}
                  >
                    {item.custom ? (
                      <div
                        className="me-3 d-flex align-items-center justify-content-center rounded"
                        style={{
                          width: "20px",
                          height: "20px",
                          backgroundColor: item.bg,
                        }}
                      >
                        <span
                          className="text-white fw-bold"
                          style={{ fontSize: "0.7rem" }}
                        >
                          {item.custom}
                        </span>
                      </div>
                    ) : (
                      <i
                        className={`bi bi-${item.icon} me-3`}
                        style={{ fontSize: "1.1rem" }}
                      ></i>
                    )}
                    <span>{item.label}</span>
                  </div>
                ))}
              </div>

  
             {/*mapped modules and fixed data mapping and closing of module*/}
              {/* Recommended */}
              <div className="px-3 py-2 border-top">
                <p className="text-muted mb-3" style={{ fontSize: "0.9rem" }}>
                  Recommended for your team
                </p>

                {[
                  {
                    title: "Work requests",
                    description: "Create one place to manage requests",
                    icon: "chat-square-text",
                    bg: "#ffc107",
                  },
                  {
                    title: "Product roadmap",
                    description: "Align everyone with custom roadmaps",
                    icon: "bar-chart",
                    bg: "#6f42c1",
                  },
                  {
                    title: "Confluence",
                    description: "Document collaboration",
                    icon: "diagram-3",
                    bg: "#0dcaf0",
                  },
                  {
                    title: "More Atlassian apps",
                    description: "",
                    icon: "grid-3x3-gap",
                    bg: "#212529",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="d-flex align-items-center justify-content-between py-2"
                  >
                    <div className="d-flex align-items-center">
                      <div
                        className="me-3 d-flex align-items-center justify-content-center rounded"
                        style={{
                          width: "24px",
                          height: "24px",
                          backgroundColor: item.bg,
                        }}
                      >
                        <i
                          className={`bi bi-${item.icon} ${
                            item.bg === "#ffc107" ? "text-dark" : "text-white"
                          }`}
                          style={{ fontSize: "0.7rem" }}
                        ></i>
                      </div>
                      <div>
                        <div
                          className="fw-semibold mb-0"
                          style={{ fontSize: "0.9rem" }}
                        >
                          {item.title}
                        </div>
                        {item.description && (
                          <small className="text-muted">
                            {item.description}
                          </small>
                        )}
                      </div>
                    </div>
                    <button className="btn btn-sm btn-outline-secondary">
                      <i className="bi bi-three-dots"></i>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ToggleOverlayPanel;
