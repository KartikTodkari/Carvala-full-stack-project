const db = require('../config/db')

const createCar = async (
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
) => {
  const statement = `insert into car (model, brandId, price, fuelType, 
    mileage, engineType, transmissionType, power, color, dimensions,
    weight, storage, bodyType, seatingCapacity, safetyRatings, airbags) 
    values (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)`

  const [result] = await db.execute(statement, [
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
  ])

  return result
}

const addCarImage = async (carId, imageName, isProfileImage) => {
  const statement = `insert into carImages (carId, imageName, isProfileImage) values (?, ?, ?)`
  const [result] = await db.execute(statement, [carId, imageName, isProfileImage])
  return result
}

const getAllCarsForAdmin = async () => {
  const statement = `select id, model, brandId, price, fuelType, 
    mileage, engineType, transmissionType, power, color, dimensions,
    weight, storage, bodyType, seatingCapacity, safetyRatings, airbags from car where isActive = 1`
  const [result] = await db.query(statement, [])
  return result
}

const getAllCarsForUser = async () => {
  const statement = `select 
    carImages.imageName, car.id, car.model, car.price, brand.name as brandName
    from car
    left join carImages on carImages.carId = car.id
    left join brand on brand.id = car.brandId
    where car.brandId = brand.id`

  const [result] = await db.query(statement, [])
  return result
}

const getCarDetails = async (id) => {
  const statement = `select carImages.imageName, model, car.id, brandId, price, fuelType, 
    mileage, engineType, transmissionType, power, color, dimensions,
    weight, storage, bodyType, seatingCapacity, safetyRatings, airbags, description
    from car
    left join carImages on carImages.carId = car.id and carImages.isProfileImage = 1
    where car.isActive = 1 and car.id = ?`

  const [result] = await db.query(statement, [id])
  return result
}

module.exports = {
  createCar,
  addCarImage,
  getAllCarsForAdmin,
  getAllCarsForUser,
  getCarDetails,
}
