import React, { useContext } from "react";
import { AuthContext } from "./AuthContext";

export default function Navbar() {
  const { user, setUser } = useContext(AuthContext);

  const login = () => setUser({ isLoggedIn: true, name: "Alice" });
  const logout = () => setUser({ isLoggedIn: false, name: "" });

  return (
    <div style={{ padding: "10px", background: "#eee", display: "flex", justifyContent: "space-between" }}>
      <h3>My App</h3>
      {user.isLoggedIn ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}
