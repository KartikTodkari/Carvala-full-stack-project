const express = require('express')
const auth = require('../middlewares/auth')
const controller = require('../controllers/cars')
const multer = require('multer')

// let multer know where to upload the files
const upload = multer({ dest: 'uploads/' })

// get the router
const router = express.Router()

// add the routes
router.post('/', auth.authorizeAdmin, controller.createCar)

// first check if the user is valid admin (authorizeAdmin)
// second upload the file (upload.single())
// call the route handler (controller.addCarImage)
router.post('/upload-image/:id', auth.authorizeAdmin, upload.single('image'), controller.addCarImage)

router.get('/all', auth.authorizeAdmin, controller.getAllCarsForAdmin)
router.get('/', auth.authorizeBoth, controller.getAllCarsForUsers)
router.get('/details/:id', auth.authorizeBoth, controller.getCarDetails)

// export the router
module.exports = router
