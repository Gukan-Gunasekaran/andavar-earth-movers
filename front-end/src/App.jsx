import { useState } from 'react';
import Header from './componenets/Header';
import {Router,Routes,Route, BrowserRouter} from 'react-router-dom';
import Home from './componenets/Home';
import Booking from './componenets/Booking';
import "./App.css";
import ScrollTop from './componenets/ScrollTop';
import Modify from './componenets/admin/Modify';
import Settings from './componenets/admin/settings';
import Edit from './componenets/Edit';

import Dashboard from './componenets/admin/DashBoard';

import Login from './componenets/authentication/Login';

function App() {

  return (
   <div>
    <BrowserRouter>
    <ScrollTop/>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/booking' element={<Booking/>}/>
      <Route path="dashboard/edit" element={<Edit/>}/>
      <Route path="dashboard/modify" element={<Modify/>}/>
      <Route path="dashboard/settings" element={<Settings/>}/>
      <Route path="/login" element={<Login/>}/>
    </Routes>
    </BrowserRouter>
   
   </div>
  )
}

export default App
