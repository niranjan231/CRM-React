import React from "react";

const UserDetails = ({ user }) => {
    console.log("user in ud", user)
  return (
    <div className="bg-white p-3 rounded">
      <h5 className="text-primary">User Details</h5>
      {user && (
        <div>
          <p>Name: {user?.name} </p>
          <p>Email: {user?.email}</p>
          {/* <p>Phone: {user.phone}</p>
          <p>Department: {user.department}</p> */}
          <p>Role: {user.role}</p>
        </div>
      )}
    </div>
  );
};

export default UserDetails;
