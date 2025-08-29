import {Redirect} from 'react-router-dom'

import Cookies from 'js-cookie'

import {useState} from 'react'

import {CgProfile} from 'react-icons/cg'
import {MdLockOutline} from 'react-icons/md'

import './index.css'

const Login = props => {
  const [username, setUsername] = useState('')
  const onChangeUsername = event => setUsername(event.target.value)

  const [password, setPassword] = useState('')
  const onChangePassword = event => setPassword(event.target.value)

  const [showPassword, setShowPassword] = useState(false)
  const onChangeShowPassword = () => setShowPassword(prevState => !prevState)

  const [error, setError] = useState('')

  const onLoginSuccess = jwtToken => {
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    const {history} = props
    history.replace('/')
  }

  const onLoginFailure = errorMsg => {
    setError(errorMsg)
  }

  const onSubmitLogin = async event => {
    event.preventDefault()

    const url = 'https://apis.ccbp.in/login'

    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok) {
      onLoginSuccess(data.jwt_token)
    } else {
      onLoginFailure(data.error_msg)
    }
  }

  const filledButton =
    username !== '' && password !== '' ? 'login-filled-button' : ''

  const clickedCheckbox = showPassword ? 'login-checkbox-clicked' : ''

  const jwtToken = Cookies.get('jwt_token')
  if (jwtToken) {
    return <Redirect to="/" />
  }

  return (
    <div className="login-bg-container">
      <div className="login-bg">
        <div className="login-card">
          <img
            className="login-logo"
            src="https://res.cloudinary.com/dxvadraky/image/upload/v1741528171/nxtmart-logo_ksiwsb.png"
            alt="login website logo"
          />
          <form className="login-form" onSubmit={onSubmitLogin}>
            <div>
              <div className="login-label-container">
                <label htmlFor="username" className="login-label">
                  Username
                </label>
                <div className="login-input-container">
                  <div className="login-logo-container">
                    <CgProfile />
                  </div>
                  <input
                    id="username"
                    type="text"
                    className="login-input"
                    value={username}
                    onChange={onChangeUsername}
                  />
                </div>
              </div>

              <div className="login-label-container">
                <label htmlFor="password" className="login-label">
                  Password
                </label>
                <div className="login-input-container">
                  <div className="login-logo-container">
                    <MdLockOutline />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    className="login-input"
                    value={password}
                    onChange={onChangePassword}
                  />
                </div>
              </div>

              <div className="login-checkbox-container">
                <input
                  id="showPassword"
                  type="checkbox"
                  className={`login-checkbox ${clickedCheckbox}`}
                  value={showPassword}
                  onChange={onChangeShowPassword}
                />
                <label htmlFor="showPassword" className="login-checkbox-label">
                  Show Password
                </label>
              </div>
            </div>
            <button type="submit" className={`login-button ${filledButton}`}>
              Login
            </button>
            <p className="login-error">{error}</p>
          </form>
        </div>
      </div>
    </div>
  )
}

export default Login
