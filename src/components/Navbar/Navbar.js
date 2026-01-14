import React from "react";
import { useLocation, Link, Navigate } from "react-router-dom";

import "./Navbar.css";

const Navbar = () => {
  const location = useLocation();

  if (location.pathname === "/" && location.pathname === "/register") {
    return null;
  }

  if (location.pathname.includes("/carIn")) {
    <Navigate to="/carIn" />;
    return null;
  }

  if (location.pathname.includes("/carOut")) {
    <Navigate to="/carOut" />;
    return null;
  }

  const role = sessionStorage.getItem("Role");
  return (
    <div>
      {(role === null && location.pathname === "/" && location.pathname === "/register")&& <Navigate to="/" />}
      <div className="topnav">
        {role === "admin" && <Link to="/adminDashboard">Home</Link>}
        {role === "user" && <Link to="/userDashboard">Home</Link>}
      

      <div className="topnav-right">
        {role === "admin" && <Link to="/userProfile">User Profile</Link>}
        {role === "user" && <Link to="/myProfile">My Profile</Link>}
        {role === "admin" && <Link to="/parkingLot">Parking Lot</Link>}
        {role === "user" && <Link to="/myVehicle">My Vehicle</Link>}

        {role === "admin" && <Link to="/report">Report</Link>}
        {role === "user" && <Link to="/myRecord">My Record</Link>}
        
        {role && (
          <Link to="/" onClick={() => sessionStorage.clear()}>
            Sign Out
          </Link>
        )}
      </div>
      </div>
    </div>
  );
};

export default Navbar;
