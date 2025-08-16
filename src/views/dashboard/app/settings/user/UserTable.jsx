// import React, { useState } from "react";
// import { Button } from "react-bootstrap";
// import { HiOutlinePencilAlt, HiTrash, HiEye } from "react-icons/hi";
// import { Tooltip } from "@mui/material";
// import { userById, deleteUser, updateUser } from "../../Hook/userHooks";
// import { useHistory } from "react-router-dom";
// import EditUserModal from "./EditUserModal"; // import your modal
// import { ErrorToast, SuccessToast } from "../../../components/toast";

// const UserTable = ({
//   users,
//   onSelect,
//   setDeleteUserId,
//   setShowDeleteModal,
//   onUpdateUser,
// }) => {
//   const orgName = localStorage.getItem("orgName");
//   const history = useHistory();
//   console.log("users in UserTable:", users);
//   // State for edit modal
//   const [showEditModal, setShowEditModal] = useState(false);
//   const [selectedUser, setSelectedUser] = useState(null);

//   // Open the edit modal and select the user
//   const handleEditUser = (userId) => {
//     console.log("Editing user with ID:", userId);
//     // Find the user to edit from the users array
//     const userToEdit = users.find(
//       (userWrapper) => userWrapper.user._id === userId
//     );
//     console.log("User to edit:", userToEdit);

//     // If user is found, set it to state and open modal
//     if (userToEdit) {
//       setSelectedUser(userToEdit);
//       setShowEditModal(true);
//     }
//   };

//   // Close modal and clear selection
//   const handleModalClose = () => {
//     setShowEditModal(false);
//     setSelectedUser(null);
//   };

//   // Save user updates: update mock data & API call (commented for now)
//   const handleSaveUser = async (updatedUser) => {
//     // console.log("Saving user:", updatedUser);
//     // try {
//     //   // Uncomment to update user in backend when API is ready
//     //   console.log("Updating user in backend:", updatedUser._id);
//     //    await updateUser(updatedUser, updatedUser._id);
//     //   // Update the parent state (mock data update)
//     //   onUpdateUser(updatedUser);
//     //   // Close modal
//     //   handleModalClose();
//     //   console.log("User updated", updatedUser);
//     // } catch (error) {
//     //   console.error("Failed to update user:", error);
//     // }
//   };

//   // Delete user with API call commented
//  const handleDeleteUser = async (userId) => {
//     try {
//        await deleteUser(userId); // Uncomment when API ready
//       // console.log("User deleted (mock):", userId);
//       SuccessToast("User deleted successfully")
// //added console for deleting
//       // You might want to update UI or refresh user list here
//       setDeleteUserId(userId);
//       setShowDeleteModal(true);
//     } catch (error) {
//       // console.error("Failed to delete user:", error);
//       console.log(error.response.data.error)
//       ErrorToast(error.response.data.error)
//     }
//   };

//   const handleViewProfile = (userId) => {
//     console.log("Viewing profile for user:", userId);
//     try {
//       // Uncomment to update user in backend when API is ready
//       // await userById(updatedUser._id, updatedUser);
//       history.push(`/${orgName}/dashboard/user-profile/${userId}`);
//     } catch (error) {
//       console.error("Failed to view profile:", error);
//     }
//   };

//   return (
//     <>
//       <div className="table-responsive bg-white p-3 rounded">
//         <table className="table">
//           <thead className="text-primary">
//             <tr>
//               <th>Select</th>
//               <th>Name</th>
//               <th>Email</th>
//               <th>Phone</th>
//               <th>Department</th>
//               <th>Role</th>
//               <th>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.map((userWrapper, index) => {
//               const { user, role } = userWrapper; // Destructure userWrapper to access nested data
//               console.log("userWrapper user:", userWrapper.user._id);
//               const { _id, firstName, lastName, email, phone } = user; // Access nested user properties
//               console.log("userWrapper in UserTable:", userWrapper);

//               return (
//                 <tr key={_id}>
//                   <td>
//                     <input
//                       type="radio"
//                       name="selectUser"
//                       onChange={() => onSelect(userWrapper)}
//                       defaultChecked={index === 0}
//                     />
//                   </td>
//                   <td>{`${user.firstName} ${user.lastName}`}</td>
//                   <td>{user.email}</td>
//                   <td>{user.phone}</td>
//                   <td>{userWrapper.department || "N/A"}</td>{" "}
//                   {/* Assuming department might be undefined */}
//                   <td>{role}</td>
//                   <td>
//                     <div className="d-flex">
//                       {/* <Tooltip title="View Profile">
//                         <Button
//                           variant="link"
//                           className="p-0 text-primary"
//                           onClick={() => handleViewProfile(_id)}
//                         >
//                           <HiEye style={{ fontSize: "1.2rem" }} />
//                         </Button>
//                       </Tooltip> */}
//                       <Tooltip title="Edit">
//                         <Button
//                           variant="link"
//                           className="p-0 text-success mx-2"
//                           onClick={() => handleEditUser(_id)}
//                         >
//                           <HiOutlinePencilAlt style={{ fontSize: "1.2rem" }} />
//                         </Button>
//                       </Tooltip>
//                       <Tooltip title="Delete">
//                         <Button
//                           variant="link"
//                           className="p-0 text-danger"
//                           onClick={() => handleDeleteUser(_id)}
//                         >
//                           <HiTrash style={{ fontSize: "1.2rem" }} />
//                         </Button>
//                       </Tooltip>
//                     </div>
//                   </td>
//                 </tr>
//               );
//             })}
//           </tbody>
//         </table>
//       </div>

