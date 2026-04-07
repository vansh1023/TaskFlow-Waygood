import React from 'react'
import { BrowserRouter } from 'react-router'
import Approutes from './routes/Approutes.jsx'
import "./style/global.scss"

const App = () => {
  return (
    <BrowserRouter>
      <Approutes />
    </BrowserRouter>
  )
}

export default App