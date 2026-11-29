const express = require('express')
const controller = require('../controllers/brands')
const auth = require('../middlewares/auth')

// get the router
const router = express.Router()

router.post('/', auth.authorizeAdmin, controller.createBrand)
router.get('/', auth.authorizeBoth, controller.getAllBrands)

// export the router
module.exports = router
