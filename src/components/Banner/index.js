import {
  FaFacebookSquare,
  FaPinterestSquare,
  FaTwitter,
  FaInstagram,
} from 'react-icons/fa'

import './index.css'

const Banner = () => (
  <div className="banner-container">
    <div className="banner-contact-container">
      <p className="banner-contact-info">
        For any queries, contact +91-9876543210
        <br />
        or mail us help@nxtmart.co.in
      </p>
      <div className="banner-icons-container">
        <div className="banner-icons">
          <FaFacebookSquare />
        </div>
        <div className="banner-icons">
          <FaPinterestSquare />
        </div>
        <div className="banner-icons">
          <FaTwitter />
        </div>
        <div className="banner-icons">
          <FaInstagram />
        </div>
      </div>
    </div>
    <p className="banner-copyright">
      Copyright © 2023 NxtMart Grocery Supplies Pvt Ltd
    </p>
  </div>
)

export default Banner
