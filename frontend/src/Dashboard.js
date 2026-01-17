import React, { useEffect, useState } from "react";

function Dashboard() {
  const [token, setToken] = useState(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    setToken(savedToken);
  }, []);

  if (!token) {
    return <p>Please login from backend API</p>;
  }

  return (
    <div>
      <h2>Dashboard</h2>
      <p>Login successful ✅</p>

      <h3>Your Tasks</h3>
      <p>No tasks found</p>

      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.reload();
        }}
      >
        Logout
      </button>
    </div>
  );
}

export default Dashboard;