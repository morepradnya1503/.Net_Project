import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useProjects } from "../../context/ProjectContext";
import { toast } from 'react-toastify';

function EditProject() {
  const navigate = useNavigate();
  const location = useLocation();
  const { getUserProjects, updateProject, deleteProject, projects, loading } = useProjects();
  
  const [editingProject, setEditingProject] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    technologies: '',
    description: '',
    githubLink: ''
  });

  // Refetch projects when the route changes
  useEffect(() => {
    // If your context fetches projects on mount, you may need to expose a fetch function in context
    // For now, just rely on context's state update after add/delete
    // If you have a fetchUserProjects function in context, call it here
    // Example: fetchUserProjects();
    // Otherwise, this will re-render when context updates
  }, [location]);

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleEdit = (project) => {
    setEditingProject(project.id);
    setEditForm({
      name: project.ProjectName || project.name || project.projectName || '',
      technologies: project.TechnologiesUsed || project.technologies || project.technologiesUsed || '',
      description: project.ProjectDescription || project.description || project.projectDescription || '',
      githubLink: project.GithubRepositoryLink || project.githubLink || project.githubRepositoryLink || ''
    });
  };

  const handleSave = async (projectId) => {
    await updateProject(projectId, {
      ProjectName: editForm.name,
      TechnologiesUsed: editForm.technologies,
      ProjectDescription: editForm.description,
      GithubRepositoryLink: editForm.githubLink
    });
    setEditingProject(null);
  };

  const handleDelete = (projectId) => {
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteProject(projectId);
    }
  };

  const handleCancel = () => {
    setEditingProject(null);
  };

  const handleChange = e => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  return (
    <div className="container py-4">
      <h2 className="mb-3">Edit Your Projects</h2>
      <p>Manage and update your project details.</p>
      {projects.length === 0 ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>No Projects Yet</h3>
          <p>You haven't created any projects yet.</p>
          <button 
            onClick={() => navigate('/user/create')}
            className="btn btn-primary mt-3 px-4 py-2 fw-bold"
            style={{ borderRadius: '8px', fontSize: '1.1rem' }}
          >
            Create Your First Project
          </button>
        </div>
      ) : (
        <div className="row g-4 mt-3">
          {projects.map((project) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 p-3">
                {editingProject === project.id ? (
                  // Edit Form
                  <div>
                    <h3 className="text-primary mb-3">Editing: {project.ProjectName || project.name || project.projectName || 'No Name'}</h3>
                    <form onSubmit={(e) => { e.preventDefault(); handleSave(project.id); }}>
                      <div className="mb-2">
                        <label className="form-label fw-bold">Project Name</label>
                        <input name="name" value={editForm.name} onChange={handleChange} required className="form-control" />
                      </div>
                      <div className="mb-2">
                        <label className="form-label fw-bold">Technologies Used</label>
                        <input name="technologies" value={editForm.technologies} onChange={handleChange} required className="form-control" />
                      </div>
                      <div className="mb-2">
                        <label className="form-label fw-bold">Description</label>
                        <textarea name="description" value={editForm.description} onChange={handleChange} required className="form-control" rows={3} />
                      </div>
                      <div className="mb-2">
                        <label className="form-label fw-bold">GitHub Link</label>
                        <input name="githubLink" type="url" value={editForm.githubLink} onChange={handleChange} required className="form-control" />
                      </div>
                      <div className="d-flex gap-2 mt-2">
                        <button type="submit" className="btn btn-success flex-fill">Save Changes</button>
                        <button type="button" onClick={handleCancel} className="btn btn-secondary flex-fill">Cancel</button>
                      </div>
                    </form>
                  </div>
                ) : (
                  // Project Display
                  <div>
                    <p className="mb-1"><strong>Project ID:</strong> {project.id}</p>
                    <h5 className="mb-2 text-primary">{project.ProjectName || project.name || project.projectName || 'No Name'}</h5>
                    <p className="mb-1"><strong>Technologies Used:</strong> {project.TechnologiesUsed || project.technologies || project.technologiesUsed || 'N/A'}</p>
                    <p className="mb-1"><strong>Description:</strong> {project.ProjectDescription || project.description || project.projectDescription || 'N/A'}</p>
                    <p className="mb-1">
                      <strong>GitHub Repository:</strong>{' '}
                      <a href={project.GithubRepositoryLink || project.githubLink || project.githubRepositoryLink || '#'} target="_blank" rel="noopener noreferrer">
                        {project.GithubRepositoryLink || project.githubLink || project.githubRepositoryLink || 'No Link'}
                      </a>
                    </p>
                    <p className="mb-1"><strong>Created By:</strong> {project.CreatedBy || project.createdBy || 'N/A'}</p>
                    <p className="mb-1"><strong>Created At:</strong> {(project.CreatedAt || project.createdAt) ? new Date(project.CreatedAt || project.createdAt).toLocaleString() : 'N/A'}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EditProject; 