const express = require('express')
const cors = require('cors')

const app = express()

// add the middleware for request body
app.use(express.json())

// apply the cors on the application
app.use(cors())

// enable static routing
// - used to send the files using the file names
app.use(express.static('./uploads'))

// import all the routers
const adminUsersRouter = require('./routes/adminUsers')
const brandsRouter = require('./routes/brands')
const carsRouter = require('./routes/cars')
const dealersRouter = require('./routes/dealers')
const ordersRouter = require('./routes/orders')
const reviewsRouter = require('./routes/reviews')
const usersRouter = require('./routes/users')
const wishlistRouter = require('./routes/wishlist')

// add all the routes
app.use('/admin-user', adminUsersRouter)
app.use('/brand', brandsRouter)
app.use('/car', carsRouter)
app.use('/dealer', dealersRouter)
app.use('/order', ordersRouter)
app.use('/review', reviewsRouter)
app.use('/user', usersRouter)
app.use('/wishlist', wishlistRouter)

app.listen(3000, '0.0.0.0', () => {
  console.log('server started on port 3000')
})
