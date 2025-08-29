import './index.css'

const FoodItem = props => {
  const {foodDetails, addFood, incrementCount, decrementCount} = props
  const {id, name, image, weight, price, count} = foodDetails

  return (
    <li className="food-item" data-testid="product">
      <img src={image} alt={name} className="food-item-image" />
      <div className="food-item-details-container">
        <h1 className="food-item-name">{name}</h1>
        <p className="food-item-weight">{weight}</p>
        <div className="food-item-quantity-container">
          <p className="food-item-price">{price}</p>
          <>
            {count === 0 ? (
              <button
                type="button"
                data-testid="add-button"
                className="food-item-button"
                onClick={() => addFood(id)}
              >
                Add
              </button>
            ) : (
              <div className="food-item-incre-decre-container">
                <button
                  type="button"
                  className="food-item-decrement-button"
                  onClick={() => decrementCount(id)}
                  data-testid="decrement-count"
                >
                  -
                </button>
                <p className="food-item-count" data-testid="active-count">
                  {count}
                </p>
                <button
                  type="button"
                  className="food-item-increment-button"
                  onClick={() => incrementCount(id)}
                  data-testid="increment-count"
                >
                  +
                </button>
              </div>
            )}
          </>
        </div>
      </div>
    </li>
  )
}

export default FoodItem
