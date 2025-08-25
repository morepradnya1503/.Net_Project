import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import api from '../services/api';

function Signup() {
  const [form, setForm] = useState({ name: '', username: '', password: '', email: '', contactNo: '', role: 'User' });
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});

  useEffect(() => {
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleRoleChange = e => {
    if (e.target.value === "Admin") {
      navigate('/admin-login');
    } else {
      setForm({ ...form, role: e.target.value });
    }
  };

  const validate = () => {
    const errs = {};
    // Name: only spaces, uppercase, lowercase
    if (!/^[A-Za-z ]+$/.test(form.name)) {
      errs.name = 'Name can only contain letters and spaces.';
    }
    // Username: only lowercase and digits
    if (!/^[a-z0-9]+$/.test(form.username)) {
      errs.username = 'Username can only contain lowercase letters and digits.';
    }
    // Contact: starts with 6-9, 10 digits
    if (!/^[6-9][0-9]{9}$/.test(form.contactNo)) {
      errs.contactNo = 'Contact number must start with 6-9 and be 10 digits.';
    }
    // Password: min 6, upper, lower, digit, special
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/.test(form.password)) {
      errs.password = 'Password must be at least 6 characters and include uppercase, lowercase, digit, and special character.';
    }
    return errs;
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.role === "Admin") {
      navigate('/admin-login');
      return;
    }
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    try {
      await api.post('/auth/register', form);
      toast.success("Registration successful! Please sign in.");
      navigate('/signin');
    } catch (err) {
      if (err.response && err.response.data) {
        toast.error(err.response.data);
      } else {
        toast.error("Registration failed. Please try again.");
      }
    }
  };

  return (
    <div className="container d-flex justify-content-center align-items-center" style={{ minHeight: '90vh' }}>
      <div className="card shadow p-4" style={{ maxWidth: 400, width: '100%', borderRadius: '1.5rem' }}>
        <h2 className="text-center mb-4">Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-bold">Name *</label>
            <input name="name" placeholder="Name" required value={form.name} onChange={handleChange} className="form-control" />
            {errors.name && <div className="text-danger small mt-1">{errors.name}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Username *</label>
            <input name="username" placeholder="Username" required value={form.username} onChange={handleChange} className="form-control" />
            {errors.username && <div className="text-danger small mt-1">{errors.username}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Email *</label>
            <input name="email" type="email" placeholder="Email" required value={form.email} onChange={handleChange} className="form-control" />
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Contact No *</label>
            <input name="contactNo" placeholder="Contact No" required value={form.contactNo} onChange={handleChange} className="form-control" />
            {errors.contactNo && <div className="text-danger small mt-1">{errors.contactNo}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label fw-bold">Password *</label>
            <input name="password" type="password" placeholder="Password" required value={form.password} onChange={handleChange} className="form-control" />
            {errors.password && <div className="text-danger small mt-1">{errors.password}</div>}
          </div>
          <div className="mb-4">
            <label className="form-label fw-bold me-3">Role:</label>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="radio" value="User" checked={form.role === "User"} onChange={handleRoleChange} id="roleUser" />
              <label className="form-check-label" htmlFor="roleUser">User</label>
            </div>
            <div className="form-check form-check-inline">
              <input className="form-check-input" type="radio" value="Admin" checked={form.role === "Admin"} onChange={handleRoleChange} id="roleAdmin" />
              <label className="form-check-label" htmlFor="roleAdmin">Admin</label>
            </div>
          </div>
          <button type="submit" className="btn w-100 mt-2" style={{ background: '#a2d9ce', border: 'none', color: '#222' }}>Sign Up</button>
        </form>
        <p className="text-center mt-3 mb-0">Already have an account? <a href="/signin">Sign In</a></p>
      </div>
    </div>
  );
}

export default Signup; 