import React, { useEffect, useState } from "react";
import { useProjects } from "../../context/ProjectContext";
import { Link, useNavigate } from "react-router-dom";

function AdminHome() {
  const { getAllProjects } = useProjects();
  const [allProjects, setAllProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchProjects() {
      const projects = await getAllProjects();
      setAllProjects(projects || []);
    }
    fetchProjects();
  }, [getAllProjects]);

  // Sort projects by id (most recent first)
  const sortedProjects = [...allProjects].sort((a, b) => b.id - a.id);
  const recentProjects = sortedProjects.slice(0, 3);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('currentUser');
    navigate('/');
  };

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h1 className="fw-bold">Admin Dashboard</h1>
        <p>Welcome, Administrator! Manage users and projects from here.</p>
        <button onClick={handleLogout} style={{marginTop: '1rem', background: '#d32f2f', color: 'white', border: 'none', padding: '0.5rem 1.5rem', borderRadius: '4px', fontSize: '1rem', cursor: 'pointer'}}>Logout</button>
      </div>

      {/* Statistics Cards */}
      <div className="row mb-4 justify-content-center">
        <div className="col-md-4">
          <div className="card text-center shadow-sm border-0">
            <div className="card-body">
              <h3 className="text-primary display-6 mb-2">{allProjects.length}</h3>
              <p className="fw-bold mb-1">Total Projects</p>
              <p className="text-muted mb-0" style={{ fontSize: '0.95rem' }}>Across all users</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="row mb-4 g-4 justify-content-center">
        <div className="col-md-5">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="card-title mb-2">Manage Users</h3>
              <p className="card-text">View, edit, and delete user accounts. Manage user roles and permissions.</p>
              <Link to="/admin/edit-users" className="btn btn-primary mt-2">Go to User Management</Link>
            </div>
          </div>
        </div>
        <div className="col-md-5">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="card-title mb-2">Manage Projects</h3>
              <p className="card-text">View all projects and delete inappropriate or outdated project records.</p>
              <Link to="/admin/delete-projects" className="btn btn-primary mt-2">Go to Project Management</Link>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="row justify-content-center">
        <div className="col-md-10">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body">
              <h2 className="card-title mb-4">Recent Projects</h2>
              {recentProjects.length === 0 ? (
                <div className="text-center">
                  <h4>No Projects Yet</h4>
                  <p>No projects have been created yet.</p>
                </div>
              ) : (
                recentProjects.map((project) => (
                  <div key={project.id} className="mb-3 pb-3 border-bottom">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h5 className="mb-1 text-primary">{project.ProjectName || project.name || project.projectName || "No Name"}</h5>
                        <p className="mb-0 text-muted" style={{ fontSize: '0.95rem' }}>
                          By: {project.CreatedBy || project.createdBy || "N/A"} | Technologies: {project.TechnologiesUsed || project.technologies || project.technologiesUsed || "N/A"}
                        </p>
                      </div>
                      <span className="badge bg-info text-dark fs-6">ID: {project.id}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminHome; 