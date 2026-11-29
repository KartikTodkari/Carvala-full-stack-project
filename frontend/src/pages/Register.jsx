import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { register } from '../services/user'

function Register() {
  // create state member to get user input
  const [user, setUser] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
  })

  // get navigation object
  const navigate = useNavigate()

  const onBack = () => {
    navigate(-1)
  }

  const onRegister = async () => {
    // destructure the user object to get all the properties
    const { firstName, lastName, email, password, confirmPassword, phone } = user

    if (firstName.length == 0) {
      toast.error('please enter first name')
    } else if (lastName.length == 0) {
      toast.error('please enter last name')
    } else if (email.length == 0) {
      toast.error('please enter email')
    } else if (password.length == 0) {
      toast.error('please enter password')
    } else if (confirmPassword.length == 0) {
      toast.error('please confirm the password')
    } else if (password != confirmPassword) {
      toast.error('password does not match')
    } else if (phone.length == 0) {
      toast.error('please enter phone number')
    } else {
      // call the register API
      const response = await register(firstName, lastName, email, password, phone)
      if (response['status'] == 'success') {
        toast.success('Successfully registered user')
        // go back to the previous screen
        navigate(-1)
      }
    }
  }

  return (
    <div className='container'>
      <h2 className='header'>Register</h2>

      <div className='mb-3'>
        <label htmlFor=''>First Name</label>
        <input
          onChange={(e) => setUser({ ...user, firstName: e.target.value })}
          type='text'
          className='form-control'
        />
      </div>
      <div className='mb-3'>
        <label htmlFor=''>Last Name</label>
        <input
          onChange={(e) => setUser({ ...user, lastName: e.target.value })}
          type='text'
          className='form-control'
        />
      </div>
      <div className='mb-3'>
        <label htmlFor=''>Email</label>
        <input
          onChange={(e) => setUser({ ...user, email: e.target.value })}
          type='email'
          className='form-control'
        />
      </div>
      <div className='mb-3'>
        <label htmlFor=''>Password</label>
        <input
          onChange={(e) => setUser({ ...user, password: e.target.value })}
          type='password'
          className='form-control'
        />
      </div>
      <div className='mb-3'>
        <label htmlFor=''>Confirm Password</label>
        <input
          onChange={(e) => setUser({ ...user, confirmPassword: e.target.value })}
          type='password'
          className='form-control'
        />
      </div>
      <div className='mb-3'>
        <label htmlFor=''>Phone Number</label>
        <input
          onChange={(e) => setUser({ ...user, phone: e.target.value })}
          type='tel'
          className='form-control'
        />
      </div>

      <div className='mb-3'>
        <div className='mb-3'>
          Already have an account?
          <button
            onClick={onBack}
            className='btn btn-link'>
            Login here
          </button>
        </div>
        <button
          onClick={onRegister}
          className='btn btn-success'>
          Register
        </button>
      </div>
    </div>
  )
}

export default Register
