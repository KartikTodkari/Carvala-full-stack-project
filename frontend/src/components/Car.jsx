import React from 'react'
import { config } from '../services/config'

function Car({ id, model, price, brandName, imageName, onDetails, onAddToCart, onAddToWishlist }) {
  return (
    <div className='col-3'>
      <div className='card'>
        <img
          src={`${config.baseUrl}/${imageName}`}
          className='card-img-top'
          alt=''
        />
        <div className='card-body'>
          <h5 className='card-title'>{model}</h5>
          <div className='card-text'>{price}</div>
          <div className='d-flex justify-content-between mt-3'>
            <button
              onClick={() => onAddToCart(id)}
              className='btn btn-success btn-sm'>
              cart
            </button>
            <button
              onClick={() => onDetails(id)}
              className='btn btn-info btn-sm'>
              details
            </button>
            <button
              onClick={() => onAddToWishlist(id)}
              className='btn btn-warning btn-sm'>
              wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Car
