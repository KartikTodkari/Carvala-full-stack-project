import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import { login } from '../services/user'
import { AuthContext } from '../App'

function Login() {
  // create state members to capture user inputs
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // get the setUser function from AuthContext
  const { setUser } = useContext(AuthContext)

  // get navigation object
  const navigate = useNavigate()

  const onLogin = async () => {
    if (email.length == 0) {
      toast.error('please enter email')
    } else if (password.length == 0) {
      toast.error('please enter password')
    } else {
      // send a request and get a response
      const response = await login(email, password)
      if (response['status'] == 'success') {
        toast.success('welcome to the application')

        // keep the access token for calling all the protected APIs
        const { email, firstName, lastName, phone, token } = response['data']
        sessionStorage.setItem('email', email)
        sessionStorage.setItem('firstName', firstName)
        sessionStorage.setItem('lastName', lastName)
        sessionStorage.setItem('phone', phone)
        sessionStorage.setItem('token', token)

        // update the auth context
        setUser({ email, firstName, lastName, phone })

        navigate('/home/cars')
      } else {
        toast.error('Invalid email or password')
      }
    }
  }

  return (
    <div className='container'>
      <h2 className='header'>Login</h2>
      <h4 className='header'>Welcome to Admin Panel</h4>
      <div>
        <div className='mb-3'>
          <label htmlFor=''>Email</label>
          <input
            onChange={(e) => setEmail(e.target.value)}
            type='email'
            className='form-control'
          />
        </div>
        <div className='mb-3'>
          <label htmlFor=''>Password</label>
          <input
            onChange={(e) => setPassword(e.target.value)}
            type='password'
            className='form-control'
          />
        </div>
        <div className='mb-3'>
          <div className='mb-3'>
            Don't have an account yet? <Link to='/register'>Register here.</Link>
          </div>
          <button
            onClick={onLogin}
            className='btn btn-success'>
            Login
          </button>
        </div>
      </div>
    </div>
  )
}

export default Login
