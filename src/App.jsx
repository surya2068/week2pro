import React from "react";
import "./App.css";

/* Reusable component */
const InfoRow = ({ label, value }) => {
  return (
    <p>
      <strong>{label}:</strong> {value}
    </p>
  );
};

/* Reusable UserCard component */
const UserCard = ({ user }) => {
  const { name, role, status } = user;

  return (
    <div className="card">
      <h2>{name}</h2>
      <InfoRow label="Role" value={role} />
      <InfoRow label="Status" value={status} />
    </div>
  );
};

/* Parent container */
const App = () => {
  const user = {
    name: "Surya",
    role: "Engineering Student",
    department: "Computer Science",
    status: "Online",
  };

  return (
    <div className="container">
      <h1>User Information Dashboard</h1>
      <UserCard user={user} />
    </div>
  );
};

export default App;