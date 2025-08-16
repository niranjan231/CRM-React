import React, { useEffect } from "react";
import "./JiraProjectLoader.css";


const JiraProjectLoader = () => {
 
  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ backgroundColor: "#f4f5f7" }}
    >
      <div className="jira-loader-container">
        <div className="jira-loader-logo">C</div>
        <div className="jira-loader-spinner"></div>
        <div className="jira-loader-text">Creating your project</div>
        <div className="jira-loader-messages">
          <div className="jira-loader-message jira-loader-subtext">
            Setting up your workspace...
          </div>
          <div className="jira-loader-message jira-loader-subtext">
            Configuring project settings...
          </div>
          <div className="jira-loader-message jira-loader-subtext">
            Almost ready...
          </div>
        </div>
        <div className="jira-loader-dots">
          <div className="jira-loader-dot"></div>
          <div className="jira-loader-dot"></div>
          <div className="jira-loader-dot"></div>
        </div>
      </div>
    </div>
  );
};

export default JiraProjectLoader;
