import React, { useEffect } from "react";

function UserContact() {
  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">Contact Us</h2>
      <div className="row justify-content-center g-4">
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0 p-4">
            <h3 className="mb-3">Address</h3>
            <p><strong>Find My Project Headquarters</strong></p>
            <p>123 Main Street<br />Tech District<br />City, State 12345<br />Country</p>
            <p><strong>Phone:</strong> +1 (555) 123-4567</p>
            <p><strong>Email:</strong> info@findmyproject.com</p>
          </div>
        </div>
        <div className="col-md-6">
          <div className="card h-100 shadow-sm border-0 p-4">
            <h3 className="mb-3">Location</h3>
            <p>We are located in the heart of the technology district, easily accessible by public transportation and major highways.</p>
            <div style={{ background: '#f0f0f0', height: '200px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '1rem' }}>
              <p style={{ color: '#666', textAlign: 'center' }}>
                📍 Interactive Map<br />
                (Map integration coming soon)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserContact; 