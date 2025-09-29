import React, { useState } from "react";
import { topicsData } from "./lessons";

// Dummy Users
const mockUsersData = [
  { userId: "user1", password: "1234", name: "User One", role: "student" }
];

export default function EcoEdVentures() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isRegistering, setIsRegistering] = useState(false);
  const [loginForm, setLoginForm] = useState({ userId: "", password: "" });
  const [registerForm, setRegisterForm] = useState({ userId: "", password: "", confirmPassword: "", role: "" });
  const [error, setError] = useState("");
  const [mockUsers, setMockUsers] = useState(mockUsersData);
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      const user = mockUsers.find(u => u.userId === loginForm.userId && u.password === loginForm.password);
      if (user) {
        setCurrentUser(user);
        setIsAuthenticated(true);
      } else {
        setError("Invalid credentials");
      }
      setLoading(false);
    }, 500);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const newUser = { ...registerForm, name: registerForm.userId };
      setMockUsers(prev => [...prev, newUser]);
      setCurrentUser(newUser);
      setIsAuthenticated(true);
      setLoading(false);
    }, 500);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
        <div className="w-full max-w-md bg-white p-8 rounded-xl shadow-lg">
          <div className="flex mb-6 bg-gray-100 rounded-lg p-1">
            <button onClick={() => setIsRegistering(false)} className={flex-1 py-2 rounded-md ${!isRegistering ? "bg-white text-green-600" : "text-gray-500"}}>Login</button>
            <button onClick={() => setIsRegistering(true)} className={flex-1 py-2 rounded-md ${isRegistering ? "bg-white text-green-600" : "text-gray-500"}}>Register</button>
          </div>

          {error && <div className="bg-red-100 text-red-700 p-2 rounded mb-4 text-center">{error}</div>}

          {isRegistering ? (
            <form onSubmit={handleRegister} className="space-y-4">
              <input placeholder="User ID" value={registerForm.userId} onChange={e => setRegisterForm({...registerForm, userId: e.target.value})} className="w-full border p-2 rounded" required />
              <input type="password" placeholder="Password" value={registerForm.password} onChange={e => setRegisterForm({...registerForm, password: e.target.value})} className="w-full border p-2 rounded" required />
              <input type="password" placeholder="Confirm Password" value={registerForm.confirmPassword} onChange={e => setRegisterForm({...registerForm, confirmPassword: e.target.value})} className="w-full border p-2 rounded" required />
              <select value={registerForm.role} onChange={e => setRegisterForm({...registerForm, role: e.target.value})} className="w-full border p-2 rounded" required>
                <option value="">Select Role</option>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="ngoPartner">NGO Partner</option>
                <option value="admin">Admin</option>
              </select>
              <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">{loading ? "Loading..." : "Register"}</button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <input placeholder="User ID" value={loginForm.userId} onChange={e => setLoginForm({...loginForm, userId: e.target.value})} className="w-full border p-2 rounded" required />
              <input type="password" placeholder="Password" value={loginForm.password} onChange={e => setLoginForm({...loginForm, password: e.target.value})} className="w-full border p-2 rounded" required />
              <button type="submit" className="w-full bg-green-600 text-white p-2 rounded">{loading ? "Loading..." : "Login"}</button>
            </form>
          )}
        </div>
      </div>
    );
  }

  // --- Dashboard ---
  return (
    <div className="min-h-screen p-6 bg-gray-50">
      <h1 className="text-2xl font-bold mb-4">Welcome, {currentUser.name}!</h1>
      <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded mb-6">Logout</button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {topicsData.map(topic => (
          <div key={topic.id} className="bg-white p-4 rounded shadow">
            <div className="text-3xl">{topic.icon}</div>
            <h2 className="font-bold">{topic.title}</h2>
            {topic.lessons.map(lesson => (
              <div key={lesson.id} className="mt-2 p-2 border rounded">
                <h3>{lesson.title}</h3>
                <p className="text-sm">{lesson.content}</p>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}