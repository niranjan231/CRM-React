

import React, { useState, useEffect } from "react";
import { useLocation, useHistory} from "react-router-dom";
import { Row, Col, Button,Container } from "react-bootstrap";
import { AiOutlineSend } from "react-icons/ai";
import SubHeader from "../../../../components/partials/dashboard/HeaderStyle/sub-header";
import SendInvitation from "./components/org-profile/SendInvitation";
import OrgDetailsCard from "./components/org-profile/OrgDetailsCard";
import { getOrgById, getAllOrg } from "../Hook/orgHooks";


const OrganizationProfile = () => {
  const location = useLocation();
  const history = useHistory(); // useNavigate instead of useHistory

  const [orgName, setOrgName] = useState(null);
  const [orgId, setOrgId] = useState(null);
  const [organizations, setOrganizations] = useState([]);
  const [organization, setOrganization] = useState(null);
  const [showInvitationForm, setShowInvitationForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [orgData,setOrgData]= useState("");
  const [owner, setOwner]= useState(false)

  // Fetch all organizations
  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        setLoading(true);
        const response = await getAllOrg();
        const orgs = response.data?.data || [];

        setOrganizations(orgs);
        localStorage.setItem("organizations", JSON.stringify(orgs));
        console.log("Organizations set into localStorage", orgs);
      } catch (err) {
        setError(err.message || "Failed to fetch organizations.");
        console.error("Error fetching organizations:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrganizations();
  }, []);

  // Extract orgName from URL and find matching organization
  useEffect(() => {
    const pathParts = location.pathname.split("/");
    const name = pathParts[1]?.toLowerCase();

    if (!name) {
      console.error("orgName is missing in URL");
      return;
    }

    setOrgName(name);
    localStorage.setItem("orgName", name);

    const orgList =
      organizations.length > 0
        ? organizations
        : JSON.parse(localStorage.getItem("organizations")) || [];

    const matchedOrg = orgList.find(
      (org) => org.orgName?.toLowerCase() === name
    );

    if (matchedOrg) {
      setOrganization(matchedOrg);
      setOrgId(matchedOrg.orgId);
      localStorage.setItem("orgId", matchedOrg.orgId);
       
      getOrgById(matchedOrg.orgId, matchedOrg.orgToken)
        .then((data) => {
          console.log("Organization Details:", data);
          const owner=data?.data?.isOwner;
          setOwner(owner);
          const finalData= data?.data?.organization;
          setOrgData(finalData)
        })
        .catch((err) => {
          console.error("Failed to fetch organization details:", err);
        });
    } else {
      console.error(`No matching organization found for orgName "${name}"`);
    }
  }, [location.pathname, organizations]);
console.log("daa in org data ", orgData)
  const handleViewFirms = () => {
    if (orgName) history.push(`/${orgName}/dashboard/firm/firm-list`);
  };

  const handleViewWorkSpaces = () => {
    if (orgName) history.push(`/${orgName}/dashboard/settings/workspace/workspace-list`);
  };

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  if (!organization) {
    return <p className="text-danger text-center">Organization not found.</p>;
  }
  console.log("org in org profile", organization);

  const { contactEmail, orgCity, contactPhone,address ,users,OrgLogo, billingPlan, modules} = orgData;
const userCount = users?.length || 0;
const logo= OrgLogo?.url ;
return (
  <div className="">
    <SubHeader title="Organization Profile" />
    <div >
     {/* Action Buttons
      <div className="d-flex justify-content-center gap-3 bg-success">
        <Button variant="primary" onClick={handleViewFirms}>
          View Firms
        </Button>
        <Button variant="primary" onClick={handleViewWorkSpaces}>
          View Workspaces
        </Button>
      </div> */}
    <Container fluid className="px-3 ">
      {/* Header row */}
      <div className="mb-3 d-flex justify-content-center align-items-center ">
        <Row className="mx-2 px-3 py-2 rounded bg-white w-100">
          <Col sm={9} className="d-flex">
            <h4 className="text-dark">Organization: {orgName}</h4>
          </Col>
          <Col sm={3} className="d-flex justify-content-end align-items-center">
            <div
              className="d-flex justify-content-between align-items-center w-100 border border-primary bg-white px-3 py-2 cursor-pointer"
              onClick={() => setShowInvitationForm(true)}
              style={{ borderRadius: "5px" }}
            >
              <h5 className="text-primary mb-0">Send Invitation</h5>
              <AiOutlineSend className="text-primary fs-3 ms-3" />
            </div>
          </Col>
        </Row>
      </div>

      {/* Organization Details */}
      <OrgDetailsCard
        address={address}
        orgCity={orgCity}
        contactEmail={contactEmail}
        orgName={orgName}
        orgPhone={contactPhone}
        userCount={userCount}
        logo={logo}
        billingPlan={billingPlan}
        modules={modules}
        owner={owner}
      />

     
    </Container>

    {/* Invitation Modal */}
    <SendInvitation
      orgEmail={contactEmail}
      show={showInvitationForm}
      onHide={() => setShowInvitationForm(false)}
    />
    </div>
 </div>
);


};

export default OrganizationProfile;
