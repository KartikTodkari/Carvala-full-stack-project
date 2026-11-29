import axios from 'axios'
import { config } from './config'

export async function getBrands() {
  // get the token from session storage
  const token = sessionStorage.getItem('token')

  // send get request
  const response = await axios.get(`${config.baseUrl}/brand`, {
    headers: {
      token,
    },
  })

  // send the response body
  return response.data
}
