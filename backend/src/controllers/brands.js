const service = require('../services/brands')
const utils = require('../utils/utilFunctions')

const createBrand = async (request, response) => {
  const { name, description } = request.body

  const result = await service.createBrand(name, description)
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error adding brand'))
  }
}

const getAllBrands = async (request, response) => {
  const result = await service.getAllBrands()
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error getting brands'))
  }
}

module.exports = {
  createBrand,
  getAllBrands,
}
