import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import AdminHome from "./admin/AdminHome";
import EditUsers from "./admin/EditUsers";
import DeleteProjects from "./admin/DeleteProjects";

function AdminDashboard() {
  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  return (
    <Routes>
      <Route path="/" element={<AdminHome />} />
      <Route path="/edit-users" element={<EditUsers />} />
      <Route path="/delete-projects" element={<DeleteProjects />} />
    </Routes>
  );
}

export default AdminDashboard; 