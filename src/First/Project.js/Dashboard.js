import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

export default function Dashboard() {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      {user.isLoggedIn ? (
        <h2 style={{ color: "green" }}>Welcome, {user.name} 🎉</h2>
      ) : (
        <h2 style={{ color: "red" }}>Please log in</h2>
      )}
    </div>
  );
}
