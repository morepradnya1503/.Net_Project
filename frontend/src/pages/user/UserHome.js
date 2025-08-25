import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function UserHome() {
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  return (
    <div className="container py-4">
      <div className="text-center mb-4">
        <h1 className="fw-bold">Welcome to Find My Project</h1>
        <p>Share your projects and discover amazing work from others!</p>
        {/* Banner Section */}
        <div className="my-4 position-relative">
          <div style={{ display: 'flex', overflow: 'hidden', borderRadius: '12px', height: '250px', position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" 
              alt="Banner 1" 
              style={{width: '100%', objectFit: 'cover'}}
            />
          </div>
        </div>
        {/* Share Project Button */}
        <button 
          onClick={() => navigate('/user/create')}
          className="btn btn-primary mb-4 px-4 py-2 fw-bold"
          style={{ borderRadius: '8px', fontSize: '1.1rem' }}
        >
          Share Your Project
        </button>
      </div>
      {/* Three Info Cards */}
      <div className="row g-4 justify-content-center">
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="card-title mb-3">Share Your Project</h3>
              <p className="card-text">Easily add your project details and showcase your work to the world. Share your code, technologies used, and project description.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="card-title mb-3">Discover Projects</h3>
              <p className="card-text">Browse and get inspired by projects from other users and teams. Find new technologies and creative solutions.</p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100 shadow-sm border-0">
            <div className="card-body text-center">
              <h3 className="card-title mb-3">Connect & Collaborate</h3>
              <p className="card-text">Find like-minded people and collaborate on exciting new ideas. Build your network in the developer community.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserHome; 