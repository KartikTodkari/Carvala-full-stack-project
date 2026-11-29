import React, { useEffect, useState } from 'react'
import { getCars } from '../services/car'
import { Link, useNavigate } from 'react-router-dom'
import { config } from '../services/config'

function Cars() {
  // create a state member to store the list of cars
  const [cars, setCars] = useState([])
  const [isVisible, setVisible] = useState(false)

  // get navigation object
  const navigate = useNavigate()

  const loadAllCars = async () => {
    // show the loading cars message
    setVisible(true)

    // sending the get cars request
    const response = await getCars()
    if (response['status'] == 'success') {
      setCars(response['data'])

      // hide the message
      setVisible(false)
    }
  }

  useEffect(() => {
    // load all the cars
    loadAllCars()
  }, [])

  return (
    <div>
      <div
        className='container'
        style={{ position: 'relative' }}>
        <div className='d-flex justify-content-center'>
          <h2 className='header'>Cars</h2>
          <Link
            to='/home/add-car'
            style={{ position: 'absolute', right: 10, top: 30 }}
            className='btn btn-sm btn-success'>
            Add
          </Link>
        </div>

        {/* conditional rendering */}
        {isVisible && <div>loading cars...</div>}

        <table className='table table-striped table-bordered'>
          <thead>
            <tr>
              <th>Id</th>
              <th>Image</th>
              <th>Model</th>
              <th>Brand</th>
              <th>Price</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car) => {
              return (
                <tr>
                  <td>{car['id']}</td>
                  <td>
                    <img
                      style={{ width: 100 }}
                      src={`${config.baseUrl}/${car['imageName']}`}
                      alt=''
                    />
                  </td>
                  <td>{car['model']}</td>
                  <td>{car['brandName']}</td>
                  <td>{car['price']}</td>
                  <td>
                    <button className='btn btn-sm btn-warning'>update</button>
                    <button className='btn btn-sm btn-danger ms-2'>delete</button>
                    <button
                      onClick={() => {
                        navigate('/home/upload-car-image', { state: { car } })
                      }}
                      className='btn btn-sm btn-info ms-2'>
                      add image
                    </button>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Cars
