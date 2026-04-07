import React from 'react'
import { Route, Routes } from 'react-router'
import Auth from '../pages/auth/Auth.jsx'

const Approutes = () => {
  return (
    <Routes>
        {/* <Route path='/' element={} /> */}
        <Route path="/auth" element={<Auth />} />
    </Routes>
  )
}

export default Approutes