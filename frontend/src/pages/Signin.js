import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import api from '../services/api';

function Signin({ onLogin }) {
  const [role, setRole] = useState("user");
  const [form, setForm] = useState({ username: '', password: '' });
  const navigate = useNavigate();

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleRoleChange = e => setRole(e.target.value);

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', form);
      const { token, user } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      toast.success("Login successful!");
      if (onLogin) onLogin(user);
      if (user.role === "User") {
        navigate('/user');
      } else if (user.role === "Admin") {
        navigate('/admin');
      } else {
        toast.error("Unknown user role. Please contact support.");
      }
    } catch (err) {
      if (err.response && err.response.data) {
        toast.error(err.response.data);
      } else {
        toast.error("Login failed. Please try again.");
      }
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="card shadow p-4" style={{ maxWidth: 400, width: '100%', borderRadius: '1.5rem' }}>
        <h2 className="text-center mb-4">Sign In</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold me-3">Role:</label>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="radio" value="user" checked={role === "user"} onChange={handleRoleChange} id="roleUser" />
              <label className="form-check-label" htmlFor="roleUser">User</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="radio" value="admin" checked={role === "admin"} onChange={handleRoleChange} id="roleAdmin" />
              <label className="form-check-label" htmlFor="roleAdmin">Admin</label>
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Username *</label>
            <input name="username" placeholder="Username" required value={form.username} onChange={handleChange} className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Password *</label>
            <input name="password" type="password" placeholder="Password" required value={form.password} onChange={handleChange} className="form-control" />
          </div>
          <button type="submit" className="btn w-100 mt-2" style={{ background: '#a2d9ce', border: 'none', color: '#222' }}>Sign In</button>
        </form>
        {role === "user" && <p className="text-center mt-3 mb-0">Don't have an account? <a href="/signup">Sign Up</a></p>}
        {role === "admin" && (
          <div className="mt-3 p-3 bg-light rounded-3">
            <p className="mb-1" style={{ fontSize: '0.9rem', color: '#666' }}>
              <strong>Admin Login:</strong> Use username "admin" to login as administrator.
            </p>
            <p className="mb-0" style={{ fontSize: '0.8rem', color: '#999' }}>
              If login fails, check the browser console for available users.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Signin; 