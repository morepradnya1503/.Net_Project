import React, { createContext, useContext, useState, useEffect } from 'react';

const UserContext = createContext();

export const useUsers = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUsers must be used within a UserProvider');
  }
  return context;
};

export const UserProvider = ({ children }) => {
  const [users, setUsers] = useState([]);

  // Load users from localStorage on component mount
  useEffect(() => {
    const savedUsers = localStorage.getItem('users');
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    } else {
      // Initialize with mock data if no saved users
      const initialUsers = [
        {
          id: 1,
          name: "John Doe",
          username: "johndoe",
          email: "john@example.com",
          contactNo: "123-456-7890",
          role: "User"
        },
        {
          id: 2,
          name: "Jane Smith",
          username: "janesmith",
          email: "jane@example.com",
          contactNo: "234-567-8901",
          role: "User"
        },
        {
          id: 3,
          name: "Mike Johnson",
          username: "mikejohnson",
          email: "mike@example.com",
          contactNo: "345-678-9012",
          role: "User"
        },
        {
          id: 4,
          name: "Admin User",
          username: "admin",
          email: "admin@example.com",
          contactNo: "456-789-0123",
          role: "Admin"
        }
      ];
      setUsers(initialUsers);
      localStorage.setItem('users', JSON.stringify(initialUsers));
    }
  }, []);

  // Save users to localStorage whenever users change
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const addUser = (newUser) => {
    const userWithId = {
      ...newUser,
      id: Date.now() // Simple ID generation
    };
    setUsers(prevUsers => [...prevUsers, userWithId]);
  };

  const updateUser = (userId, updatedUser) => {
    setUsers(prevUsers =>
      prevUsers.map(user =>
        user.id === userId ? { ...user, ...updatedUser } : user
      )
    );
  };

  const deleteUser = (userId) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
  };

  const getAllUsers = () => {
    return users;
  };

  const getUsersByRole = (role) => {
    return users.filter(user => user.role === role);
  };

  const value = {
    users,
    addUser,
    updateUser,
    deleteUser,
    getAllUsers,
    getUsersByRole
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}; 