import {useState, useEffect} from 'react'

import {IoIosArrowRoundBack} from 'react-icons/io'

import Navbar from '../Navbar'
import Banner from '../Banner'

import './index.css'

const Cart = props => {
  let localCart = localStorage.getItem('cartData')
  localCart = localCart ? JSON.parse(localCart) : []

  if (localCart.length === 0) {
    localStorage.setItem('cartData', JSON.stringify(localCart))
  }

  const [cartList, setCartList] = useState(localCart)

  let rupeeSymbol = null

  if (cartList.length !== 0) {
    rupeeSymbol = cartList[0].price.slice(0, 1)
  }

  const totalPrice = cartList.reduce(
    (acc, curr) => acc + parseFloat(curr.price.slice(1)) * curr.count,
    0,
  )

  const [orderPlaced, setOrderPlaced] = useState(false)

  const incrementCount = id => {
    setCartList(prevState =>
      prevState.map(eachProduct =>
        eachProduct.id === id
          ? {...eachProduct, count: eachProduct.count + 1}
          : eachProduct,
      ),
    )
  }

  const removeItem = id => {
    setCartList(prevState =>
      prevState.filter(eachProduct => eachProduct.id !== id),
    )
  }

  const decrementCount = id => {
    setCartList(prevState =>
      prevState.map(eachProduct => {
        if (eachProduct.id === id) {
          if (eachProduct.count > 1) {
            return {...eachProduct, count: eachProduct.count - 1}
          }
          removeItem(id)
        }
        return eachProduct
      }),
    )
  }

  useEffect(() => {
    if (cartList !== localCart) {
      localStorage.setItem('cartData', JSON.stringify(cartList))
    }
  }, [cartList, localCart])

  const placedOrder = () => {
    setOrderPlaced(true)
    setCartList([])
  }

  const returnToHome = () => {
    setOrderPlaced(false)
    const {history} = props
    history.replace('/')
  }

  return (
    <div>
      <Navbar />
      {orderPlaced ? (
        <div className="successful-container">
          <div className="successful-content-container">
            <img
              src="https://res.cloudinary.com/dxvadraky/image/upload/v1747052686/payment_successful_bpzbwq.png"
              alt="payment successful"
            />
            <h1 className="successful-heading">Payment Successful</h1>
            <p className="successful-text">
              Thank you for ordering. Your payment is successfully completed.
            </p>
            <button
              type="button"
              className="return-button"
              onClick={returnToHome}
            >
              Return to Homepage
            </button>
          </div>
          <Banner />
        </div>
      ) : (
        <>
          {cartList.length === 0 ? (
            <div className="empty-cart-container">
              <div className="empty-cart">
                <img
                  src="https://res.cloudinary.com/dxvadraky/image/upload/v1746947410/Cart_Logo_rov9wf.png"
                  alt="empty cart"
                  className="empty-cart-image"
                />
                <h1 className="empty-cart-text">Your cart is empty</h1>
              </div>
            </div>
          ) : (
            <div className="non-empty-cart-container">
              <div className="checkout-main-container">
                <div>
                  <div className="checkout-container">
                    <div className="checkout-heading-container">
                      <IoIosArrowRoundBack className="arrow" />
                      <h1 className="checkout-heading">Checkout</h1>
                    </div>
                    <p className="checkout-items-count">
                      Items ({cartList.length})
                    </p>
                  </div>
                  <h1 className="items-heading">Items</h1>
                  <ul className="cart-items">
                    {cartList.map(eachProduct => (
                      <li
                        key={eachProduct.id}
                        className="cart-item"
                        data-testid="cartItem"
                      >
                        <div className="cart-items-container">
                          <div className="cart-item-container">
                            <img
                              src={eachProduct.image}
                              alt={eachProduct.name}
                              className="cart-image"
                            />
                            <div className="cart-item-details-container">
                              <h1 className="cart-item-name">
                                {eachProduct.name}
                              </h1>
                              <p className="cart-item-weight">
                                {eachProduct.weight}
                              </p>
                              <p className="cart-item-price">
                                {rupeeSymbol}
                                {parseFloat(eachProduct.price.slice(1))}
                              </p>
                            </div>
                          </div>

                          <div className="cart-item-incre-decre-container">
                            <button
                              type="button"
                              className="cart-item-decrement-button"
                              onClick={() => decrementCount(eachProduct.id)}
                              data-testid="decrement-quantity"
                            >
                              -
                            </button>
                            <p
                              className="cart-item-count"
                              data-testid="item-quantity"
                            >
                              {eachProduct.count}
                            </p>
                            <button
                              type="button"
                              className="cart-item-increment-button"
                              onClick={() => incrementCount(eachProduct.id)}
                              data-testid="increment-quantity"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="total-price-container">
                  <div className="total-price-main-container">
                    <p className="total-price" data-testid="total-price">
                      Total ({cartList.length} items) : {rupeeSymbol}
                      {totalPrice}
                    </p>
                  </div>
                  <button
                    type="button"
                    className="checkout-button"
                    onClick={placedOrder}
                  >
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
          <Banner />
        </>
      )}
    </div>
  )
}

export default Cart
