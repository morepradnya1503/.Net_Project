import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import UserHome from "./user/UserHome";
import UserAbout from "./user/UserAbout";
import UserContact from "./user/UserContact";
import UserProjects from "./user/UserProjects";
import CreateProject from "./user/CreateProject";
import EditProject from "./user/EditProject";
import AllProjects from "./user/AllProjects";

function UserDashboard({ currentUser }) {
  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  return (
    <Routes>
      <Route path="/" element={<UserHome />} />
      <Route path="/about" element={<UserAbout />} />
      <Route path="/contact" element={<UserContact />} />
      <Route path="/projects" element={<UserProjects />} />
      <Route path="/create" element={<CreateProject currentUser={currentUser} />} />
      <Route path="/edit" element={<EditProject />} />
      <Route path="/all-projects" element={<AllProjects />} />
    </Routes>
  );
}

export default UserDashboard; 