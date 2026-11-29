import { useContext } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { AuthContext } from '../App'

function Navbar() {
  // get navigation object
  const navigate = useNavigate()

  // get the setUser function from AuthContext
  const { setUser } = useContext(AuthContext)

  const onLogout = () => {
    // remove all session storage cached values
    sessionStorage.removeItem('firstName')
    sessionStorage.removeItem('lastName')
    sessionStorage.removeItem('email')
    sessionStorage.removeItem('token')
    sessionStorage.removeItem('phone')

    // set the auth context user to null
    setUser(null)

    // redirect to the login page
    navigate('/login')
  }

  return (
    <nav
      className='navbar navbar-expand-lg bg-primary'
      data-bs-theme='dark'>
      <div className='container-fluid'>
        <a className='navbar-brand'>Admin-panel</a>
        <button
          className='navbar-toggler'
          type='button'
          data-bs-toggle='collapse'
          data-bs-target='#navbarNav'
          aria-controls='navbarNav'
          aria-expanded='false'
          aria-label='Toggle navigation'>
          <span className='navbar-toggler-icon'></span>
        </button>
        <div
          className='collapse navbar-collapse'
          id='navbarNav'>
          <ul className='navbar-nav'>
            <li className='nav-item'>
              <Link
                to='/home/cars'
                className='nav-link'>
                Cars
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                to='/home/brands'>
                Brands
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                to='/home/dealers'>
                Dealers
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                to='/home/orders'>
                Orders
              </Link>
            </li>
            <li className='nav-item'>
              <Link
                className='nav-link'
                to='/home/wishlist'>
                Wishlist
              </Link>
            </li>
            <li className='nav-item'>
              <button
                onClick={onLogout}
                className='nav-link'>
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
