import React, { useState, useContext, createContext } from "react";

// 1. Create Auth Context
const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState({ isLoggedIn: false, name: "" });

  // Login function
  const login = () => {
    setUser({ isLoggedIn: true, name: "Alice" });
  };

  // Logout function
  const logout = () => {
    setUser({ isLoggedIn: false, name: "" });
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// 2. Navbar Component
const Navbar = () => {
  const { user, login, logout } = useContext(AuthContext);

  return (
    <div style={{ background: "#333", padding: "10px", color: "white" }}>
      <h3 style={{ display: "inline-block", marginRight: "20px" }}>
        React Auth App
      </h3>
      {user.isLoggedIn ? (
        <button onClick={logout} style={{ background: "red", color: "white" }}>
          Logout
        </button>
      ) : (
        <button onClick={login} style={{ background: "green", color: "white" }}>
          Login
        </button>
      )}
    </div>
  );
};

// 3. Dashboard Component
const Dashboard = () => {
  const { user } = useContext(AuthContext);

  return (
    <div style={{ padding: "20px" }}>
      {user.isLoggedIn ? (
        <h2 style={{ color: "green" }}>Welcome, {user.name} 🎉</h2>
      ) : (
        <h2 style={{ color: "red" }}>Please log in to continue.</h2>
      )}
    </div>
  );
};

// 4. Main App
export default function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Dashboard />
    </AuthProvider>
  );
}
