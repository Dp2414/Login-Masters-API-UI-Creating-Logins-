import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom';
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

const Sidebar = ({ setAuthorized }) => {
   const [open, setOpen] = React.useState(false);

   const handleClickOpen = () => {
     setOpen(true);
   };

   const handleClose = () => {
     setOpen(false);
   };
  const navigate = useNavigate();

  const handleLogout = () => {
    setAuthorized(false);
    navigate('/login');
  };
  // eb9f11;
  return (
    <div className="w-64 h-[90vh] bg-[#6082B6] text-white shadow-2xl">
      <div className="p-6 border-b border-slate-700">
        <h2 className="text-xl font-bold text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Admin Panel
        </h2>
      </div>

      <nav className="mt-6">
        <div className="space-y-2 px-4">
          <NavLink
            to="/home"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-black ${
                isActive
                  ? "bg-[#ffd74f]  shadow-lg"
                  : "hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            <span className="text-xl mr-3">🏠</span>
            <span className="font-medium">Home</span>
          </NavLink>

          <NavLink
            to="/about"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-black ${
                isActive
                  ? "bg-[#ffd74f]  shadow-lg"
                  : "hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            <span className="text-xl mr-3">ℹ️</span>
            <span className="font-medium">About</span>
          </NavLink>

          <NavLink
            to="/services"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-black ${
                isActive
                  ? "bg-[#ffd74f]  shadow-lg"
                  : "hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            <span className="text-xl mr-3">⚙️</span>
            <span className="font-medium">Services</span>
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `flex items-center px-4 py-3 rounded-lg transition-all duration-200 text-black ${
                isActive
                  ? "bg-[#ffd74f]  shadow-lg"
                  : "hover:bg-slate-700 hover:text-white"
              }`
            }
          >
            <span className="text-xl mr-3">📞</span>
            <span className="font-medium">Contact</span>
          </NavLink>
        </div>
      </nav>

      <div className="absolute bottom-0 p-4 border-t border-slate-700">
        <div className="flex items-center justify-center  bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors duration-200">
          <Button
            color="white"
            onClick={handleClickOpen}
            sx={{ px: 4, py: 2, width: 225 }}
          >
            <span className="mr-2">🚪</span>
            <span className="font-medium">Logout</span>
          </Button>
          <Dialog
            open={open}
            onClose={handleClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
          >
            {/* <DialogTitle id="alert-dialog-title">
              {"Use Google's location service?"}
            </DialogTitle> */}
            <DialogContent sx={{ width: 500 }}>
              <DialogContentText id="alert-dialog-description">
                Do You Want To Logout
              </DialogContentText>
            </DialogContent>
            <DialogActions>
              <Button onClick={handleClose}>No</Button>
              <Button onClick={handleLogout} autoFocus>
                Yes
              </Button>
            </DialogActions>
          </Dialog>
        </div>
      </div>
    </div>
  );
};

export default Sidebar
