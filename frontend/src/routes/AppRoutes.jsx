import React from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Auth from '../pages/auth/Auth.jsx'
import Dashboard from '../pages/Dashboard/Dashboard.jsx'

const Approutes = () => {
  return (
    <Routes>
        <Route path='/' element={<Navigate to='/auth' />} />
        <Route path="/auth" element={<Auth />} />
        <Route path='/dashboard' element={<Dashboard /> } />
    </Routes>
  )
}

export default Approutes