import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import AdminDashboard from "./components/Admin/AdminDashboard";
import Login from "./components/Login/Login";
import UserDashboard from "./components/User/UserDashboard";
import Navbar from "./components/Navbar/Navbar";
import Register from "./components/Register/Register";
import CustomAlert from "./alert/CustomAlert";
import MyVehicle from "./components/User/MyVehicle";
import MyRecord from "./components/User/MyRecord";
import MyProfile from "./components/User/MyProfile";
import UserProfile from "./components/Admin/UserProfile";
import ParkingLot from "./components/Admin/ParkingLot";
import Report from "./components/Admin/Report";
import CarIn from "./CarIn";
import CarOut from "./CarOut";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/adminDashboard" element={<AdminDashboard />} />
        <Route path="/userDashboard" element={<UserDashboard />} />
        <Route path="/register" element={<Register />} />
        <Route path="/alert" element={<CustomAlert />} />
        <Route path="/myVehicle" element={<MyVehicle />} />
        <Route path="/myRecord" element={<MyRecord />} />
        <Route path="/myProfile" element={<MyProfile />} />
        <Route path="/userProfile" element={<UserProfile />} />
        <Route path="/parkingLot" element={<ParkingLot />} />
        <Route path="/report" element={<Report />} />
        <Route path="/carIn" element={<CarIn />} />
        <Route path="/carOut" element={<CarOut />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
