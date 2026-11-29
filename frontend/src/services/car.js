import axios from 'axios'
import { config } from './config'

export async function getCars() {
  // get the token
  const token = sessionStorage.getItem('token')

  // send GET request
  const response = await axios.get(`${config.baseUrl}/car`, {
    headers: {
      token,
    },
  })

  // get the response body
  return response.data
}

export async function getCarDetails(id) {
  // get the token
  const token = sessionStorage.getItem('token')

  // send the GET request to get details
  const response = await axios.get(`${config.baseUrl}/car/details/${id}`, {
    headers: {
      token,
    },
  })

  // send the response body
  return response.data
}
