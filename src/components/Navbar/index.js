import {Link, withRouter} from 'react-router-dom'

import Cookie from 'js-cookie'

import {FiHome, FiShoppingCart} from 'react-icons/fi'
import {BiLogOut} from 'react-icons/bi'

import './index.css'

const Navbar = props => {
  const {match} = props
  const {path} = match
  const selectedLink = path === '/' ? 'home' : 'cart'

  const onClickLogout = () => {
    Cookie.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }

  return (
    <>
      <nav className="navbar">
        <ul className="navbar-sm-links">
          <Link to="/" className="link-styles">
            <li className="navbar-sm-link">
              <FiHome
                className={`navbar-sm-icon ${
                  selectedLink === 'home' ? 'navbar-sm-selected' : ''
                }`}
              />
            </li>
          </Link>
          <Link to="/cart" className="link-styles">
            <li className="navbar-sm-link">
              <FiShoppingCart
                className={`navbar-sm-icon ${
                  selectedLink === 'cart' ? 'navbar-sm-selected' : ''
                }`}
              />
            </li>
          </Link>
        </ul>

        <div className="navbar-md-container">
          <Link to="/" className="link-styles">
            <img
              src="https://res.cloudinary.com/dxvadraky/image/upload/v1741528171/nxtmart-logo_ksiwsb.png"
              alt="website logo"
              className="navbar-md-logo"
            />
          </Link>

          <ul className="navbar-md-links">
            <Link to="/" className="link-styles">
              <li
                className={`navbar-md-link ${
                  selectedLink === 'home' ? 'navbar-md-selected' : ''
                }`}
              >
                Home
              </li>
            </Link>
            <Link to="/cart" className="link-styles">
              <li
                className={`navbar-md-link ${
                  selectedLink === 'cart' ? 'navbar-md-selected' : ''
                }`}
              >
                Cart
              </li>
            </Link>
          </ul>
        </div>

        <button
          type="button"
          onClick={onClickLogout}
          className="navbar-md-button"
        >
          <BiLogOut className="navbar-md-icon" />
          <p className="navbar-md-logout">Logout</p>
        </button>
      </nav>
    </>
  )
}

export default withRouter(Navbar)
