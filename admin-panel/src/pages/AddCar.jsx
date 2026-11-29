import React, { useEffect, useState } from 'react'
import { getBrands } from '../services/brands'
import { toast } from 'react-toastify'
import { addCar } from '../services/car'
import { useNavigate } from 'react-router-dom'

function AddCar() {
  // create state member to store the car details
  const [car, setCar] = useState({
    model: '',
    brandId: 0,
    price: '',
    fuelType: '',
    mileage: '',
    engineType: '',
    transmissionType: '',
    power: '',
    color: '',
    dimensions: '',
    weight: '',
    storage: '',
    bodyType: '',
    seatingCapacity: '',
    safetyRatings: '',
    airbags: 0,
  })
  const [brands, setBrands] = useState([])

  // get the navigation object
  const navigate = useNavigate()

  const loadAllBrands = async () => {
    const response = await getBrands()
    if (response['status'] == 'success') {
      setBrands(response['data'])
    }
  }

  useEffect(() => {
    loadAllBrands()
  }, [])

  const onAdd = async () => {
    if (car.model.length == 0) {
      toast.error('please enter model')
    } else {
      const {
        model,
        brandId,
        price,
        fuelType,
        mileage,
        engineType,
        transmissionType,
        power,
        color,
        dimensions,
        weight,
        storage,
        bodyType,
        seatingCapacity,
        safetyRatings,
        airbags,
      } = car

      const response = await addCar(
        model,
        brandId,
        price,
        fuelType,
        mileage,
        engineType,
        transmissionType,
        power,
        color,
        dimensions,
        weight,
        storage,
        bodyType,
        seatingCapacity,
        safetyRatings,
        airbags,
      )
      console.log(response)
      if (response['status'] == 'success') {
        toast.success('successfully added a car')
        navigate(-1)
      } else {
        toast.error(response['error'])
      }
    }
  }

  const onCancel = () => {
    navigate(-1)
  }

  return (
    <div className='container'>
      <h2 className='header'>Add Car</h2>

      <div className='row mb-3'>
        <div className='col'>
          <label htmlFor=''>Model</label>
          <input
            onChange={(e) => setCar({ ...car, model: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
      </div>

      <div className='row mb-3'>
        <div className='col'>
          <label htmlFor=''># Airbags</label>
          <input
            onChange={(e) => setCar({ ...car, airbags: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
        <div className='col'>
          <label htmlFor=''>Brand</label>
          <select
            onChange={(e) => setCar({ ...car, brandId: e.target.value })}
            className='form-control'>
            {brands.map((brand) => {
              return <option value={brand['id']}>{brand['name']}</option>
            })}
          </select>
        </div>
        <div className='col'>
          <label htmlFor=''>Price</label>
          <input
            onChange={(e) => setCar({ ...car, price: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
      </div>

      <div className='row mb-3'>
        <div className='col'>
          <label htmlFor=''>Fuel Type</label>
          <select
            onChange={(e) => setCar({ ...car, fuelType: e.target.value })}
            className='form-control'>
            <option value='Gasoline'>Gasoline</option>
            <option value='EV'>EV</option>
          </select>
        </div>
        <div className='col'>
          <label htmlFor=''>Mileage</label>
          <input
            onChange={(e) => setCar({ ...car, mileage: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
        <div className='col'>
          <label htmlFor=''>Engine Type</label>
          <input
            onChange={(e) => setCar({ ...car, engineType: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
      </div>

      <div className='row mb-3'>
        <div className='col'>
          <label htmlFor=''>Transmission Type</label>
          <select
            onChange={(e) => setCar({ ...car, transmissionType: e.target.value })}
            type='text'
            className='form-control'>
            <option value='Manual'>Manual</option>
            <option value='Automatic'>Automatic</option>
            <option value='CVT'>CVT</option>
          </select>
        </div>
        <div className='col'>
          <label htmlFor=''>Power</label>
          <input
            onChange={(e) => setCar({ ...car, power: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
        <div className='col'>
          <label htmlFor=''>Color</label>
          <input
            onChange={(e) => setCar({ ...car, color: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
      </div>

      <div className='row mb-3'>
        <div className='col'>
          <label htmlFor=''>Dimension</label>
          <input
            onChange={(e) => setCar({ ...car, dimensions: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
        <div className='col'>
          <label htmlFor=''>Weight</label>
          <input
            onChange={(e) => setCar({ ...car, weight: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
        <div className='col'>
          <label htmlFor=''>Storage</label>
          <input
            onChange={(e) => setCar({ ...car, storage: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
      </div>

      <div className='row mb-3'>
        <div className='col'>
          <label htmlFor=''>Body Type</label>
          <select
            onChange={(e) => setCar({ ...car, bodyType: e.target.value })}
            className='form-control'>
            <option value='Hatchback'>Hatchback</option>
            <option value='Sedan'>Sedan</option>
            <option value='SUV'>SUV</option>
            <option value='MUV'>MUV</option>
          </select>
        </div>
        <div className='col'>
          <label htmlFor=''>Seating Capacity</label>
          <input
            type='text'
            onChange={(e) => setCar({ ...car, seatingCapacity: e.target.value })}
            className='form-control'
          />
        </div>
        <div className='col'>
          <label htmlFor=''>Safety Ratings</label>
          <input
            onChange={(e) => setCar({ ...car, safetyRatings: e.target.value })}
            type='text'
            className='form-control'
          />
        </div>
      </div>

      <div className='row'>
        <div className='col'>
          <button
            onClick={onAdd}
            className='btn btn-success'>
            Add
          </button>
          <button
            onClick={onCancel}
            className='btn btn-danger ms-2'>
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddCar
