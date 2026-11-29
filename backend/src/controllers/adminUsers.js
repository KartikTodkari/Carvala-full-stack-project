const service = require('../services/adminUsers')
const utils = require('../utils/utilFunctions')
const jwt = require('jsonwebtoken')
const config = require('../config/configuration')

const registerAdminUser = async (request, response) => {
  const { firstName, lastName, email, password, phone } = request.body

  const result = await service.registerAdminUser(firstName, lastName, email, password, phone)
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error while registering admin user'))
  }
}

const loginAdminUser = async (request, response) => {
  const { email, password } = request.body

  const result = await service.loginAdminUser(email, password)
  if (!result) {
    response.send(utils.createError('user does not exist'))
  } else {
    // object destructure
    const { id, firstName, lastName, email, phone } = result

    // create a payload for generating the token
    const payload = {
      id,
      email,
    }

    // generate the token
    const token = jwt.sign(payload, config.secretAdmin)

    // send the user details along with the token
    response.send(
      utils.createSuccess({
        email,
        firstName,
        lastName,
        phone,
        token,
      }),
    )
  }
}

const getAdminUserProfile = async (request, response) => {
  // get the userId from request which was added by the middleware
  const id = request['userId']
  const result = await service.getAdminUserProfile(id)
  if (!result) {
    response.send(utils.createError('user does not exist'))
  } else {
    response.send(utils.createSuccess(result))
  }
}

module.exports = {
  registerAdminUser,
  loginAdminUser,
  getAdminUserProfile,
}
