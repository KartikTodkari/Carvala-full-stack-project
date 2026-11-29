import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

function Home() {
  return (
    <div>
      <Navbar />
      <div>
        <Outlet />
      </div>
      {/* <footer>Copyright 2026 sunbeam</footer> */}
    </div>
  )
}

export default Home
