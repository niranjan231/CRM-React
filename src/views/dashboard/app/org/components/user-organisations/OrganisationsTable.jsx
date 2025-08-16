import React, { useEffect, useState } from "react";
import { Row, Col } from "react-bootstrap";
import Card from "../../../../../../components/Card"; // Importing custom Card component
import { getAllOrg } from "../../../Hook/orgHooks"; // Importing the hook to fetch organization data
import { useHistory } from "react-router-dom";
import { getOrgById,switchOrganization } from "../../../Hook/orgHooks";
import { userNewDetails } from "../../../Hook/userHooks";
/**
 * OrganisationsTable Component
 * - Fetches and displays a list of organizations in a table.
 * - Handles loading, error, and empty states gracefully.
 */
const OrganisationsTable = () => {
  // State variables
  const [organizations, setOrganizations] = useState([]); // Holds the list of organizations
  const [loading, setLoading] = useState(true); // Indicates if data is being loaded
  const [error, setError] = useState(null); // Stores error message if the fetch fails
  const history = useHistory();

  const handleRowClick = (orgName) => {
    history.push(
      `/${orgName}/dashboard/settings/organization/organization-profile`
    );
  };
  //added handle row click on click of orgname
const handleSelectOrganization = async (orgName, orgId) => {
  console.log("handle elect in calling in org table");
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
  // Effect to fetch organization data on component mount
  
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        setLoading(true); // Start the loading state
        const response = await getAllOrg(); // Fetch organization data
        console.log("data", response.data.organizations); // Debugging log for fetched data
        setOrganizations(response.data.organizations); // Update the state with fetched data
        // Save the fetched data to localStorage
        localStorage.setItem(
          "organizations",
          JSON.stringify(response.data.organizations)
        );
        console.log("Organizations data saved to localStorage.");
        //saved organisations data for now in local storage
      } catch (err) {
        // Handle fetch errors
        setError(err.message || "Failed to fetch organizations.");
      } finally {
        setLoading(false); // Stop the loading state
      }
    };

    fetchOrganizations(); // Trigger the fetch function
  }, []); // Dependency array is empty to run only once when the component mounts

  return (
    <Row>
      <Col sm="12">
        {/* Card to contain the table */}
        <Card>
          <Card.Header className="d-flex justify-content-between">
            <div className="header-title">
              <h4 className="card-title">Your Organisations</h4>{" "}
              {/* Header Title */}
            </div>
          </Card.Header>
          <Card.Body>
            {/* Display loading, error, or table content based on state */}
            {loading ? (
              <p>Loading...</p> // Show loading message while data is being fetched
            ) : error ? (
              <p>Error: {error}</p> // Show error message if fetch fails
            ) : (
              <div className="table-responsive">
                {/* Responsive table for organization data */}
                <table className="table table-striped">
                  <thead>
                    <tr>
                      {/* Table headers */}
                      <th>Name</th>
                      <th>Contact Email</th>
                      <th>Contact Name</th>
                      <th>Phone</th>
                      <th>City</th>
                      <th>State</th>
                      <th>Country</th>
                      <th>Modules</th>
                      <th>Active</th>
                    </tr>
                  </thead>
                  <tbody>
                    {organizations.length > 0 ? (
                      organizations.map((org) => (
                        <tr
                          key={org.orgId}
                          onClick={() => handleSelectOrganization(org.orgId)} // Navigate on click
                          style={{ cursor: "pointer" }} // Pointer style for UX
                        >
                          <td>{org.orgName}</td>
                          <td>{org.orgEmail}</td>
                          <td>{org.orgcontact}</td>
                          <td>{org.orgPhone}</td>
                          <td>{org.orgCity || "N/A"}</td>
                          <td>{org.orgState || "N/A"}</td>
                          <td>{org.orgCountry || "N/A"}</td>
                          <td>
                            {org.permissions
                              .map((permission) => permission.module)
                              .join(", ") || "N/A"}
                          </td>
                          <td>{org.orgActive ? "Yes" : "No"}</td>
                        </tr>
                        //changed mapping of fields iin organisation table
                      ))
                    ) : (
                      // Message for when no organizations are found
                      <tr>
                        <td colSpan="9">No organizations found.</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </Card.Body>
        </Card>
      </Col>
    </Row>
  );
};

export default OrganisationsTable; // Exporting the component for use in other parts of the app
