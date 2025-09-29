import React, { createContext, useContext, useState } from "react";

// 1. Create Auth Context
const AuthContext = createContext();

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  const login = () => setUser({ isLoggedIn: true, name: "Alice" });
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// 2. Navbar Component
function Navbar() {
  const { user, login, logout } = useContext(AuthContext);
  return (
    <div style={{ marginBottom: "20px" }}>
      {user ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={login}>Login</button>
      )}
    </div>
  );
}

// 3. Dashboard Component
function Dashboard() {
  const { user } = useContext(AuthContext);
  return (
    <h2 style={{ color: "blue" }}>
      {`user ? Welcome, ${user.name} : "Please log in"`}
    </h2>
  );
}

// 4. App Component
export default function App() {
  return (
    <AuthProvider>
      <div style={{ textAlign: "center", padding: "20px" }}>
        <Navbar />
        <Dashboard />
      </div>
    </AuthProvider>
  );
}