//       {/* Edit Modal */}
//       {selectedUser && (
//         <EditUserModal
//           show={showEditModal}
//           user={selectedUser}
//           onClose={handleModalClose}
//           onSave={handleSaveUser} // Pass the save handler here
//         />
//       )}
//     </>
//   );
// };

// export default UserTable;
import React, { useState } from "react";
import { Button } from "react-bootstrap";
import { HiOutlinePencilAlt, HiTrash, HiEye } from "react-icons/hi";
import { Tooltip } from "@mui/material";
import { userById, deleteUser, updateUser } from "../../Hook/userHooks";
import { useHistory } from "react-router-dom";
import EditUserModal from "./EditUserModal";
import { ErrorToast, SuccessToast } from "../../../components/toast";

const UserTable = ({
  users,
  onSelect,
  setDeleteUserId,
  setShowDeleteModal,
  onUpdateUser,
}) => {
  const orgName = localStorage.getItem("orgName");
  const history = useHistory();

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const handleEditUser = (memberId) => {
    const userToEdit = users.find((user) => user.memberId === memberId);
    if (userToEdit) {
      setSelectedUser(userToEdit);
      setShowEditModal(true);
    }
  };

  const handleModalClose = () => {
    setShowEditModal(false);
    setSelectedUser(null);
  };

  const handleSaveUser = async (updatedUser) => {
    try {
      // await updateUser(updatedUser.memberId, updatedUser);
      onUpdateUser(updatedUser);
      handleModalClose();
      console.log("User updated", updatedUser);
    } catch (error) {
      console.error("Failed to update user:", error);
    }
  };

  const handleDeleteUser = async (memberId) => {
    try {
      await deleteUser(memberId);
      SuccessToast("User deleted successfully");
      setDeleteUserId(memberId);
      setShowDeleteModal(true);
    } catch (error) {
      const errorMsg = error?.response?.data?.error || "Delete failed";
      ErrorToast(errorMsg);
      console.error("Delete error:", errorMsg);
    }
  };

  const handleViewProfile = (memberId) => {
    try {
      history.push(`/${orgName}/dashboard/user-profile/${memberId}`);
    } catch (error) {
      console.error("Failed to view profile:", error);
    }
  };

  return (
    <>
      <div className="table-responsive bg-white p-3 rounded">
        <table className="table">
          <thead className="text-primary">
            <tr>
              <th>Select</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Role</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => {
              const { memberId, name, email, phone, department, role } = user;

              return (
                <tr key={memberId}>
                  <td>
                    <input
                      type="radio"
                      name="selectUser"
                      onChange={() => onSelect(user)}
                      defaultChecked={index === 0}
                    />
                  </td>
                  <td>{name || "N/A"}</td>
                  <td>{email}</td>
                  <td>{phone}</td>
                  <td>{department || "N/A"}</td>
                  <td>{role}</td>
                  <td>
                    <div className="d-flex">
                      {/* <Tooltip title="View Profile">
                        <Button
                          variant="link"
                          className="p-0 text-primary"
                          onClick={() => handleViewProfile(memberId)}
                        >
                          <HiEye style={{ fontSize: "1.2rem" }} />
                        </Button>
                      </Tooltip> */}
                      {/* <Tooltip title="Edit">
                        <Button
                          variant="link"
                          className="p-0 text-success mx-2"
                          onClick={() => handleEditUser(memberId)}
                        >
                          <HiOutlinePencilAlt style={{ fontSize: "1.2rem" }} />
                        </Button>
                      </Tooltip> */}
                      <Tooltip title="Delete">
                        <Button
                          variant="link"
                          className="p-0 text-danger"
                          onClick={() => {
                            setDeleteUserId(memberId);
                            setShowDeleteModal(true);
                          }}
                        >
                          <HiTrash style={{ fontSize: "1.2rem" }} />
                        </Button>
                      </Tooltip>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {selectedUser && (
        <EditUserModal
          show={showEditModal}
          user={selectedUser}
          onClose={handleModalClose}
          onSave={handleSaveUser}
        />
      )}
    </>
  );
};

export default UserTable;
