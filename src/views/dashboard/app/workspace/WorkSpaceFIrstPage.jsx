import React, { useState } from "react";
import { useWorkspace } from "./WorkSpaceContext";

const IntranetLandingPage = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { nextStep, setNextStep } = useWorkspace();

  const integrationLogos = [
    { name: "Office 365", icon: "📧", color: "#0078d4" },
    { name: "Google Suite", icon: "🔍", color: "#4285f4" },
    { name: "Microsoft Azure", icon: "☁️", color: "#0078d4" },
  ];

  const dashboardCards = [
    { title: "Bulletin Board", type: "updates", color: "#3b82f6" },
    { title: "Staff Monitor", type: "staff", color: "#10b981" },
    { title: "Magazine Unit", type: "magazine", color: "#f59e0b" },
    { title: "Travel Time", type: "travel", color: "#8b5cf6" },
  ];

  return (
    <div
      className="min-vh-100"
      style={{
        background: "linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)",
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
      }}
    >
      {/* Custom Styles */}
      <style>{`
        .navbar-custom {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .btn-primary-custom {
          background: #2563eb;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          transition: all 0.3s ease;
        }
        
        .btn-primary-custom:hover {
          background: #3b82f6;
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(37, 99, 235, 0.3);
        }
          .hero-section {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 0;
  padding-bottom: 0;
}

        
        .hero-title {
          font-size: 3.5rem;
          font-weight: 700;
          color: #1e293b;
          line-height: 1.2;
        }
        
        .hero-subtitle {
          font-size: 1.2rem;
          color: #64748b;
          max-width: 500px;
        }
        
        .highlight {
          color: #2563eb;
        }
        
        .dashboard-mockup {
          transform: perspective(1000px) rotateY(-10deg) rotateX(5deg);
          transition: transform 0.3s ease;
        }
        
        .dashboard-mockup:hover {
          transform: perspective(1000px) rotateY(-5deg) rotateX(2deg);
        }
        
        .mockup-window {
          background: white;
          border-radius: 1rem;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
          position: relative;
          overflow: hidden;
        }
        
        .mockup-header {
          border-bottom: 1px solid #e2e8f0;
        }
        
        .dashboard-card {
          background: white;
          border-radius: 0.75rem;
          padding: 1rem;
          margin-bottom: 1rem;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
        }
        
        .dashboard-card:hover {
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }
        
        .activity-item {
          display: flex;
          align-items: center;
          padding: 0.75rem;
          border-bottom: 1px solid #f1f5f9;
        }
        
        .activity-item:last-child {
          border-bottom: none;
        }
        
        .avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: linear-gradient(135deg, #3b82f6, #8b5cf6);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 0.875rem;
          font-weight: 600;
        }
        
        .integration-card {
          background: white;
          border-radius: 0.75rem;
          padding: 1.5rem;
          border: 1px solid #e2e8f0;
          transition: all 0.3s ease;
          text-align: center;
        }
        
        .integration-card:hover {
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
        }
        
        .floating-shapes {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          overflow: hidden;
        }
        
        .shape {
          position: absolute;
          opacity: 0.1;
          animation: float 6s ease-in-out infinite;
        }
        
        .shape:nth-child(1) {
          top: 10%;
          left: 10%;
          width: 60px;
          height: 60px;
          background: #3b82f6;
          border-radius: 50%;
          animation-delay: 0s;
        }
        
        .shape:nth-child(2) {
          top: 20%;
          right: 15%;
          width: 80px;
          height: 80px;
          background: #8b5cf6;
          border-radius: 20%;
          animation-delay: 2s;
        }
        
        .shape:nth-child(3) {
          bottom: 20%;
          left: 20%;
          width: 40px;
          height: 40px;
          background: #06b6d4;
          border-radius: 50%;
          animation-delay: 4s;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
          }
          
          .dashboard-mockup {
            transform: none;
          }
          
          .dashboard-mockup:hover {
            transform: none;
          }
        }
      `}</style>

      {/* Navigation */}
      {/* <nav className="navbar navbar-expand-lg navbar-custom">
        <div className="container">
          <a className="navbar-brand fw-bold text-primary" href="#">
        
          </a>
          
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <a className="nav-link" href="#features">Features</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#benefits">Benefits</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#cases">Cases</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#insights">Insights</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#about">About</a>
              </li>
            </ul>
            
            <div className="d-flex align-items-center">
              <span className="me-3">EN</span>
              <button className="btn btn-primary btn-primary-custom">
                60 day free trial
              </button>
            </div>
          </div>
        </div>
      </nav> */}

      {/* Hero Section */}
      {/* <section className="hero-section py-5 position-relative">
        <div className="floating-shapes">
          <div className="shape"></div>
          <div className="shape"></div>
          <div className="shape"></div>
        </div>
        
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <h1 className="hero-title mb-4">
                An <span className="highlight">intranet</span>, you<br />
                will actually use
              </h1>
              
              <p className="hero-subtitle mb-4">
                The whole idea and mission has been to create a top-notch intranet platform that 
                actually works and that you'll actually use.
              </p>
              
              <div className="mb-4">
                <button className="btn btn-primary btn-primary-custom me-3">
                  Try it yourself
                </button>
                <button className="btn btn-primary btn-primary-custom">
                  Get your 60 days free trial
                </button>
              </div>
              
              <div className="mt-5">
                <p className="text-muted mb-3">Integrates best with</p>
                <div className="row">
                  {integrationLogos.map((integration, index) => (
                    <div key={index} className="col-md-4 mb-3">
                      <div className="integration-card">
                        <div className="mb-2" style={{ fontSize: '2rem' }}>
                          {integration.icon}
                        </div>
                        <h6 className="mb-0">{integration.name}</h6>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="col-lg-6">
              <div className="dashboard-mockup">
                <div className="mockup-window">
                  <div className="mockup-header pb-3 mb-4">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <div className="d-flex">
                          <div className="bg-danger rounded-circle me-2" style={{ width: '12px', height: '12px' }}></div>
                          <div className="bg-warning rounded-circle me-2" style={{ width: '12px', height: '12px' }}></div>
                          <div className="bg-success rounded-circle" style={{ width: '12px', height: '12px' }}></div>
                        </div>
                      </div>
                      <small className="text-muted">Dashboard</small>
                    </div>
                  </div>
                  
                  <div className="row">
                    <div className="col-md-6">
                      <div className="dashboard-card">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <h6 className="mb-0">Bulletin Board</h6>
                          <span className="badge bg-primary">3</span>
                        </div>
                        <p className="text-muted small mb-0">Latest updates and announcements</p>
                      </div>
                      
                      <div className="dashboard-card">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <h6 className="mb-0">Magazine Unit</h6>
                          <span className="badge bg-warning">New</span>
                        </div>
                        <p className="text-muted small mb-0">Monthly company magazine</p>
                      </div>
                    </div>
                    
                    <div className="col-md-6">
                      <div className="dashboard-card">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <h6 className="mb-0">Staff Monitor</h6>
                          <span className="badge bg-success">Online</span>
                        </div>
                        <p className="text-muted small mb-0">Team availability status</p>
                      </div>
                      
                      <div className="dashboard-card">
                        <div className="d-flex align-items-center justify-content-between mb-3">
                          <h6 className="mb-0">Travel Time</h6>
                          <span className="badge bg-info">2</span>
                        </div>
                        <p className="text-muted small mb-0">Upcoming business trips</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4">
                    <h6 className="mb-3">Recent Activity</h6>
                    <div className="activity-list">
                      <div className="activity-item">
                        <div className="avatar me-3">JD</div>
                        <div className="flex-grow-1">
                          <p className="mb-1 fw-semibold">John Doe</p>
                          <small className="text-muted">Posted a new announcement</small>
                        </div>
                        <small className="text-muted">2m ago</small>
                      </div>
                      <div className="activity-item">
                        <div className="avatar me-3">SM</div>
                        <div className="flex-grow-1">
                          <p className="mb-1 fw-semibold">Sarah Miller</p>
                          <small className="text-muted">Updated project status</small>
                        </div>
                        <small className="text-muted">5m ago</small>
                      </div>
                      <div className="activity-item">
                        <div className="avatar me-3">RJ</div>
                        <div className="flex-grow-1">
                          <p className="mb-1 fw-semibold">Robert Johnson</p>
                          <small className="text-muted">Shared a document</small>
                        </div>
                        <small className="text-muted">1h ago</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section> */}
      <section className="hero-section py-5 position-relative">
        <div className="floating-shapes">
          <div className="shape"></div>
          <div className="shape"></div>
          <div className="shape"></div>
        </div>

        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 mb-5 mb-lg-0">
              <h1 className="hero-title mb-4">
                Set up your <span className="highlight">workspace</span>
              </h1>

              <p className="hero-subtitle mb-4">
                Get your team started in a few simple steps. Invite members,
                create your first project, and define roles to streamline
                collaboration from day one.
              </p>

              <div className="mb-4">
                <button
                  className="btn btn-primary btn-primary-custom"
                  onClick={() => setNextStep(2)} // ✅ Update step on click
                >
                  Set up workspace
                </button>
              </div>

              <div className="mt-5">
                <p className="text-muted mb-3">Popular integrations</p>
                <div className="row">
                  {integrationLogos.map((integration, index) => (
                    <div key={index} className="col-md-4 mb-3">
                      <div className="integration-card">
                        <div className="mb-2" style={{ fontSize: "2rem" }}>
                          {integration.icon}
                        </div>
                        <h6 className="mb-0">{integration.name}</h6>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="dashboard-mockup">
                <div className="mockup-window">
                  <div className="p-4">
                    <h5 className="mb-3">Workspace Setup Steps</h5>
                    <ul className="list-group">
                      <li className="list-group-item d-flex align-items-center">
                        ✅ Invite your team
                      </li>
                      <li className="list-group-item d-flex align-items-center">
                        ✅ Create your first project
                      </li>
                      <li className="list-group-item d-flex align-items-center">
                        ✅ Assign roles & permissions
                      </li>
                      <li className="list-group-item d-flex align-items-center">
                        ✅ Start collaborating
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default IntranetLandingPage;
//first step to reate workspace if not created