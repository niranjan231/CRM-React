import React, { useState } from 'react';
import { addNewProject } from '../Hook/projectHooks';
import { SuccessToast,ErrorToast } from '../../components/toast';
import { useParams } from 'react-router-dom';


import JiraProjectLoader from './components/CreateProjectLoader';
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';


export default function ProjectSetupForm() {
  const [projectName, setProjectName] = useState('My Kanban Project');
  const [description, setDescription] = useState('');
  const [familiarity, setFamiliarity] = useState('');
  const [visibility, setVisibility] = useState('private');
const {id:wsId}=useParams();
const history= useHistory()
const orgName= localStorage.getItem("orgName")
const templateId= localStorage.getItem("templateId");
 const handleSubmit = async () => {
  const form = {
    name: projectName,
    templateId,         // API expects "name" instead of "projectName"
    description,
    visibility,
  };
 try {
    const response = await addNewProject(wsId, form);

    const projectId = response?.data?.project?._id; // 👈 Get project ID from response
    SuccessToast("Project created successfully!");

    // Navigate to the new project path
    history.push(`/${orgName}/dashboard/settings/workspace/${wsId}/projects/${projectId}`);
  } catch (error) {
    console.error("Error creating project:", error);
    ErrorToast("Failed to create project.");
  }
};

  return (
    <>
      {/* Bootstrap CSS */}
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      
      <div className="container-fluid vh-100 d-flex align-items-center justify-content-center bg-light form-wrapper">
        <div className="row w-100 h-100 g-0 form-css">
          {/* Left - Form */}
          <div className="col-lg-6 d-flex align-items-center justify-content-center p-5">
            <div className="w-100" style={{ maxWidth: '500px' }}>
              <h1 className="display-6 fw-bold mb-3">Welcome!</h1>
              <p className="text-muted mb-4 fs-5">
                Your first project is ready to kick off. It's where you'll track tasks across teams,
                turning big ideas into real outcomes.
              </p>

              <div>
                <div className="mb-4">
                  <label htmlFor="projectName" className="form-label fw-semibold">Name your project</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="projectName"
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    placeholder="e.g. My Kanban Project"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="description" className="form-label fw-semibold">Project description</label>
                  <textarea
                    className="form-control"
                    id="description"
                    rows="3"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe your project..."
                  />
                </div>

          

                <div className="mb-4">
                  <label className="form-label fw-semibold">Project visibility</label>
                  <div className="mt-2">
                    <div className="form-check border p-3 rounded mb-2">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="visibility"
                        value="private"
                        id="private"
                        checked={visibility === 'private'}
                        onChange={(e) => setVisibility(e.target.value)}
                      />
                      <label className="form-check-label" htmlFor="private">
                        <strong>Private</strong><br />
                        <small className="text-muted">Only team members can view and edit this project</small>
                      </label>
                    </div>
                    <div className="form-check border p-3 rounded">
                      <input
                        className="form-check-input"
                        type="radio"
                        name="visibility"
                        value="public"
                        id="public"
                        checked={visibility === 'public'}
                        onChange={(e) => setVisibility(e.target.value)}
                      />
                      <label className="form-check-label" htmlFor="public">
                        <strong>Public</strong><br />
                        <small className="text-muted">Anyone in your organization can view this project</small>
                      </label>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-lg w-100 fw-semibold"
                  onClick={handleSubmit}
                >
                  Create project
                </button>
              </div>
            </div>
          </div>

          {/* Right - Preview */}
          <div className="col-lg-6 position-relative overflow-hidden">
            <div 
              className="h-100 d-flex align-items-center justify-content-center position-relative"
              style={{
                background: 'linear-gradient(135deg, #2563eb 0%, #1d4ed8 50%, #f59e0b 100%)'
              }}
            >
              {/* Kanban Board Preview */}
              <div className="bg-white rounded-3 shadow-lg p-4 m-4 w-100" style={{ maxWidth: '600px' }}>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h5 className="fw-bold mb-0 d-flex align-items-center">
                    {projectName || 'Untitled Project'} 
                    <span className="ms-2" style={{ fontSize: '1.2rem' }}>✏️</span>
                  </h5>
                  <div className="d-flex align-items-center">
                    <span className="me-2">{visibility === 'private' ? '🔒' : '🌐'}</span>
                    <span className="text-muted text-capitalize small">{visibility}</span>
                  </div>
                </div>

                {description && (
                  <div className="bg-light p-3 rounded mb-4">
                    <p className="mb-0 text-muted small">{description}</p>
                  </div>
                )}

                <div className="mb-4 d-flex gap-2">
                  <button className="btn btn-primary btn-sm">Board</button>
                  <button className="btn btn-outline-secondary btn-sm">List</button>
                  <button className="btn btn-outline-secondary btn-sm">Timeline</button>
                  <button className="btn btn-outline-secondary btn-sm">Backlog</button>
                </div>

                <div className="row g-3">
                  {[
                    { title: 'TO DO', items: [{ color: 'primary' }, { color: 'warning' }] },
                    { title: 'IN PROGRESS', items: [{ color: 'success' }, { color: 'primary' }] },
                    { title: 'DONE', items: [{ color: 'primary' }] }
                  ].map((col, index) => (
                    <div className="col-4" key={index}>
                      <h6 className="text-muted fw-semibold mb-3">{col.title}</h6>
                      <div className="d-flex flex-column gap-2">
                        {col.items.map((item, itemIndex) => (
                          <div 
                            key={itemIndex}
                            className="bg-light p-3 rounded-2 border-start border-4 position-relative"
                            style={{ 
                              borderLeftColor: item.color === 'primary' ? '#0d6efd' : 
                                              item.color === 'warning' ? '#fd7e14' : 
                                              '#198754',
                              minHeight: '60px'
                            }}
                          >
                            <div className="d-flex align-items-center">
                              <div 
                                className="rounded-1 me-2"
                                style={{ 
                                  width: '12px', 
                                  height: '12px',
                                  backgroundColor: item.color === 'primary' ? '#0d6efd' : 
                                                 item.color === 'warning' ? '#fd7e14' : 
                                                 '#198754'
                                }}
                              ></div>
                              <div className="flex-grow-1">
                                <div className="bg-secondary rounded" style={{ height: '8px', opacity: 0.3 }}></div>
                                <div className="bg-secondary rounded mt-1" style={{ height: '6px', width: '70%', opacity: 0.2 }}></div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}