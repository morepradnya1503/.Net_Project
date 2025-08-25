import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import { toast } from "react-toastify";

function AdminLogin() {
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      const { token, user } = res.data;
      if (user.role !== "Admin" || user.username !== "admin") {
        toast.error("Only the admin user can login here.");
        return;
      }
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      toast.success("Admin login successful!");
      navigate('/admin');
    } catch (err) {
      toast.error("Invalid admin credentials.");
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="card shadow p-4" style={{ maxWidth: 400, width: '100%', borderRadius: '1.5rem' }}>
        <h2 className="text-center mb-4">Admin Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Username *</label>
            <input name="username" placeholder="Username" required value={form.username} onChange={handleChange} className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Password *</label>
            <input name="password" type="password" placeholder="Password" required value={form.password} onChange={handleChange} className="form-control" />
          </div>
          <button type="submit" className="btn w-100 mt-2" style={{ background: '#a2d9ce', border: 'none', color: '#222' }}>Login as Admin</button>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin; 