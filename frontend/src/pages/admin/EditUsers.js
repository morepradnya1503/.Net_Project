import React, { useEffect, useState } from "react";
import api from "../../services/api";
import { toast } from "react-toastify";

function EditUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingUser, setEditingUser] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    username: '',
    email: '',
    contactNo: '',
    role: ''
  });

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await api.get('/user', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(res.data);
    } catch (err) {
      toast.error("Failed to fetch users");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchUsers();
    document.body.style.background = '#e9f7ef';
    return () => { document.body.style.background = ''; };
  }, []);

  const handleEdit = (user) => {
    setEditingUser(user.id);
    setEditForm({
      name: user.name,
      username: user.username,
      email: user.email,
      contactNo: user.contactNo,
      role: user.role
    });
  };

  const handleSave = async (userId) => {
    try {
      const token = localStorage.getItem('token');
      await api.put(`/user/${userId}`, editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success("User updated successfully!");
      setEditingUser(null);
      fetchUsers();
    } catch (err) {
      toast.error("Failed to update user");
    }
  };

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        const token = localStorage.getItem('token');
        await api.delete(`/user/${userId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success("User deleted successfully!");
        fetchUsers();
      } catch (err) {
        toast.error("Failed to delete user");
      }
    }
  };

  const handleCancel = () => {
    setEditingUser(null);
  };

  const handleChange = e => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  return (
    <div className="container py-4">
      <h2 className="mb-3">Edit User Details</h2>
      <p>Manage user accounts, edit information, and delete users if necessary.</p>
      {loading ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>Loading users...</h3>
        </div>
      ) : users.length === 0 ? (
        <div className="card text-center mt-4 p-4 shadow-sm border-0">
          <h3>No Users Found</h3>
          <p>There are no users in the system to display.</p>
        </div>
      ) : (
        <div className="row g-4 mt-3">
          {users.map((user) => (
            <div key={user.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm border-0 p-3">
                {editingUser === user.id ? (
                  // Edit Form
                  <div>
                    <h3 className="text-primary mb-3">Editing: {user.name}</h3>
                    <form onSubmit={(e) => { e.preventDefault(); handleSave(user.id); }}>
                      <div className="row g-2 mb-2">
                        <div className="col-6">
                          <label className="form-label fw-bold">Name</label>
                          <input name="name" value={editForm.name} onChange={handleChange} required className="form-control" />
                        </div>
                        <div className="col-6">
                          <label className="form-label fw-bold">Username</label>
                          <input name="username" value={editForm.username} onChange={handleChange} required className="form-control" />
                        </div>
                      </div>
                      <div className="row g-2 mb-2">
                        <div className="col-6">
                          <label className="form-label fw-bold">Email</label>
                          <input name="email" type="email" value={editForm.email} onChange={handleChange} required className="form-control" />
                        </div>
                        <div className="col-6">
                          <label className="form-label fw-bold">Contact No</label>
                          <input name="contactNo" value={editForm.contactNo} onChange={handleChange} required className="form-control" />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label fw-bold">Role</label>
                        <select name="role" value={editForm.role} onChange={handleChange} required className="form-select">
                          <option value="User">User</option>
                          <option value="Admin">Admin</option>
                        </select>
                      </div>
                      <div className="d-flex gap-2">
                        <button type="submit" className="btn btn-success flex-fill">Save Changes</button>
                        <button type="button" onClick={handleCancel} className="btn btn-secondary flex-fill">Cancel</button>
                      </div>
                    </form>
                  </div>
                ) : (
                  // User Display
                  <div>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h4 className="mb-2 text-primary">{user.name}</h4>
                        <p className="mb-1"><strong>Username:</strong> {user.username}</p>
                        <p className="mb-1"><strong>Email:</strong> {user.email}</p>
                        <p className="mb-1"><strong>Contact:</strong> {user.contactNo}</p>
                      </div>
                      <span className={`badge ${user.role === 'Admin' ? 'bg-danger' : 'bg-info text-dark'} fs-6 align-self-start`} style={{ borderRadius: '1rem', padding: '0.5em 1em' }}>{user.role}</span>
                    </div>
                    <div className="d-flex gap-2 mt-2">
                      <button onClick={() => handleEdit(user)} className="btn btn-primary flex-fill">Edit</button>
                      <button onClick={() => handleDelete(user.id)} className="btn btn-danger flex-fill">Delete</button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default EditUsers; 