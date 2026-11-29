import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { getCarDetails } from '../services/car'
import { config } from '../services/config'

function CarDeatils() {
  const [car, setCar] = useState(null)
  const location = useLocation()
  const navigate = useNavigate()

  const loadCarDetails = async (id) => {
    const response = await getCarDetails(id)
    if (response && response['status'] == 'success' && response['data'].length > 0) {
      setCar(response['data'][0])
    }
  }

  useEffect(() => {
    if (location.state && location.state.id) {
      loadCarDetails(location.state.id)
    } else {
      navigate('/home/cars')
    }
  }, [])

  if (!car) {
    return <div className='container mt-4'>Loading car details...</div>
  }

  return (
    <div className='container '>
      <div className='row mt-3'>
        <div className='col'>
          <h2>{car['model']}</h2>

          {car['imageName'] && (
            <img
              src={`${config.baseUrl}/${car['imageName']}`}
              alt={car['model']}
              className='img-fluid mb-3'
            />
          )}
          <div>{car['description']}</div>
        </div>
        <div className='col'>
          <table className='table table-striped table-bordered'>
            <thead>
              <tr>
                <th>Property</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              {Object.keys(car).map((key) => {
                return (
                  <tr key={key}>
                    <td>{key}</td>
                    <td>{car[key]}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default CarDeatils
