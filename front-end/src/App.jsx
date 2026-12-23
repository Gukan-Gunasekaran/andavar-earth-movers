import { useState } from "react";
import Header from "./componenets/Header";
import { Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Home from "./componenets/Home";
import Booking from "./componenets/Booking";
import "./App.css";
import ScrollTop from "./componenets/ScrollTop";
import Modify from "./componenets/admin/Modify";
import Settings from "./componenets/admin/Settings";
import Edit from "./componenets/Edit";

import Dashboard from "./componenets/admin/DashBoard";

import Login from "./componenets/authentication/Login";

import Chat from "./componenets/ai/Chat";
import { AuthProvider } from "./context/AuthContex";
import Signup from "./componenets/authentication/Signup";
import AddVehicle from "./componenets/admin/AddVehicle";
function App() {
  return (
    <div>
      <AuthProvider>
        <BrowserRouter>
          <ScrollTop />
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="dashboard/edit" element={<Edit />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup/>}/>
            <Route path="/chat" element={<Chat />} />
            <Route path="/addVehicle" element={<AddVehicle/>}/>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}

export default App;
