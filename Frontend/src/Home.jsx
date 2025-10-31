import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import axios from "axios"
import { Drawer, TextField, Button, Box, Typography } from '@mui/material';
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { NavLink } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';

const Home = () => {
const [users, setUsers] = useState([]);
const [drawerOpen, setDrawerOpen] = useState(false);
const [formData, setFormData] = useState({ name: '', email: '', phone: '' });
const [isEditing, setIsEditing] = useState(false);
const [editingId, setEditingId] = useState(null);

  useEffect(() => {
 const fetchUsers = async () => {
   try {
     const res = await axios.get("http://localhost:5000/users");
     setUsers(res.data);
   } catch (error) {
     console.error("Error fetching users:", error);
   }
 };
fetchUsers();
  }, [])

    const [open, setOpen] =useState(false);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClosee = () => {
    setOpen(false);
  };

  const handleinputs = () => {
    setDrawerOpen(true)
  }

  const handleClose = () => {
    setDrawerOpen(false)
    setFormData({ name: '', email: '', phone: '' })
    setIsEditing(false)
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (isEditing) {
        await axios.put(`http://localhost:5000/updateusers/${editingId}`, formData)
        toast.success('User updated successfully!')
      } else {
        await axios.post('http://localhost:5000/addusers', formData)
        toast.success('User added successfully!')
      }
      const res = await axios.get('http://localhost:5000/users')
      setUsers(res.data)
      handleClose()
    } catch (error) {
      console.error('Error saving user:', error)
      toast.error('Error saving user!')
    }
  }

  const edituser = async (id) => {
    try {
      const res = await axios.get(`http://localhost:5000/users/${id}`);
      setFormData(res.data);
      setIsEditing(true);
      setEditingId(id);
      setDrawerOpen(true);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  const deleteuser=async(id)=>{
    try {
      await axios.delete(`http://localhost:5000/deleteuser/${id}`);
      const res = await axios.get("http://localhost:5000/users");
      setUsers(res.data)
      setOpen(false);
      toast.success('User deleted successfully!')
    } catch (error) {
      console.error('Error deleting user:', error)
      toast.error('Error deleting user!')
    }
  }

  return (
    <div className="flex justify-center items-center  w-300 ">
      <div className=" flex flex-col gap-4 my-4 p-4 border rounded-[10px]">
        <h1 className="font-bold text-[25px] flex justify-center ">
          User Details Table
        </h1>

        <button
          className="w-[120px] bg-[#ffd74f] p-2 rounded-[10px]  self-end cursor-pointer "
          onClick={handleinputs}
        >
          + Add User
        </button>

        <table border="1" className="w-full text-center border-collapse">
          <thead>
            <tr>
              <th className="border border-gray-300 p-2">Name</th>
              <th className="border border-gray-300 p-2">Email</th>
              <th className="border border-gray-300 p-2">Phone</th>
              <th className=" w-40 border border-gray-300 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length > 0 ? (
              users.map((user) => (
                <tr key={user._id}>
                  <td className="border border-gray-300 p-2">{user.name}</td>
                  <td className="border border-gray-300 p-2">{user.email}</td>
                  <td className="border border-gray-300 p-2">{user.phone}</td>
                  <td className="border border-gray-300 p-2 flex flex-row gap-2 justify-center">
                    <button
                      className="bg-blue-500 text-white px-2 py-1 rounded cursor-pointer"
                      onClick={() => edituser(user._id)}
                    >
                      Edit
                    </button>
                    <Button
                      variant="contained"
                      className="!bg-red-500 hover:!bg-red-600 !text-white"
                      onClick={handleClickOpen}
                    >
                      Delete
                    </Button>
                    <Dialog
                      open={open}
                      onClose={handleClose}
                      aria-labelledby="alert-dialog-title"
                      aria-describedby="alert-dialog-description"
                    >
                      <DialogTitle id="alert-dialog-title"></DialogTitle>
                      <DialogContent>
                        <DialogContentText id="alert-dialog-description">
                          You want to delete the User From the DataBase?
                        </DialogContentText>
                      </DialogContent>
                      <DialogActions>
                        <Button onClick={handleClosee}>No</Button>
                        <Button onClick={() => deleteuser(user._id)} autoFocus>
                          Yes
                        </Button>
                      </DialogActions>
                    </Dialog>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-gray-500 p-2">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <Drawer anchor="right" open={drawerOpen} onClose={handleClose}>
        <Box sx={{ width: 300, p: 3 }}>
          <Typography variant="h6" mb={2}>
            {isEditing ? "Edit User" : "Add New User"}
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="Name"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              margin="normal"
              required
            />
            <TextField
              fullWidth
              label="Phone"
              type="number"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              margin="normal"
              required
            />
            <Box sx={{ mt: 2, display: "flex", gap: 1 }}>
              <Button type="submit" variant="contained" color="primary">
                {isEditing ? "Update User" : "Add User"}
              </Button>
              <Button onClick={handleClose} variant="outlined">
                Cancel
              </Button>
            </Box>
          </form>
        </Box>
      </Drawer>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </div>
  );
}

export default Home