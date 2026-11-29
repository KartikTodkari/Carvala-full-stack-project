import React, { use, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { uploadImage } from '../services/car'

function UploadCarImage() {
  const [model, setModel] = useState('')
  const [carId, setCarId] = useState(0)
  const [image, setImage] = useState(null)

  // get the navigation object
  const navigate = useNavigate()

  // get the location object
  const location = useLocation()

  useEffect(() => {
    const { car } = location.state
    setModel(car['model'])
    setCarId(car['id'])
  }, [])

  const onUploadImage = async () => {
    if (!image) {
      toast.error('please select an image')
    } else {
      // send the request
      const response = await uploadImage(carId, image)
      if (response['status'] == 'success') {
        toast.success('successfully uploaded an image')
        navigate(-1)
      } else {
        toast.error(response['error'])
      }
    }
  }

  return (
    <div className='container'>
      <h2 className='header'>Upload Image</h2>
      <h3>model: {model}</h3>
      <div className='mb-3'>
        <label htmlFor=''>Select Image</label>
        <input
          onChange={(e) => {
            // check if user has selected any image
            if (e.target.files.length > 0) {
              // set the first image selected by user
              setImage(e.target.files[0])
            }
          }}
          type='file'
          className='form-control'
        />
      </div>
      <div>
        <button
          onClick={onUploadImage}
          className='btn btn-success'>
          Upload Image
        </button>
      </div>
    </div>
  )
}

export default UploadCarImage
