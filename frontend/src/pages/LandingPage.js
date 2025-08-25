import React, { useEffect } from "react";
import Navbar from "../components/Navbar";

function LandingPage() {
  useEffect(() => {
    // Remove default body margin/padding and set background
    document.body.style.margin = '0';
    document.body.style.padding = '0';
    document.body.style.background = '#76d7c4';
    return () => {
      document.body.style.background = '';
      document.body.style.margin = '';
      document.body.style.padding = '';
    };
  }, []);

  return (
    <>
      {/* <Navbar isLoggedIn={false} role={null} /> */}
      <div style={{ minHeight: '100vh', minWidth: '100vw' }}>
        <div className="container py-5">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold">Welcome to Find My Project</h1>
            <p className="lead">Your platform to share and discover projects!</p>
            <div className="my-4">
              <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80" alt="Banner" className="img-fluid rounded shadow" style={{maxHeight: '250px', objectFit: 'cover'}} />
            </div>
          </div>
          <div className="row g-4 justify-content-center">
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <h3 className="card-title mb-3">Share Your Project</h3>
                  <p className="card-text">Easily add your project details and showcase your work to the world.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <h3 className="card-title mb-3">Discover Projects</h3>
                  <p className="card-text">Browse and get inspired by projects from other users and teams.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                  <h3 className="card-title mb-3">Connect & Collaborate</h3>
                  <p className="card-text">Find like-minded people and collaborate on exciting new ideas.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default LandingPage; 