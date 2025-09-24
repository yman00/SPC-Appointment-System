import { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import AppointmentCalendar from './pages/AppointmentCalendar'
import Layout from './layout/Layout';
import Tablepage from './pages/Appointments';
import ClientPage from './pages/ClientPage';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import PageNotFound from './pages/404';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="" element={<Login/>}/>
        <Route path="setAppointment" element={<ClientPage/>}/>
        <Route path="/" element={<Layout/>}>
          {/* <Route path="dashboard" element={<Dashboard/>}/> */}
          <Route path="calendar" element={<AppointmentCalendar/>}/>
          <Route path="appointments" element={<Tablepage/>}/>
        </Route>
      <Route path="*" element={<PageNotFound/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App