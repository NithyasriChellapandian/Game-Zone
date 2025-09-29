import React, { useState } from "react";
import { AuthContext } from "./AuthContext";
import Navbar from "./Navbar";
import Dashboard from "./Dashboard";

function App1() {
  const [user, setUser] = useState({ isLoggedIn: false, name: "" });

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      <Navbar />
      <Dashboard />
      <p style={{ textAlign: "center", marginTop: "40px" }}>in react js</p>
    </AuthContext.Provider>
  );
}

export default App1;
