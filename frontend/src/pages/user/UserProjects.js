import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { toast } from "react-toastify";

function UserProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/project/user', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(res.data);
    } catch (err) {
      toast.error("Failed to fetch your projects");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-3">Your Projects</h2>
      <p>These are the projects you have created.</p>
      {loading ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>Loading projects...</h3>
        </div>
      ) : projects.length === 0 ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>No Projects Found</h3>
          <p>You have not created any projects yet.</p>
        </div>
      ) : (
        <div className="row g-4 mt-3">
          {projects.map((project) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 p-3">
                <h5 className="mb-2 text-primary">Project ID: {project.id}</h5>
                <p className="mb-1"><strong>Project Name:</strong> {project.ProjectName}</p>
                <p className="mb-1"><strong>Technologies Used:</strong> {project.TechnologiesUsed}</p>
                <p className="mb-1"><strong>Description:</strong> {project.ProjectDescription}</p>
                <p className="mb-1">
                  <strong>GitHub Repository:</strong>{' '}
                  <a href={project.GithubRepositoryLink} target="_blank" rel="noopener noreferrer">
                    {project.GithubRepositoryLink}
                  </a>
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UserProjects; 