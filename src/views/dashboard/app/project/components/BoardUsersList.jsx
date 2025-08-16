import React, { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { useHistory, useParams } from "react-router-dom";
import { getProjectMembers ,deleteProjectMembers} from "../../Hook/projectHooks";
import { SuccessToast,ErrorToast } from "../../../components/toast";
import "./BoardUsersList.css";
import AssignRoleModal from "../../projectMembers/AssignRole";
import UpdateProjectMemberModal from "../../projectMembers/UpdateProjectMember";
const BoardUsersList = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [appAccessFilter, setAppAccessFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [resultsPerPage, setResultsPerPage] = useState(20);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(true);
  const [projectMembers, setProjectMembers] = useState({ members: [] });
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showUpdateModal, setShowUpdateModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleAssign = (data) => {
    console.log("Assign Payload:", data);
    // Call your assign user API here
  };
  const handleUpdate = (user) => {
    setSelectedUser(user);
    setShowUpdateModal(true);
  };

 const handleRemove = async (user) => {
  if (window.confirm(`Are you sure you want to remove ${user.email}?`)) {
    try {
      await deleteProjectMembers( user.m_id);
      setProjectMembers((prev) => ({
        ...prev,
        members: prev.members.filter((u) => u.m_id !== user.m_id),
      }));
      SuccessToast(`${user.email} removed successfully.`);
    } catch (err) {
      console.error("Failed to remove user:", err);
    }
  }
};
  const history = useHistory();
  const { projectId } = useParams();
  const wsId = localStorage.getItem("wsId");
  const orgName = localStorage.getItem("orgName");

  const getInitials = (email) => {
    const name = email?.split("@")[0] || "";
    return name.slice(0, 2).toUpperCase();
  };

  const getColorFromEmail = (email) => {
    const colors = [
      "bg-primary",
      "bg-success",
      "bg-danger",
      "bg-warning",
      "bg-info",
    ];
    const index = email?.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const UserAvatar = ({ avatar, color, size = 40 }) => (
    <div
      className={`rounded-circle d-flex align-items-center justify-content-center text-white fw-bold ${color}`}
      style={{ width: size, height: size, fontSize: "14px" }}
    >
      {avatar}
    </div>
  );

  const handleBack = () => {
    history.push(
      `/${orgName}/dashboard/settings/workspace/${wsId}/projects/${projectId}`
    );
  };

  useEffect(() => {
    const ProjectMembers = async () => {
      try {
        const res = await getProjectMembers(projectId);
        setProjectMembers(res.data);
      } catch (err) {
        console.error("Failed to fetch project members:", err);
      } finally {
        setIsLoadingAnalytics(false);
      }
    };
    ProjectMembers();
  }, [projectId]);

  const users = projectMembers?.members ?? [];

  const filteredUsers = users.filter((user) => {
    const matchesSearch = user.email
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesRole = !roleFilter || user.role === roleFilter;
    const matchesStatus = !statusFilter || user.status === statusFilter; // Optional if status available
    return matchesSearch && matchesRole && matchesStatus;
  });

  return (
    <div
      className="board-users-scroll-wrapper"
      style={{ backgroundColor: "#f8f9fa" }}
    >
      <div className="mb-3">
        <button className="btn btn-outline-secondary" onClick={handleBack}>
          <i className="fas fa-arrow-left me-2"></i> Back
        </button>
      </div>

      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-2">
              <li className="breadcrumb-item">
                <a href="#">Admin</a>
              </li>
              <li className="breadcrumb-item text-muted">Project Members</li>
            </ol>
          </nav>
          <h1 className="h2 mb-0">Users</h1>
        </div>
        <div className="d-flex gap-2">
          <button
            className="btn btn-primary"
            onClick={() => setShowAssignModal(true)}
          >
            Add users
          </button>

          <button className="btn btn-outline-secondary position-relative">
            Approve requests
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-secondary">
              0
            </span>
          </button>
          <button className="btn btn-outline-secondary">
            <i className="fas fa-ellipsis-h"></i>
          </button>
        </div>
      </div>

      <div className="mb-4">
        <p className="text-muted">
          Users are anyone invited to your project. Manage their access
          individually or go to settings.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="row mb-4">
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small mb-1">TOTAL USERS</div>
              <div className="h3 mb-0">{users.length}</div>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small mb-1">PROJECT ADMINS</div>
              <div className="h3 mb-0">
                {users.filter((u) => u.role === "ProjectAdmin").length}
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-4 mb-3">
          <div className="card border-0 shadow-sm">
            <div className="card-body">
              <div className="text-muted small mb-1">CUSTOM PERMISSIONS</div>
              <div className="h3 mb-0">
                {users.filter((u) => u.hasCustomPermission).length}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-md-3 mb-3">
          <div className="input-group">
            <span className="input-group-text bg-white border-end-0">
              <i className="fas fa-search text-muted"></i>
            </span>
            <input
              type="text"
              className="form-control border-start-0"
              placeholder="Search by email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        <div className="col-md-3 mb-3">
          <select
            className="form-select"
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
          >
            <option value="">Role</option>
            <option value="ProjectAdmin">Project Admin</option>
            <option value="Developer">Developer</option>
          </select>
        </div>
        <div className="col-md-3 mb-3">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Status</option>
            <option value="ACTIVE">Active</option>
            <option value="INVITED">Invited</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="card border-0 shadow-sm form-wrapper">
        <div className="card-body p-0 form-css table-scroll-container">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="bg-light">
                <tr>
                  <th className="border-0 px-4 py-3">User</th>
                  <th className="border-0 px-4 py-3">Role</th>
                  <th className="border-0 px-4 py-3">Custom permission</th>
                  <th className="border-0 px-4 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.m_id}>
                    <td className="px-4 py-3">
                      <div className="d-flex align-items-center">
                        <UserAvatar
                          avatar={getInitials(user.email)}
                          color={getColorFromEmail(user.email)}
                        />
                        <div className="ms-3">
                          <div className="fw-medium">{user.email}</div>
                          <div className="text-muted small">{user.role}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{user.role ?? "N/A"}</td>
                    <td className="px-4 py-3 text-muted">
                      {user.hasCustomPermission ? "Yes" : "No"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="dropdown">
                        <button
                          className="btn btn-sm btn-outline-secondary dropdown-toggle"
                          type="button"
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <i className="fas fa-ellipsis-h"></i>
                        </button>
                        <ul className="dropdown-menu">
                          <li>
                            <button
                              className="dropdown-item"
                              onClick={() => handleUpdate(user)}
                            >
                              Update
                            </button>
                          </li>
                          <li>
                            <button
                              className="dropdown-item text-danger"
                              onClick={() => handleRemove(user)}
                            >
                              Remove
                            </button>
                          </li>
                        </ul>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Pagination */}
      <div className="d-flex justify-content-between align-items-center mt-4">
        <div className="d-flex align-items-center">
          <button className="btn btn-outline-secondary me-2" disabled>
            <i className="fas fa-chevron-left"></i> Previous
          </button>
          <button className="btn btn-outline-secondary">
            Next <i className="fas fa-chevron-right"></i>
          </button>
          <span className="ms-3 text-muted">1-{resultsPerPage}</span>
        </div>
        <div className="d-flex align-items-center">
          <span className="text-muted me-2">Results per page:</span>
          <select
            className="form-select form-select-sm"
            style={{ width: "auto" }}
            value={resultsPerPage}
            onChange={(e) => setResultsPerPage(Number(e.target.value))}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>
      <AssignRoleModal
        show={showAssignModal}
        onHide={() => setShowAssignModal(false)}
        onSubmit={handleAssign}
      />
      <UpdateProjectMemberModal
        show={showUpdateModal}
        onHide={() => setShowUpdateModal(false)}
        user={selectedUser}
      />
    </div>
  );
};

export default BoardUsersList;
