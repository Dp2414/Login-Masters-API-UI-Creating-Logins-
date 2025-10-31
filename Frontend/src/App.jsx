import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useEffect, useState } from "react";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Home from "./Home";
import About from "./About";
import Services from "./Services";
import Contact from "./Contact";
import Login from "./Login";

export default function App() {
  const [authorized, setAuthorized] = useState(() => {
  
    return localStorage.getItem("auth");
  });

 

  return (
    <Router>
      {authorized && <Header />}
      <div className="flex bg-white">
        {authorized && <Sidebar setAuthorized={setAuthorized} />}
        <div className={authorized ? "pl-20" : ""}>
          <Routes>
            {/* redirect root based on auth */}
            <Route
              path="/"
              element={
                <Navigate to={authorized ? "/home" : "/login"} replace />
              }
            />

       
            <Route
              path="/login"
              element={
                authorized ? (
                  <Navigate to="/home" replace />
                ) : (
                  <Login setAuthorized={setAuthorized} />
                )
              }
            />

            {/* protected routes */}
            <Route
              path="/home"
              element={authorized ? <Home /> : <Navigate to="/login" replace />}
            />
            <Route
              path="/about"
              element={
                authorized ? <About /> : <Navigate to="/login" replace />
              }
            />
            <Route
              path="/services"
              element={
                authorized ? <Services /> : <Navigate to="/login" replace />
              }
            />
            <Route
              path="/contact"
              element={
                authorized ? <Contact /> : <Navigate to="/login" replace />
              }
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}
