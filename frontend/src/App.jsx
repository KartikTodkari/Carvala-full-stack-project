import { Route, Routes, Navigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Cars from './pages/Cars'
import Brands from './pages/Brands'
import Dealers from './pages/Dealers'
import Orders from './pages/Orders'
import Wishlist from './pages/Wishlist'
import { createContext, useState } from 'react'
import CarDeatils from './pages/CarDeatils'

// create an empty context to share the login status
export const AuthContext = createContext(null)

function App() {
  // this user object will have a valid information only after user logs in
  const [user, setUser] = useState(null)

  return (
    <div>
      <AuthContext.Provider value={{ user, setUser }}>
        <Routes>
          <Route
            path='/'
            element={<Navigate to='/login' />}
          />
          <Route
            path='/login'
            element={<Login />}
          />
          <Route
            path='/register'
            element={<Register />}
          />

          {/* Parent component */}
          <Route
            path='/home'
            element={user ? <Home /> : <Navigate to='/login' />}>
            {/* List of child components */}
            <Route
              path='cars'
              element={<Cars />}
            />
            <Route
              path='brands'
              element={<Brands />}
            />
            <Route
              path='dealers'
              element={<Dealers />}
            />
            <Route
              path='orders'
              element={<Orders />}
            />
            <Route
              path='wishlist'
              element={<Wishlist />}
            />
            <Route
              path='car-details'
              element={<CarDeatils />}
            />
          </Route>
        </Routes>
      </AuthContext.Provider>
      <ToastContainer />
    </div>
  )
}

export default App
