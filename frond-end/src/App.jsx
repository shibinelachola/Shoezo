import React from 'react';
import Login from './Pages/Login';
import Register from './Pages/Register';
import { Route, Routes } from 'react-router-dom';
import AdminDashboard from './Pages/AdminDashboard';
import Landing from './Pages/Landing';

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />}></Route>
        <Route path="/register" element={<Register />}></Route>
        <Route path="/admin" element={<AdminDashboard />}></Route>
        <Route path="/landing" element={<Landing />}></Route>
      </Routes>
    </>
  );
}

export default App;
