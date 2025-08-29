import {useState, useEffect, useCallback} from 'react'

import Loader from 'react-loader-spinner'

import Navbar from '../Navbar'
import Banner from '../Banner'
import FoodItem from '../FoodItem'

import './index.css'

const apiStatusConstants = {
  initial: 'INITIAL',
  loading: 'LOADING',
  success: 'SUCCESS',
  failure: 'FAILURE',
}

let index = 0

const Home = () => {
  const [apiStatus, setApiStatus] = useState(apiStatusConstants.initial)
  const [categoryList, setCategoryList] = useState([
    {categoryId: new Date() + index, categoryName: 'All'},
  ])
  const [selectedCategory, setSelectedCategory] = useState(
    categoryList[0].categoryId,
  )
  const [foodList, setFoodList] = useState([])

  const getCartData = useCallback(async () => {
    setApiStatus(apiStatusConstants.loading)

    const cartUrl = 'https://apis2.ccbp.in/nxt-mart/category-list-details'
    const response = await fetch(cartUrl)
    if (response.ok) {
      const data = await response.json()
      // let localCart = localStorage.getItem('cartData')
      // localCart = localCart ? JSON.parse(localCart) : []

      const dataFoodList = data.categories.map(eachItem => {
        index += 1

        return {
          categoryId: new Date() + index,
          categoryName: eachItem.name,
          products: eachItem.products.map(eachFood =>
            // const localItem = localCart.find(item => item.id === eachFood.id)
            ({
              id: eachFood.id,
              name: eachFood.name,
              weight: eachFood.weight,
              price: eachFood.price,
              image: eachFood.image,
              // count: localItem ? parseInt(localItem.count) : 0,
              count: 0,
            }),
          ),
        }
      })

      setCategoryList(prevState => [...prevState, ...dataFoodList])
      setFoodList(dataFoodList)

      setApiStatus(apiStatusConstants.success)
    } else {
      setApiStatus(apiStatusConstants.failure)
    }
  }, [])

  useEffect(() => {
    getCartData()
  }, [getCartData])

  const renderLoading = () => (
    <div className="loading-container" data-testid="loader">
      <Loader type="ThreeDots" color="#088C03" height={16} width={56} />
    </div>
  )

  const renderFailure = () => (
    <div className="failure-container">
      <picture>
        <source
          media="(min-width: 768px)"
          srcSet="https://res.cloudinary.com/dxvadraky/image/upload/v1746717379/failure_image_md_jtqsy3.png"
        />
        <img
          src="https://res.cloudinary.com/dxvadraky/image/upload/v1746715728/failure_image_tcwyhf.png"
          alt="failure view"
          className="failure-image"
        />
      </picture>

      <h1 className="failure-heading">Oops! Something went wrong</h1>
      <p className="failure-text">We are having some trouble</p>
      <button type="button" onClick={getCartData} className="failure-button">
        Retry
      </button>
    </div>
  )

  const addFood = foodId => {
    setFoodList(prevState =>
      prevState.map(eachItem => ({
        ...eachItem,
        products: eachItem.products.map(eachFood =>
          eachFood.id === foodId ? {...eachFood, count: 1} : eachFood,
        ),
      })),
    )
  }

  const incrementCount = foodId => {
    setFoodList(prevState =>
      prevState.map(eachItem => ({
        ...eachItem,
        products: eachItem.products.map(eachFood =>
          eachFood.id === foodId
            ? {...eachFood, count: eachFood.count + 1}
            : eachFood,
        ),
      })),
    )
  }

  const decrementCount = foodId => {
    setFoodList(prevState =>
      prevState.map(eachItem => ({
        ...eachItem,
        products: eachItem.products.map(eachFood =>
          eachFood.id === foodId && eachFood.count > 0
            ? {...eachFood, count: eachFood.count - 1}
            : eachFood,
        ),
      })),
    )
  }

  useEffect(() => {
    // Collect updated products with count > 0
    const updatedProducts = []
    foodList.forEach(category => {
      category.products.forEach(product => {
        if (product.count > 0) {
          updatedProducts.push(product)
        }
      })
    })

    // Don't overwrite if user didn't modify anything
    if (updatedProducts.length > 0) {
      // Merge with existing localStorage cart data
      const storedCart = localStorage.getItem('cartData')
      const localCart = storedCart ? JSON.parse(storedCart) : []

      // Merge logic
      updatedProducts.forEach(newItem => {
        const existingIndex = localCart.findIndex(
          item => item.id === newItem.id,
        )
        if (existingIndex !== -1) {
          localCart[existingIndex].count = newItem.count // replace with latest count
        } else {
          localCart.push(newItem)
        }
      })

      localStorage.setItem('cartData', JSON.stringify(localCart))
    }
  }, [foodList])

  const renderSuccess = () => (
    <div className="success-container">
      <div className="scrollable-categories-wrapper">
        <h1 className="categories-heading">Categories</h1>
        <ul className="success-categories">
          {categoryList.map(eachCategory => (
            <li
              key={eachCategory.categoryId}
              className={`success-category ${
                selectedCategory === eachCategory.categoryId
                  ? 'selected-category-hyperlink'
                  : ''
              }`}
            >
              <a
                href={`#${eachCategory.categoryId}`}
                className={`success-category-hyperlink ${
                  selectedCategory === eachCategory.categoryId
                    ? 'selected-hyperlink'
                    : ''
                }`}
                onClick={() => setSelectedCategory(eachCategory.categoryId)}
              >
                {eachCategory.categoryName}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="scrollable-foods-wrapper" id={categoryList[0].categoryId}>
        <ul className="foods">
          {foodList.map(eachFood => (
            <li
              key={eachFood.categoryId}
              id={eachFood.categoryId}
              className="food"
            >
              <div className="category-name-container">
                <p className="category-name">{eachFood.categoryName} &gt;</p>
                <p className="view-all">View all</p>
              </div>
              <ul className="food-items">
                {eachFood.products.map(eachItem => (
                  <FoodItem
                    key={eachItem.id}
                    foodDetails={eachItem}
                    addFood={addFood}
                    incrementCount={incrementCount}
                    decrementCount={decrementCount}
                  />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
      <Banner />
    </div>
  )

  const renderViews = () => {
    switch (apiStatus) {
      case apiStatusConstants.loading:
        return renderLoading()
      case apiStatusConstants.success:
        return renderSuccess()
      case apiStatusConstants.failure:
        return renderFailure()
      default:
        return null
    }
  }

  return (
    <div className="home-page">
      <Navbar />
      <div>{renderViews()}</div>
    </div>
  )
}

export default Home
