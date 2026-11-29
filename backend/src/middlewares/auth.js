const jwt = require('jsonwebtoken')
const utils = require('../utils/utilFunctions')
const config = require('../config/configuration')

// middleware to check if token is valid
const authorizeAdmin = (request, response, next) => {
  // get the token
  const token = request.headers['token']

  // check if the token is available
  if (!token) {
    response.send(utils.createError('token is missing'))
  } else {
    try {
      // verify the token and extract the payload
      const payload = jwt.verify(token, config.secretAdmin)

      // destructure the payload to get the user id
      const { id, email } = payload

      // add the user information in the request
      request['userId'] = id
      request['email'] = email

      // call the next function
      next()
    } catch (ex) {
      response.send(utils.createError('invalid token passed'))
    }
  }
}

const authorizeUser = (request, response, next) => {
  // get the token
  const token = request.headers['token']

  // check if the token is available
  if (!token) {
    response.send(utils.createError('token is missing'))
  } else {
    try {
      // verify the token and extract the payload
      const payload = jwt.verify(token, config.secretUser)

      // destructure the payload to get the user id
      const { id, email } = payload

      // add the user information in the request
      request['userId'] = id
      request['email'] = email

      // call the next function
      next()
    } catch (ex) {
      response.send(utils.createError('invalid token passed'))
    }
  }
}

const authorizeBoth = (request, response, next) => {
  // get the token
  const token = request.headers['token']

  // check if the token is available
  if (!token) {
    response.send(utils.createError('token is missing'))
  } else {
    try {
      // verify the token and extract the payload for an admin
      const payload = jwt.verify(token, config.secretAdmin)

      // destructure the payload to get the user id
      const { id, email } = payload

      // add the user information in the request
      request['userId'] = id
      request['email'] = email

      // call the next function
      next()
    } catch (ex) {
      try {
        // verify the token and extract the payload for user
        const payload = jwt.verify(token, config.secretUser)

        // destructure the payload to get the user id
        const { id, email } = payload

        // add the user information in the request
        request['userId'] = id
        request['email'] = email

        // call the next function
        next()
      } catch (ex) {
        response.send(utils.createError('invalid token passed'))
      }
    }
  }
}

module.exports = {
  authorizeUser,
  authorizeAdmin,
  authorizeBoth,
}
