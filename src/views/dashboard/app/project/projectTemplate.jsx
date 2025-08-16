import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useHistory, useParams } from 'react-router-dom';

const ProjectTemplateSelector = () => {
  // Local state to track the selected template type (default: 'kanban')
  const [selectedTemplate, setSelectedTemplate] = useState('kanban');

  const orgName = localStorage.getItem("orgName"); // Get org name from localStorage
  const history = useHistory();
  const { id: wsId } = useParams(); // Get workspace ID from URL params

  // Template ID mapping for actual backend IDs
  const templateIdMap = {
    kanban: "686b75e45c48532b2a1601be",
    // scrum: "686b75e45c48532b2a1601bf",
    // business: "686b75e45c48532b2a1601c0"
  };

  // Template data array
  const templates = [
    {
      id: 'kanban',
      title: 'KANBAN',
      subtitle: 'A simple board to visualize your workflow',
      description: 'A flexible and efficient way to manage agile work, with a board and timeline.',
      isPopular: true,
      category: 'software',
      bgColor: 'bg-primary',
      bgLight: 'bg-primary-subtle',
      icon: (
        <div className="position-relative">
          <div className="d-flex gap-2">
            <div className="template-box bg-light" />
            <div className="template-box bg-primary text-white d-flex flex-column gap-1 justify-content-center align-items-center">
              <div className="template-line" />
              <div className="template-line" />
            </div>
            <div className="template-box bg-light" />
          </div>
          <div className="template-box-footer bg-success" />
        </div>
      )
    },
    {
      id: 'scrum',
      title: 'SCRUM',
      subtitle: 'Deliver work in short, repeatable time blocks',
      description: 'Plan, prioritize, and schedule work using agile sprints with a backlog, board and timeline.',
      isPopular: false,
      category: 'software',
      bgColor: 'bg-primary',
      bgLight: 'bg-primary-subtle',
      icon: (
        <div className="position-relative d-flex align-items-center justify-content-center">
          <div className="circle-main bg-primary">
            <div className="circle-inner bg-white" />
          </div>
          <div className="rect-sm bg-success top-right" />
          <div className="rect-sm bg-primary bottom-left" />
          <div className="circle-sm bg-success bottom-right" />
        </div>
      )
    },
    {
      id: 'business',
      title: 'BUSINESS',
      subtitle: 'Collaboration for business teams',
      description: 'Designed to help your business team collaborate and connect, with list and calendar views, forms, and more.',
      isPopular: false,
      category: 'business',
      bgColor: 'bg-success',
      bgLight: 'bg-success-subtle',
      icon: (
        <div className="position-relative">
          <div className="business-box bg-success">
            <div className="business-content bg-white">
              <div className="dot-line-row text-primary" />
              <div className="dot-line-row text-success" />
              <div className="dot-line-row text-warning" />
            </div>
          </div>
          <div className="business-badge bg-warning" />
        </div>
      )
    }
  ];

  // Handle template selection: update state, store templateId in localStorage
  const handleTemplateSelect = (templateId) => {
    setSelectedTemplate(templateId);
    const resolvedTemplateId = templateIdMap[templateId];

    if (resolvedTemplateId) {
      console.log("template id saved",resolvedTemplateId)
      localStorage.setItem("templateId", resolvedTemplateId); // Save backend-compatible ID
      console.log("Template ID saved to localStorage:", resolvedTemplateId);
    } else {
      console.warn("Invalid template ID selected:", templateId);
    }
  };

  // Proceed to project creation with selected template
  const handleNextClick = () => {
    history.push(`/${orgName}/dashboard/settings/workspace/${wsId}/create-project`);
  };

  return (
    <div className="container-fluid bg-light min-vh-100 py-4">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10">
            <div className="text-center mb-4">
              <h1 className="display-6 fw-bold text-dark mb-3">Select a template for your first project</h1>
              <p className="text-muted lead">If you're not sure what to choose, don't worry. You can quickly create a new project if this one's not right for you.</p>
            </div>

            {/* Template selection grid */}
            <div className="row g-4 mb-4">
              {templates.map((template) => (
                <div key={template.id} className="col-12 col-md-6 col-lg-4">
                  <div 
                    className={`card h-100 border-2 ${selectedTemplate === template.id ? 'border-primary' : 'border-light'}`}
                    onClick={() => handleTemplateSelect(template.id)}
                    style={{ 
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      transform: selectedTemplate === template.id ? 'translateY(-2px)' : 'none',
                      boxShadow: selectedTemplate === template.id ? '0 4px 12px rgba(0,0,0,0.1)' : '0 2px 4px rgba(0,0,0,0.05)' 
                    }}
                  >
                    <div className={`card-header ${template.bgLight} border-0 position-relative`} style={{ minHeight: '140px' }}>
                      {/* Radio-style circle indicator */}
                      <div className="position-absolute top-0 start-0 m-3">
                        <div 
                          className={`rounded-circle d-flex align-items-center justify-content-center ${selectedTemplate === template.id ? 'bg-primary' : 'bg-secondary'}`}
                          style={{ width: '20px', height: '20px' }}
                        >
                          <div className="bg-white rounded-circle" style={{ width: '8px', height: '8px' }}></div>
                        </div>
                      </div>
                      <div className="d-flex align-items-center justify-content-center h-100">
                        {template.icon}
                      </div>
                    </div>
                    <div className="card-body p-4">
                      <div className="d-flex align-items-center gap-2 mb-3">
                        <h5 className="card-title fw-bold text-uppercase text-dark mb-0" style={{ fontSize: '0.875rem', letterSpacing: '0.5px' }}>
                          {template.title}
                        </h5>
                        {template.isPopular && (
                          <span className="badge bg-secondary text-uppercase" style={{ fontSize: '0.7rem' }}>
                            Popular
                          </span>
                        )}
                      </div>
                      <h6 className="card-subtitle mb-3 fw-semibold text-dark">{template.subtitle}</h6>
                      <p className="card-text text-muted small">{template.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Category labels */}
            <div className="row">
              <div className="col-12 col-md-6">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <i className="bi bi-code-slash text-muted"></i>
                  <span className="text-muted">Software projects</span>
                </div>
              </div>
              <div className="col-12 col-md-6">
                <div className="d-flex align-items-center gap-2 mb-3">
                  <i className="bi bi-briefcase text-muted"></i>
                  <span className="text-muted">Business projects</span>
                </div>
              </div>
            </div>

            {/* Next button */}
            <div className="d-flex justify-content-end mt-4">
              <button 
                className="btn btn-primary btn-lg px-4"
                style={{ minWidth: '100px' }}
                onClick={handleNextClick}
              >
                Next
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectTemplateSelector;
