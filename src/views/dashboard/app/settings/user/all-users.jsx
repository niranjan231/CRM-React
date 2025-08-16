import React, { useState, useEffect } from "react";
import { Row, Col } from "react-bootstrap";
import axios from "axios";
import SubHeader from "../../../../../components/partials/dashboard/HeaderStyle/sub-header";
import Pagination from "../../../app/pagination/pagination";
import UserDetails from "./UserDetails";
import UserTable from "./UserTable";
import DeleteModal from "./DeleteModal";
// import CreateMockUserButton from "./CreateMockUserButton";
import {API} from "../../../../../backend"
import useFullPageLoader from "../../Hook/useFullPageLoader";
import { fetchUsersApi } from "../../Hook/orgHooks";
import { deleteUser } from "../../Hook/userHooks";
import { SuccessToast,ErrorToast } from "../../../components/toast";



const AllUsers = () => {
  const [allUsers, setAllUsers] = useState([]);
  const [loader, showLoader, hideLoader]= useFullPageLoader();
  const [singleData, setSingleData] = useState({});
  const [pagination, setPagination] = useState({ start: 0, end: 10 });
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);
  const [loading, setLoading] = useState(false);
  
 

 
  const orgToken = localStorage.getItem("orgToken");
   const loginToken = localStorage.getItem("loginToken");
   //changed authtoken to login token
console.log(orgToken,"orgtoken from all user")
console.log(loginToken,"logintoken")
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        showLoader();

        const data = await fetchUsersApi();
        const users = data?.users || [];

        if (Array.isArray(users) && users.length > 0) {
          setAllUsers(users);
          setSingleData(users[0]);
          localStorage.setItem("allUsers", JSON.stringify(users));
          console.log("Users fetched and stored:", users);
        } else {
          setAllUsers([]);
          console.warn("No users found.");
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      } finally {
        setLoading(false);
        hideLoader();
      }
    };

    fetchUsers();
  }, []);
 // update dependencies to include API instead of baseUrl


  const handleSelect = (user) => setSingleData(user);
  const handleCreateMockUser = () => {
    const newUser = {
      _id: String(Date.now()),
      firstName: "Mock",
      lastName: `User${allUsers.length + 1}`,
      email: `mockuser${allUsers.length + 1}@example.com`,
      phone: `000-000-000${allUsers.length + 1}`,
      department: "Mock Department",
      role: "Mock Role",
    };
    setAllUsers([...allUsers, newUser]);
  };
  const onPaginationChange = (start, end) => setPagination({ start, end });
 const handleDeleteUser = async () => {
  try {
    showLoader(); // 🔼 Move here FIRST

    await deleteUser(deleteUserId); // your API call

    SuccessToast("User deleted");
    
    // Option 1: Refetch from server (more reliable)
    const data = await fetchUsersApi();
    const users = data?.users || [];
    setAllUsers(users);
    setSingleData(users[0] || {});
    localStorage.setItem("allUsers", JSON.stringify(users));

  } catch (error) {
    ErrorToast("Delete failed");
  } finally {
    hideLoader();
    setShowDeleteModal(false);
  }
};
//fixed loader of delete user

  const handleUpdateUser = (updatedUser) => {
    console.log("Updating user in AllUsers:", updatedUser);
    setAllUsers((prevUsers) =>
      prevUsers.map((user) => (user._id === updatedUser._id ? updatedUser : user))
    );

    setSingleData((prevSelected) => {
      if (prevSelected && prevSelected._id === updatedUser._id) {
        console.log("Updating singleData from:", prevSelected, "to:", updatedUser);
        return updatedUser;
      }
      return prevSelected;
    });
  };

  return (
    <div>
      <SubHeader title="All Users" />
      {/* <CreateMockUserButton onClick={handleCreateMockUser} /> */}
      <Row>
        <Col sm={12}>
          {loading ? (
            <div>Loading users...</div>
          ) : (
            <UserDetails user={singleData} />
          )}
        </Col>
      </Row>
      <Row className="mt-4">
        <Col sm={12}>
          <UserTable
            users={allUsers.slice(pagination.start, pagination.end)}
            onSelect={handleSelect}
            setDeleteUserId={setDeleteUserId}
            setShowDeleteModal={setShowDeleteModal}
            onUpdateUser={handleUpdateUser}
          /> {/*user table to show all users*/}
          <Pagination
            showPerPage={10}
            onPaginationChange={onPaginationChange}
            total={allUsers.length}
          />
        </Col>
      </Row>
     <DeleteModal
  show={showDeleteModal}
  onHide={() => setShowDeleteModal(false)}
  onDelete={handleDeleteUser}
/>

       {loader}
    </div>
   
  );
};

export default AllUsers;
