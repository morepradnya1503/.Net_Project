import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { toast } from "react-toastify";

function AllProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/project', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(res.data);
    } catch (err) {
      toast.error("Failed to fetch all projects");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  return (
    <div className="container py-4">
      <h2 className="mb-3">All Projects</h2>
      <p>Browse all projects in the system. Each card shows the project name, technologies, description, GitHub link, creator, and creation date.</p>
      {loading ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>Loading projects...</h3>
        </div>
      ) : projects.length === 0 ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>No Projects Found</h3>
          <p>No projects are available in the system.</p>
        </div>
      ) : (
        <div className="row g-4 mt-3">
          {projects.map((project) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 p-3">
                <p className="mb-1"><strong>Project ID:</strong> {project.id}</p>
                <h5 className="mb-2 text-primary">{project.ProjectName || project.projectName || "No Name"}</h5>
                <p className="mb-1"><strong>Technologies Used:</strong> {project.TechnologiesUsed || project.technologiesUsed || "N/A"}</p>
                <p className="mb-1"><strong>Description:</strong> {project.ProjectDescription || project.projectDescription || "N/A"}</p>
                <p className="mb-1">
                  <strong>GitHub Repository:</strong>{' '}
                  <a href={project.GithubRepositoryLink || project.githubRepositoryLink || "#"} target="_blank" rel="noopener noreferrer">
                    {project.GithubRepositoryLink || project.githubRepositoryLink || "No Link"}
                  </a>
                </p>
                <p className="mb-1"><strong>Created By:</strong> {project.CreatedBy || project.createdBy || 'N/A'}</p>
                <p className="mb-1"><strong>Created At:</strong> {(project.CreatedAt || project.createdAt) ? new Date(project.CreatedAt || project.createdAt).toLocaleString() : 'N/A'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default AllProjects; 