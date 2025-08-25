import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { toast } from 'react-toastify';

function DeleteProjects() {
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
      toast.error("Failed to fetch projects");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchProjects();
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleDelete = async (projectId, projectName) => {
    if (window.confirm(`Are you sure you want to delete the project "${projectName}"? This action cannot be undone.`)) {
      try {
        const token = localStorage.getItem('token');
        await api.delete(`/project/${projectId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("Project deleted successfully!");
        fetchProjects();
      } catch (err) {
        toast.error("Failed to delete project");
      }
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-3">Project Records</h2>
      <p>View all projects and delete inappropriate or outdated project records.</p>
      {loading ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>Loading projects...</h3>
        </div>
      ) : projects.length === 0 ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>No Projects Found</h3>
          <p>There are no projects in the system to display.</p>
        </div>
      ) : (
        <div className="row g-4 mt-3">
          {projects.map((project) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 p-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <div>
                    <h4 className="mb-2 text-primary">{project.ProjectName || project.projectName || 'No Name'}</h4>
                    <p className="mb-1"><strong>Created by:</strong> {project.CreatedBy || project.createdBy || 'N/A'}</p>
                    <p className="mb-1"><strong>Description:</strong> {project.ProjectDescription || project.projectDescription || 'N/A'}</p>
                    <p className="mb-1"><strong>Technologies Used:</strong> {project.TechnologiesUsed || project.technologiesUsed || project.technologies || 'N/A'}</p>
                    <p className="mb-1"><strong>GitHub:</strong> <a href={project.GithubRepositoryLink || project.githubRepositoryLink || '#'} target="_blank" rel="noopener noreferrer">{project.GithubRepositoryLink || project.githubRepositoryLink || 'No Link'}</a></p>
                  </div>
                  <span className="badge bg-info text-dark fs-6 align-self-start" style={{ borderRadius: '1rem', padding: '0.5em 1em' }}>ID: {project.id}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DeleteProjects; 