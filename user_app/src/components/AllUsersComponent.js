import React, { useState } from "react";
import { users as usersData } from "./users";
import SingleUserComponent from "./SingleUserComponent";

function AllUsersComponent() {

  const [users, setUsers] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  // Add All Users
  const handleAddUsers = () => {
    setUsers(usersData);
    setShowUsers(true);
  };

  // Delete All Users
  const handleDeleteAll = () => {
    setUsers([]);
    setShowUsers(false);
  };

  // Delete Single User
  const deleteUser = (id) => {
    const updatedUsers = users.filter(user => user.id !== id);
    setUsers(updatedUsers);

    // If all users deleted
    if (updatedUsers.length === 0) {
      setShowUsers(false);
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>User Management</h2>

      {/* Toggle Button */}
      {!showUsers ? (
        <button onClick={handleAddUsers}>Add All Users</button>
      ) : (
        <button onClick={handleDeleteAll}>Delete All Users</button>
      )}

      {/* Conditional Rendering */}
      {showUsers && (
        <table border="1" style={{ margin: "20px auto" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map(user => (
              <SingleUserComponent
                key={user.id}
                user={user}
                deleteUser={deleteUser}
              />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllUsersComponent;