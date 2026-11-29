const express = require('express')
const controller = require('../controllers/adminUsers')
const auth = require('../middlewares/auth')

// get the router
const router = express.Router()

// add the routes
router.post('/register', controller.registerAdminUser)
router.post('/login', controller.loginAdminUser)

// protected api which requires a token
// the second parameter of any http method is a local middleware
// first auth.authorizeUser gets called and then getAdminUserProfile will be called
router.get('/profile', auth.authorizeAdmin, controller.getAdminUserProfile)

// export the router
module.exports = router
