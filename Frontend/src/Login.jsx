import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = ({ setAuthorized }) => {
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });

  const [isSignup, setIsSignup] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLoginSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:5000/login",
        credentials
      );
      if (response.data.message === "Login successful") {
      
         
            const token = "fake-jwt-token";
            localStorage.setItem("auth", token);
            setAuthorized(true);
            navigate("/home", { replace: true });

      }
    } catch (error) {
      console.log(error.response.data.message);
      setError(error.response.data.message);
      
    }
  };

  const handleSignupSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      await axios.post("http://localhost:5000/signup", signupData);
      alert("Signup successful! Please login.");
      setIsSignup(false);
      setSignupData({ name: "", email: "", password: "", phone: "" });
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError('Signup failed. Please try again.');
      }
      console.log(error);
    }
  };

  return (
    <div className="flex justify-center items-center w-370 h-206">
      <div className="bg-white p-8 rounded w-96">
        <h2 className="text-2xl font-bold text-center mb-6">
          {isSignup ? "Sign up " : "Login "}
        </h2>

        {!isSignup ? (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            <input
              type="email"
              placeholder="Email"
              value={credentials.email}
              onChange={(e) =>
                setCredentials({ ...credentials, email: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              
            />
            <input
              type="password"
              placeholder="Password"
              value={credentials.password}
              onChange={(e) =>
                setCredentials({ ...credentials, password: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              
            />
            <button
              type="submit"
              className="w-full bg-blue-500 text-white p-3 rounded-md hover:bg-blue-600 transition duration-200 disabled:bg-blue-300"
            >
              Login Now
            </button>
            <p className="text-center text-gray-600 mt-4">
              Don't have an account?
              <button
                type="button"
                onClick={() => setIsSignup(true)}
                className="text-blue-500 hover:underline ml-1"
              >
                Sign Up
              </button>
            </p>
          </form>
        ) : (
          <form onSubmit={handleSignupSubmit} className="space-y-4">
            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}
            <input
              type="text"
              placeholder="Name"
              value={signupData.name}
              onChange={(e) =>
                setSignupData({ ...signupData, name: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            
            />
            <input
              type="email"
              placeholder="Email"
              value={signupData.email}
              onChange={(e) =>
                setSignupData({ ...signupData, email: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
             
            />
            <input
              type="password"
              placeholder="Password (min 6 characters)"
              value={signupData.password}
              onChange={(e) =>
                setSignupData({ ...signupData, password: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
             
            />
            <input
              type="number"
              placeholder="Phone"
              value={signupData.phone}
              onChange={(e) =>
                setSignupData({ ...signupData, phone: e.target.value })
              }
              className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
             
            />
            <button
              type="submit"
              className="w-full bg-green-500 text-white p-3 rounded-md hover:bg-green-600 transition duration-200 disabled:bg-green-300"
            >
              Sign Up
            </button>
            <p className="text-center text-gray-600 mt-4">
              Already have an account?
              <button
                type="button"
                onClick={() => setIsSignup(false)}
                className="text-blue-500 hover:underline ml-1"
              >
                Login
              </button>
            </p>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;