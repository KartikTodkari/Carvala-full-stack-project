import React, { useEffect, useState } from 'react'
import { getBrands } from '../services/brands'

function Brands() {
  // store all the brands in state
  const [brands, setBrands] = useState([])

  const loadBrands = async () => {
    // send the GET request
    const response = await getBrands()
    if (response['status'] == 'success') {
      // add all the brands in state
      setBrands(response['data'])
    }
  }

  useEffect(() => {
    // load all the brands
    loadBrands()
  }, [])

  return (
    <div>
      <div className='container'>
        <h2 className='header'>Brands</h2>

        <table className='table table-striped'>
          <thead>
            <tr>
              <th>Id</th>
              <th>Name</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>
            {brands.map((brand) => {
              return (
                <tr>
                  <td>{brand['id']}</td>
                  <td>{brand['name']}</td>
                  <td>{brand['description']}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Brands
