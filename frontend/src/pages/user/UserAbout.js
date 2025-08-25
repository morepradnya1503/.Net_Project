import React, { useState, useEffect } from "react";

function UserAbout() {
  const [showTeam, setShowTeam] = useState(false);

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const teamMembers = [
    {
      name: "John Doe",
      role: "Frontend Developer",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      info: "Expert in React and modern web technologies"
    },
    {
      name: "Jane Smith",
      role: "Backend Developer",
      photo: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
      info: "Specializes in ASP.NET Core and database design"
    },
    {
      name: "Mike Johnson",
      role: "UI/UX Designer",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      info: "Creates beautiful and intuitive user experiences"
    }
  ];

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-sm border-0 p-4 mb-4">
            <h2 className="text-center mb-3">About Us</h2>
            <p>To provide a platform where developers can showcase their projects, connect with others, and inspire the next generation of creators.</p>
            <p>To become the leading platform for project sharing and collaboration in the developer community worldwide.</p>
          </div>
        </div>
      </div>
      {/* If you have team members, you can add them in cards below */}
    </div>
  );
}

export default UserAbout; 