import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./Home";
import Log from "./Log";
import Reg from "./Reg";
import About from "./About";
import Features from "./Features";
import Feedback from "./Feedback";

function Li() {
  return (
    <Router>
      <div>
        <header style={{ background: "pink", padding: "15px", textAlign: "center" }}>
          <h1>Game Zone</h1>
          <nav>
            <Link to="/" style={{ margin: "0 10px" }}>Home</Link>
            <Link to="/login" style={{ margin: "0 10px" }}>Login</Link>
            <Link to="/register" style={{ margin: "0 10px" }}>Register</Link>
            <Link to="/about" style={{ margin: "0 10px" }}>About</Link>
            <Link to="/features" style={{ margin: "0 10px" }}>Features</Link>
            <Link to="/feedback" style={{ margin: "0 10px" }}>Feedback</Link>
          </nav>
        </header>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Log />} />
          <Route path="/register" element={<Reg />} />
          <Route path="/about" element={<About />} />
          <Route path="/features" element={<Features />} />
          <Route path="/feedback" element={<Feedback />} />
        </Routes>

       <div style={{ minHeight: "56vh", display: "flex", flexDirection: "column" }}></div>
       <footer style={{ background: "pink", padding: "10px", textAlign: "center" }}>
          <p>© 2025 Game Zone</p>
        </footer>
      </div>
    </Router>
  );
}

export default Li;
