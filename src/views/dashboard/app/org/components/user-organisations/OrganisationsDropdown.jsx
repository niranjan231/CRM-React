import React, { useEffect, useState } from "react";
import { Dropdown, Button } from "react-bootstrap";
import { getAllOrg } from "../../../Hook/orgHooks"; // Shared hook for fetching organizations
import { useHistory } from "react-router-dom";
import { switchOrganization,getOrgById } from "../../../Hook/orgHooks";
import { userById, userNewDetails } from "../../../Hook/userHooks";
const OrganizationsDropdown = () => {
  // State variables
  const [organizations, setOrganizations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const history = useHistory();

  // Effect to fetch organizations on mount
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        setLoading(true);
        const response = await getAllOrg(); // Fetch organization data
        setOrganizations(response.data.data || []); // Update state
      } catch (err) {
        setError(err.message || "Failed to fetch organizations.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrganizations();
  }, []);

  // Handle selection of an organization
  // Handle selection of an organization
const handleSelectOrganization = async (orgName, orgId) => {
  try {
    console.log("Starting organization switch process.");
    
    const response = await switchOrganization(orgId);
    console.log("Response from switchOrganization:", response);

    if (response?.orgtoken) {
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
   const organization= await getOrgById(orgId)
   console.log("fetched org based on org id",organization)
   const orgName= organization?.data?.organization.name;
   const orgEmail= organization?.data?.organization.contactEmail;
   
localStorage.removeItem("orgId");
localStorage.removeItem("orgID");
localStorage.removeItem("orgName");
localStorage.removeItem("orgEmail")
//Removed old values from org
localStorage.setItem("orgID",orgId);
localStorage.setItem("orgId",orgId);
 localStorage.setItem("orgName",orgName)
 localStorage.setItem("orgEmail",orgEmail)
console.log("new org values set")
//setting new org values in local storage

    console.log("setting formatted name")
      // Format the organization name for the URL
      const formattedOrgName = orgName.replace(/\s+/g, "-").toLowerCase();
      console.log("formattedOrg name", formattedOrgName);
      window.location.href=
        `/${formattedOrgName}/dashboard/settings/organization/organization-profile`;
      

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

  return (
    <Dropdown as="li" className="nav-item">
      <Dropdown.Toggle
        as={Button}
        variant="outline-primary"
        className="nav-link"
      >
        <span className="m-0 p-0">Your Organizations</span>
      </Dropdown.Toggle>
      <Dropdown.Menu className="p-0 sub-drop dropdown-menu-end">
        <div className="m-0 border-0 shadow-none card">
          <div className="p-0">
            {loading ? (
              <p className="text-center p-3">Loading...</p>
            ) : error ? (
              <p className="text-danger text-center p-3">Error: {error}</p>
            ) : organizations.length > 0 ? (
              <ul
                className="list-group list-group-flush"
                style={{ listStyleType: "none" }}
              >
                {organizations.map((org) => (
                  <li
                    className="iq-sub-card list-group-item"
                    key={org.orgId}
                    onClick={() =>
                      handleSelectOrganization(org.orgName, org.orgId)
                    }
                    style={{ cursor: "pointer" }}
                  >
                    {org.orgName}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-center p-3">No organizations found.</p>
            )}
          </div>
        </div>
      </Dropdown.Menu>
    </Dropdown>
  );
};

export default OrganizationsDropdown;

//changed logic of organisation dropdowm

