import React from "react";
import { Link } from "react-router-dom";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Navbar({ isLoggedIn, role, onLogout }) {
  // isLoggedIn: boolean, role: 'user' | 'admin' | null
  return (
    <nav className={`navbar navbar-expand-lg shadow-sm mb-4 ${!isLoggedIn ? '' : 'navbar-dark bg-primary'}`} style={!isLoggedIn ? { background: '#99a3a4' } : {}}>
      <div className="container-fluid">
        <Link className="navbar-brand fw-bold text-white" to="/">Find My Project</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            {!isLoggedIn && (
              <>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/">Home</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/contact">Contact Us</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/signup">Signup</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/signin">Signin</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/feedback">Feedback</Link></li>
              </>
            )}
            {isLoggedIn && role === "user" && (
              <>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/user">Home</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/user/contact">Contact Us</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/user/all-projects">Get All Projects</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/user/create">Create Project</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/user/edit">Edit Project</Link></li>
                <li className="nav-item"><button className="btn btn-danger mx-1" onClick={onLogout}>Logout</button></li>
              </>
            )}
            {isLoggedIn && role === "admin" && (
              <>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/admin">Home</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/admin/edit-users">Edit User Details</Link></li>
                <li className="nav-item"><Link className="btn btn-outline-light mx-1" to="/admin/delete-projects">Delete Project Record</Link></li>
                <li className="nav-item"><button className="btn btn-danger mx-1" onClick={onLogout}>Logout</button></li>
              </>
            )}
          </ul>
        </div>
      </div>
      <ToastContainer />
    </nav>
  );
}

export default Navbar; 