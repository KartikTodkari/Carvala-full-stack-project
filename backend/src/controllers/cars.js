const utils = require('../utils/utilFunctions')
const service = require('../services/cars')

const createCar = async (request, response) => {
  const {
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
  } = request.body

  const result = await service.createCar(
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
  )
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error while adding car'))
  }
}

const addCarImage = async (request, response) => {
  const { id } = request.params
  const { isProfileImage } = request.body
  const fileName = request.file.filename
  const result = await service.addCarImage(id, fileName, isProfileImage)
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error while uploading image for car'))
  }
}

const getAllCarsForAdmin = async (request, response) => {
  const result = await service.getAllCarsForAdmin()
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error while loading cars'))
  }
}

const getAllCarsForUsers = async (request, response) => {
  const result = await service.getAllCarsForUser()
  console.log(`result: `, result)
  if (result) {
    const cars = []
    for (const car of result) {
      // check if the car is already added to the cars array
      console.log(cars.findIndex((item) => item.id == car.id))
      if (cars.findIndex((item) => item.id == car.id) == -1) {
        // add the car to the array
        cars.push(car)
      }
    }
    response.send(utils.createSuccess(cars))
  } else {
    response.send(utils.createError('error while loading cars'))
  }
}

const getCarDetails = async (request, response) => {
  const { id } = request.params
  const result = await service.getCarDetails(id)
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error while loading car details'))
  }
}

module.exports = {
  createCar,
  addCarImage,
  getAllCarsForUsers,
  getAllCarsForAdmin,
  getCarDetails,
}
