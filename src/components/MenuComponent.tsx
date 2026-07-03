import './menu.css'
import { useState } from 'react'
import StockDisplayComponent from './StockDisplayComponent'

interface MenuProps {
  name: string
  price: number
  rating: number
  imgLink: string
  description: string
  category: string
  stock: number
  onAddToCart: (quantity: number) => void
}

function MenuComponent({category, description, stock, name, price, rating, imgLink, onAddToCart }: MenuProps) {
  const [quantity, setQuantity] = useState(0)

  const handleDecrement = () => {
    if (quantity > 0) {
      setQuantity(quantity - 1)
    }
  }

  const handleIncrement = () => {
    if(quantity < stock)
    setQuantity(quantity + 1)
  }

  const handleAddToCart = () => {
    if (quantity > 0) {
      onAddToCart(quantity)
      setQuantity(0)
    }
  }

  return (
    <article className='menu-container'>
      <div className='menu-image-wrap'>
        <img className='menu-image' src={imgLink} alt={name} />
      </div>
      <div className='menu-details'>
        <h3 className='menu-name'>{name}</h3>
        <p className='menu-price'>${price.toFixed(2)}</p>
        <p className='menu-rating'>Rating: {rating}/5</p>
        <p className='menu-rating'>Category: {category}</p>
        <StockDisplayComponent stock={stock}></StockDisplayComponent>
      </div>
      <div className='menu-quantity-controls'>
        <button
          className='menu-qty-button'
          onClick={handleDecrement}
          disabled={quantity === 0}
        >
          −
        </button>
        <span className='menu-qty-display'>{quantity}</span>
        <button className='menu-qty-button' onClick={handleIncrement} disabled={stock===0}>
          +
        </button>
      </div>

      
      <button
        className='menu-add-button'
        onClick={handleAddToCart}
        disabled={quantity === 0}
      >
        {quantity > 0 ? `Add ${quantity} to order` : 'Select quantity'}
      </button>
    </article>
  )
}

export default MenuComponent
