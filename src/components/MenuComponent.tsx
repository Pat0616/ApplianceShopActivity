import './menu.css'
import { useState } from 'react'

interface MenuProps {
  id: number;
  name: string
  price: number
  rating: number
  imgLink: string
  addToCart: (name: string, price: number, ) => void
  decreaseCart : (id: number, quantity: number) => void
}

function MenuComponent({ id, name, price, rating, imgLink, addToCart, decreaseCart }: MenuProps) {
  const [quantity, setQuantity] = useState(0)

  const CartAddManager = () =>{
    setQuantity(prev => prev+1);
    addToCart(name, price);
  }

  const CartDecreaseManager = () =>
  {
    if(quantity === 0) return;
    setQuantity(prev => prev-1);
    decreaseCart(id, 1); 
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
      </div>
      <div className='menu-quantity-controls'>
        <button
          className='menu-qty-button'
          onClick={CartDecreaseManager}
        >
          −
        </button>
        <span className='menu-qty-display'>{quantity}</span>
        <button className='menu-qty-button'
         onClick={CartAddManager} >
          +
        </button>
      </div>
      <button
        className='menu-add-button'
       
      >
        Add {quantity > 0 ? `(${quantity})` : ''} to order
      </button>
    </article>
  )
}

export default MenuComponent
