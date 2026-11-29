import React, { useEffect, useState } from 'react'
import { getCars } from '../services/car'
import Car from '../components/Car'
import { useNavigate } from 'react-router-dom'

function Cars() {
  // create a state member to store the list of cars
  const [cars, setCars] = useState([])
  const [filteredCars, setFilteredCars] = useState([])
  const [modelName, setModelName] = useState('')

  // get the navigation object
  const navigate = useNavigate()

  const onDetails = (id) => {
    // navigate to car details component with the car id
    // the second parameter has a property known as state which
    // is responsible for sending more details to the target component
    navigate('/home/car-details', { state: { id } })
  }

  const onAddToCart = (id) => {
    alert('added to cart')
  }

  const onAddToWishlist = (id) => {
    alert('added to wishlist')
  }

  const loadAllCars = async () => {
    const response = await getCars()
    if (response['status'] == 'success') {
      setCars(response['data'])
      setFilteredCars(response['data'])
    }
  }

  useEffect(() => {
    // find the cars having the model has model name
    const filteredCars = []

    for (const car of cars) {
      // find the cars where the model has the text user is searching for
      if (car.model.toLowerCase().includes(modelName.toLowerCase())) {
        filteredCars.push(car)
      }
    }

    // set the new filter result
    setFilteredCars(filteredCars)
  }, [modelName])

  useEffect(() => {
    // load all the cars
    loadAllCars()
  }, [])

  return (
    <div>
      <div className='container'>
        <h2 className='header'>Cars</h2>
        <input
          type='text'
          onChange={(e) => {
            setModelName(e.target.value)
          }}
          className='form-control mb-3'
          placeholder='search car by model'
        />

        <div className='row'>
          {filteredCars.map((car) => {
            return (
              <Car
                id={car['id']}
                model={car['model']}
                price={car['price']}
                brandName={car['brandName']}
                imageName={car['imageName']}
                onDetails={onDetails}
                onAddToCart={onAddToCart}
                onAddToWishlist={onAddToWishlist}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Cars
