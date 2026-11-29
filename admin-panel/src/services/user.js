import axios from 'axios'
import { config } from './config'

export async function login(email, password) {
  // prepare body
  const body = {
    email,
    password,
  }

  // sending the POST request
  const response = await axios.post(`${config.baseUrl}/admin-user/login`, body)

  // get the response body
  return response.data
}

export async function register(firstName, lastName, email, password, phone) {
  // prepare the body
  const body = {
    firstName,
    lastName,
    email,
    password,
    phone,
  }

  // send post request
  const response = await axios.post(`${config.baseUrl}/user/register`, body)

  // get the response body
  return response.data
}
