const express = require('express')
const controller = require('../controllers/users')
const auth = require('../middlewares/auth')

// get the router
const router = express.Router()

// add the routes
router.post('/register', controller.registerUser)
router.post('/login', controller.loginUser)

// protected API
router.get('/profile', auth.authorizeUser, controller.getProfile)

// export the router
module.exports = router
