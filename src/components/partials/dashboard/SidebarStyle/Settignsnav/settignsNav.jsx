import React from "react";
import CorporateFare from "@mui/icons-material/CorporateFare";
import VerifiedUserOutlined from "@mui/icons-material/VerifiedUserOutlined";
import "./settingsNav.css";
import { Tooltip } from '@mui/material';
import { Link } from "react-router-dom";

const SettingsNav = ({ showSettings, setShowsettings }) => {
  const id = JSON.parse(localStorage.getItem("userData"));

  const handleOrgSettings = () => {
    window.location.href = `/dashboard/app/settings/organization/add-org/${id}`;
    setShowsettings(false);
  };

  return (
    <div
      className="settingsNav"
      style={{
        display: showSettings === false && "none",
      }}
    >
      <div className="settingsNavItems">
        <li>
          <Link
            to={`/dashboard/app/settings/organization/add-org/${id}`}
            style={{
              color:
                window.location.href ===
                `http://localhost:3000/dashboard/app/settings/organization/add-org/${id}`
                  ? "#f3A57E8ff"
                  : "#f3A57E8ff",
            }}
          >
            <Tooltip title="Organization Settings">
              <CorporateFare />
            </Tooltip>
          </Link>
        </li>
        {/* <hr className="text-dark" /> */}
        <li
          style={{
            background:
              window.location.href ===
              "/dashboard/app/settings/roles/roles"
                ? "#3a57e8"
                : "#fff",
          }}
        >
          <Link
            to="/dashboard/app/settings/roles/roles"
            style={{
              color:
                window.location.href ===
                "/dashboard/app/settings/roles/roles"
                  ? "#fff"
                  : "#3a57e8",
            }}
          >
            <Tooltip title="Roles and Permissions">
              <VerifiedUserOutlined />
            </Tooltip>
          </Link>
        </li>
        {/* <hr className="text-dark" /> */}
        {/* <li>
          <Tooltip title="Organization Settings">
            <Link>
              <CorporateFare />
            </Link>
          </Tooltip>
        </li> */}
        {/* <hr className="text-dark" /> */}
        {/* <li>
          <Tooltip title="Organization Settings">
            <Link>
              <CorporateFare />
            </Link>
          </Tooltip>
        </li> */}
        {/* <hr className="text-dark" /> */}
        {/* <li>
          <Tooltip title="Organization Settings">
            <Link>
              <CorporateFare />
            </Link>
          </Tooltip>
        </li> */}
        {/* <hr className="text-dark" /> */}
      </div>
    </div>
  );
};

export default SettingsNav;
