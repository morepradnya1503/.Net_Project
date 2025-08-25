import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';

const ProjectContext = createContext();

export const useProjects = () => {
  const context = useContext(ProjectContext);
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return context;
};

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch user's projects from backend on mount
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const res = await api.get('/project/user', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setProjects(res.data);
      } catch (err) {
        toast.error('Failed to fetch your projects');
      }
      setLoading(false);
    };
    fetchProjects();
  }, []);

  // Add a new project via backend
  const addProject = async (newProject) => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.post('/project', newProject, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Optionally, fetch projects again or append the new one
      // Here, we fetch again to ensure consistency
      const updated = await api.get('/project/user', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(updated.data);
      toast.success('Project created successfully!');
    } catch (err) {
      toast.error('Failed to create project');
    }
  };

  // Update a project via backend
  const updateProject = async (projectId, updatedProject) => {
    try {
      const token = localStorage.getItem('token');
      await api.put(`/project/${projectId}`, updatedProject, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Refresh projects
      const res = await api.get('/project/user', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(res.data);
      toast.success('Project updated successfully!');
    } catch (err) {
      toast.error('Failed to update project');
    }
  };

  // Delete a project via backend
  const deleteProject = async (projectId) => {
    try {
      const token = localStorage.getItem('token');
      await api.delete(`/project/${projectId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Refresh projects
      const res = await api.get('/project/user', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProjects(res.data);
      toast.success('Project deleted successfully!');
    } catch (err) {
      toast.error('Failed to delete project');
    }
  };

  // Get all user's projects from state
  const getUserProjects = () => {
    return projects;
  };

  // For admin or future use: get all projects (not just user's)
  const getAllProjects = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/project', {
        headers: { Authorization: `Bearer ${token}` }
      });
      return res.data;
    } catch (err) {
      toast.error('Failed to fetch all projects');
      return [];
    }
  };

  const value = {
    projects,
    loading,
    addProject,
    updateProject,
    deleteProject,
    getUserProjects,
    getAllProjects
  };

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  );
}; 