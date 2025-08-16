import React, { useState, useEffect } from "react";
import { WorkSpaceById } from "../Hook/workspaceHooks";
import { useParams } from "react-router-dom";
import { Container } from "react-bootstrap"; // ✅ Add this
import { Col, Card, Row } from "react-bootstrap";
import CountUp from "react-countup";
import { getWorkspaceAnalytics } from "../Hook/workspaceHooks";
import { useHistory } from "react-router-dom";
const WorkspaceUI = () => {
  const [activeTab, setActiveTab] = useState("recents");
  const [workspaceData, setWorkspaceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id: wsId } = useParams();
  localStorage.setItem("wsId", wsId)
  const [analyticsData, setAnalyticsData] = useState(null);
  const [projectsCount, setProjectsCount] = useState(0);
  const [membersCount, setMembersCount] = useState(0);
  const [activeTasks, setActiveTasks] = useState(0);
  const [completedTasks, setCompletedTasks] = useState(0);
  const orgName = localStorage.getItem("orgName");
  const history = useHistory();

  useEffect(() => {
    const fetchWorkspace = async () => {
      try {
        const response = await WorkSpaceById(wsId);
        setWorkspaceData(response.data.workspace);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching workspace:", error);
        setLoading(false);
      }
    };

    if (wsId) fetchWorkspace();
  }, [wsId]);
  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const response = await getWorkspaceAnalytics(wsId);
        const analytics = response.data.analytics;

        setAnalyticsData(analytics); // optional, in case you want to use whole object
        setProjectsCount(analytics.projectsCount || 0);
        setMembersCount(analytics.membersCount || 0);
        setActiveTasks(analytics.activeTasks || 0);
        setCompletedTasks(analytics.completedTasks || 0);
      } catch (err) {
        console.error("Error fetching workspace analytics:", err);
      } finally {
        setLoading(false);
      }
    };

    if (wsId) {
      fetchAnalytics();
    }
  }, [wsId]); //api to fetch analytics of workspace
  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-primary" role="status" />
      </div>
    );
  }
  const handleAddProjectClick = () => {
    history.push(`/${orgName}/dashboard/settings/workspace/${wsId}/template`);
  }; //function to navigate to project template

  return (
    <div className="min-vh-100" style={{ backgroundColor: "#f8f9fa" }}>
      <Container fluid className="px-4">
        {/* Header */}
        <div className="bg-white border-bottom">
          <div className="py-3">
            <div className="row align-items-center">
              <div className="col-auto">
                <div
                  className="d-flex align-items-center justify-content-center rounded-3 fw-bold text-white"
                  style={{
                    width: "64px",
                    height: "64px",
                    backgroundColor: "#e91e63",
                    fontSize: "28px",
                  }}
                >
                  {workspaceData?.name?.charAt(0)?.toUpperCase() || "W"}
                </div>
              </div>
              <div className="col">
                <div className="d-flex align-items-center">
                  <h4
                    className="mb-0 me-2"
                    style={{ color: "#333", fontWeight: "600" }}
                  >
                    {workspaceData?.name || "Workspace"}
                  </h4>
                </div>
                <p className="text-muted mb-0 small">
                  {workspaceData?.description || "No description provided"}
                </p>
                <p className="text-muted mb-0 small">
                  Created by: {workspaceData?.createdBy?.firstName}{" "}
                  {workspaceData?.createdBy?.lastName}
                </p>
              </div>
              <div className="col-auto">
                <div className="d-flex align-items-center gap-2">
                  <div
                    className="d-flex align-items-center justify-content-center rounded-circle bg-secondary"
                    style={{ width: "40px", height: "40px" }}
                  >
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="white"
                      strokeWidth="2"
                    >
                      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                      <circle cx="12" cy="7" r="4"></circle>
                    </svg>
                  </div>
                  <button className="btn btn-primary px-3">Invite / 1</button>
                  <button className="btn btn-light border-0">
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="1"></circle>
                      <circle cx="19" cy="12" r="1"></circle>
                      <circle cx="5" cy="12" r="1"></circle>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white border-bottom">
          <ul className="nav nav-tabs border-0 py-2">
            <li className="nav-item">
              <button
                className={`nav-link border-0 px-0 me-4 ${
                  activeTab === "recents" ? "active text-primary" : "text-muted"
                }`}
                onClick={() => setActiveTab("recents")}
                style={{
                  borderBottom:
                    activeTab === "recents"
                      ? "2px solid #0d6efd"
                      : "2px solid transparent",
                  backgroundColor: "transparent",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="me-2"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12,6 12,12 16,14"></polyline>
                </svg>
                Recents
              </button>
            </li>
            <li className="nav-item">
              <button
                className={`nav-link border-0 px-0 me-4 ${
                  activeTab === "permissions"
                    ? "active text-primary"
                    : "text-muted"
                }`}
                onClick={() => setActiveTab("permissions")}
                style={{
                  borderBottom:
                    activeTab === "permissions"
                      ? "2px solid #0d6efd"
                      : "2px solid transparent",
                  backgroundColor: "transparent",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="me-2"
                >
                  <rect
                    x="3"
                    y="11"
                    width="18"
                    height="11"
                    rx="2"
                    ry="2"
                  ></rect>
                  <circle cx="12" cy="16" r="1"></circle>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
                Permissions
              </button>
            </li>
          </ul>
        </div>

        {/* Main content */}
        <div className="py-5">
          <h5 className="mb-4" style={{ color: "#333", fontWeight: "600" }}>
            Welcome to {workspaceData?.name || "your workspace"}
          </h5>
          <Row className="g-4">
            <Col lg="3" md="6">
              <Card>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="bg-info text-white rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                        />
                      </svg>
                    </div>
                    <div className="text-end">
                      Project Count
                      <h2 className="counter">
                        <CountUp end={projectsCount} duration={2} />
                      </h2>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg="3" md="6">
              <Card>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="bg-warning text-white rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="text-end">
                      Member Count
                      <h2 className="counter">
                        <CountUp end={membersCount} duration={2} />
                      </h2>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg="3" md="6">
              <Card>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="bg-success text-white rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="text-end">
                      Active Tasks
                      <h2 className="counter">
                        <CountUp end={activeTasks} duration={2} />
                      </h2>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>

            <Col lg="3" md="6">
              <Card>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center">
                    <div className="bg-danger text-white rounded p-3">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20px"
                        height="20px"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="text-end">
                      Completed Tasks
                      <h2 className="counter">
                        <CountUp end={completedTasks} duration={2} />
                      </h2>
                    </div>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          </Row>
          {/*cards to show data of analytics*/}
          <div className="row g-4">
            {/* Add Project */}
            <div className="col-md-6 col-lg-4">
              <div
                className="card h-100 border-2 border-dashed text-center"
                style={{ borderColor: "#dee2e6", cursor: "pointer" }}
                onClick={handleAddProjectClick}
              >
                <div className="card-body d-flex flex-column justify-content-center py-5">
                  <div className="mb-3">
                    <svg
                      width="48"
                      height="48"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#0d6efd"
                      strokeWidth="2"
                      className="mx-auto"
                    >
                      <line x1="12" y1="5" x2="12" y2="19"></line>
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                    </svg>
                  </div>
                  <h6
                    className="card-title mb-0"
                    style={{ color: "#333", fontWeight: "600" }}
                  >
                    Add new project
                  </h6>
                </div>
              </div>
            </div>

            {/* Start from template */}
            <div className="col-md-6 col-lg-4">
              <div
                className="card h-100 border-2 border-dashed text-center"
                style={{ borderColor: "#dee2e6", cursor: "pointer" }}
              >
                <div className="card-body d-flex flex-column justify-content-center py-5">
                  <div className="mb-3">
                    <div
                      className="mx-auto d-flex align-items-center justify-content-center"
                      style={{ width: "48px", height: "48px" }}
                    >
                      <svg
                        width="48"
                        height="48"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#0d6efd"
                        strokeWidth="1.5"
                      >
                        <rect
                          x="3"
                          y="3"
                          width="18"
                          height="18"
                          rx="2"
                          ry="2"
                          strokeDasharray="2,2"
                        ></rect>
                        <rect
                          x="7"
                          y="7"
                          width="10"
                          height="2"
                          fill="#0d6efd"
                        ></rect>
                        <rect
                          x="7"
                          y="11"
                          width="6"
                          height="2"
                          fill="#0d6efd"
                        ></rect>
                        <rect
                          x="7"
                          y="15"
                          width="8"
                          height="2"
                          fill="#0d6efd"
                        ></rect>
                      </svg>
                    </div>
                  </div>
                  <h6
                    className="card-title mb-0"
                    style={{ color: "#333", fontWeight: "600" }}
                  >
                  Your Projects
                    Start from a template
                  </h6>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {/* Help Button */}
      <div className="position-fixed bottom-0 end-0 p-4">
        <button
          className="btn btn-primary rounded-pill px-4 py-2"
          style={{ boxShadow: "0 4px 12px rgba(0,0,0,0.15)" }}
        >
          Help
        </button>
      </div>
    </div>
  );
};

export default WorkspaceUI;
