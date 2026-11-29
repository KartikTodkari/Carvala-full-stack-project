const service = require('../services/users')
const utils = require('../utils/utilFunctions')
const jwt = require('jsonwebtoken')
const config = require('../config/configuration')
const mailer = require('../utils/mailer')

const registerUser = async (request, response) => {
  const { firstName, lastName, email, password, phone } = request.body

  const result = await service.registerUser(firstName, lastName, email, password, phone)
  if (result) {
    // send welcome email to the user
    // await mailer.sendEmail(
    //   email,
    //   'Welcome to Carwala',
    //   `
    //   <div>
    //     <h1>Welcome to our website!</h1>
    //     <p>Hello</p>
    //     <p>We're excited to have you on board! Here's a quick introduction to what we can do:</p>
    //     <ul>
    //       <li>Get started with our services</li>
    //       <li>Explore our features and benefits</li>
    //       <li>Contact us for more information</li>
    //     </ul>
    //   </div>
    //   `,
    // )

    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('error while registering user'))
  }
}

const loginUser = async (request, response) => {
  const { email, password } = request.body
  const result = await service.loginUser(email, password)
  if (result) {
    // destructure the user object
    const { id, firstName, lastName, email, phone } = result

    // create a payload
    const payload = {
      id,
      email,
    }

    // create the token
    const token = jwt.sign(payload, config.secretUser)
    response.send(
      utils.createSuccess({
        email,
        firstName,
        lastName,
        phone,
        token,
      }),
    )
  } else {
    response.send(utils.createError('user does not exist'))
  }
}

const getProfile = async (request, response) => {
  // get the user id from request which was added by the middleware
  const id = request['userId']

  const result = await service.getProfile(id)
  if (result) {
    response.send(utils.createSuccess(result))
  } else {
    response.send(utils.createError('user does not exist'))
  }
}

module.exports = {
  registerUser,
  loginUser,
  getProfile,
}
