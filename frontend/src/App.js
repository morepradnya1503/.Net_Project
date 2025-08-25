import React, { useState, useEffect } from "react";
import { Routes, Route, useNavigate, BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ProjectProvider } from "./context/ProjectContext";
import { UserProvider } from "./context/UserContext";
import Navbar from "./components/Navbar";
import LandingPage from "./pages/LandingPage";
import ContactUs from "./pages/ContactUs";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";
import Feedback from "./pages/Feedback";
import UserDashboard from "./pages/UserDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import AdminLogin from "./pages/AdminLogin";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState(null); // 'user' or 'admin'
  const [currentUser, setCurrentUser] = useState(null); // Store the logged-in user object
  const navigate = useNavigate();

  // Restore logged-in user from localStorage on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      const userObj = JSON.parse(savedUser);
      setCurrentUser(userObj);
      setIsLoggedIn(true);
      setRole(userObj.role.toLowerCase());
    }
  }, []);

  // Handle login
  const handleLogin = (userObj) => {
    setIsLoggedIn(true);
    setRole(userObj.role.toLowerCase());
    setCurrentUser(userObj);
    localStorage.setItem('currentUser', JSON.stringify(userObj));
  };

  // Logout and redirect to home
  const handleLogout = () => {
    setIsLoggedIn(false);
    setRole(null);
    setCurrentUser(null);
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <UserProvider>
      <ProjectProvider>
        <Navbar isLoggedIn={isLoggedIn} role={role} onLogout={handleLogout} />
        <ToastContainer />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/signin" element={<Signin onLogin={handleLogin} />} />
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/user/*" element={<UserDashboard currentUser={currentUser} />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Routes>
      </ProjectProvider>
    </UserProvider>
  );
}

// Export App wrapped in Router
export default function AppWithRouter() {
  return (
    <Router>
      <App />
    </Router>
  );
}
