import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./component/home";
import Login from "./component/login";
import Dashboard from "./component/dashboard";
import "./App.css";

function App() {
  const [isAuth, setAuth] = useState(false);

  return (
    <Router>
      <nav className="navbar">
        <Link to="/">Home</Link> |{" "}
        <Link to="/login">Login</Link> |{" "}
        <Link to="/dashboard">Dashboard</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login setAuth={setAuth} />} />
        <Route path="/dashboard" element={<Dashboard isAuth={isAuth} />} />
      </Routes>
    </Router>
  );
}

export default App;