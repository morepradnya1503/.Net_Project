import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";
import { toast } from "react-toastify";

function CreateProject({ currentUser }) {
  const [form, setForm] = useState({
    name: '',
    technologies: '',
    description: '',
    githubLink: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      // Send to backend API with correct property names
      await api.post('/project', {
        ProjectName: form.name,
        TechnologiesUsed: form.technologies,
        ProjectDescription: form.description,
        GithubRepositoryLink: form.githubLink
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("Project created successfully!");
      navigate('/user/all-projects');
    } catch (err) {
      toast.error("Failed to create project");
    }
  };

  return (
    <div className="container py-5 d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="card shadow-sm border-0 p-4" style={{ maxWidth: 500, width: '100%' }}>
        <h2 className="text-center mb-3">Create Project</h2>
        <p className="text-center">Share your amazing project with the community!</p>
        <form onSubmit={handleSubmit} className="mt-4">
          <div className="mb-3">
            <label className="form-label fw-bold">Project Name *</label>
            <input
              name="name"
              placeholder="Enter project name"
              required
              value={form.name}
              onChange={handleChange}
              className="form-control form-control-md"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Technologies Used *</label>
            <input
              name="technologies"
              placeholder="e.g., React, Node.js, MongoDB"
              required
              value={form.technologies}
              onChange={handleChange}
              className="form-control form-control-md"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Project Description *</label>
            <textarea
              name="description"
              placeholder="Describe your project, its features, and what makes it special..."
              required
              value={form.description}
              onChange={handleChange}
              rows={4}
              className="form-control form-control-md"
            />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">GitHub Repository Link *</label>
            <input
              name="githubLink"
              type="url"
              placeholder="https://github.com/username/project-name"
              required
              value={form.githubLink}
              onChange={handleChange}
              className="form-control form-control-md"
            />
          </div>
          <div className="d-flex gap-2 mt-4">
            <button type="submit" className="btn btn-success flex-fill fw-bold">Create Project</button>
            <button
              type="button"
              onClick={() => navigate('/user/projects')}
              className="btn btn-secondary flex-fill fw-bold"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateProject; 