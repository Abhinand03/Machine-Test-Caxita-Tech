import React from 'react'
import Navbar from '../components/navBar/Navbar'
import { Outlet } from 'react-router-dom'

function AppLayout() {
  return (
    <div>
        <Navbar/>
        <div>
            <Outlet />
        </div>
    </div>
  )
}

export default AppLayout