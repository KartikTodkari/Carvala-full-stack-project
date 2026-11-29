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

export async function uploadImage(id, image) {
  // prepare body for uplaoding an image
  // note: since the image is a binary data, it can NOT be sent using a JSON object
  const body = new FormData()

  // add the image
  body.append('image', image)
  body.append('isProfileImage', 0)

  // get the token
  const token = sessionStorage.getItem('token')

  // send the POST request to upload an image
  const response = await axios.post(`${config.baseUrl}/car/upload-image/${id}`, body, {
    headers: {
      token,
    },
  })

  // send the response body
  return response.data
}

export async function addCar(
  model,
  brandId,
  price,
  fuelType,
  mileage,
  engineType,
  transmissionType,
  power,
  color,
  dimensions,
  weight,
  storage,
  bodyType,
  seatingCapacity,
  safetyRatings,
  airbags,
) {
  // prepare the body
  const body = {
    model,
    brandId,
    price,
    fuelType,
    mileage,
    engineType,
    transmissionType,
    power,
    color,
    dimensions,
    weight,
    storage,
    bodyType,
    seatingCapacity,
    safetyRatings,
    airbags,
  }

  // get the token
  const token = sessionStorage.getItem('token')

  // send POST request to add car
  const response = await axios.post(`${config.baseUrl}/car`, body, {
    headers: {
      token,
    },
  })

  // send the response body
  return response.data
}
