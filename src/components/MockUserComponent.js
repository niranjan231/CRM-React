import React from "react";
import useMockUser from "../hooks/useMockUser";

const MockUserComponent = () => {
  const { user, isLoading, updateUser } = useMockUser();

  const handleUpdate = () => {
    updateUser({ fullName: "Jane Doe" });
  };

  if (isLoading) return <p>Loading...</p>;

  return (
    <div>
      <h2>Mock User</h2>
      <p>Name: {user.fullName}</p>
      <p>Email: {user.email}</p>
      <button onClick={handleUpdate}>Update Name</button>
    </div>
  );
};

export default MockUserComponent;
