import React from 'react'
import { ToastContainer, toast } from 'react-toastify';
const Edit = () => {
    const notify = () => toast("Wow so easy!");
  return (
    <div>
      <button onClick={notify}>Edit</button>
      <ToastContainer />
    </div>
  );
}

export default Edit
