import React from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import Cars from './pages/Cars'
import { createContext, useState } from 'react'
import AddCar from './pages/AddCar'
import { ToastContainer } from 'react-toastify'
import UploadCarImage from './pages/UploadCarImage'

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
            path='/home'
            element={user ? <Home /> : <Navigate to='/login' />}>
            <Route
              path='cars'
              element={<Cars />}
            />
            <Route
              path='add-car'
              element={<AddCar />}
            />
            <Route
              path='upload-car-image'
              element={<UploadCarImage />}
            />
          </Route>
        </Routes>
      </AuthContext.Provider>

      <ToastContainer />
    </div>
  )
}

export default App
