import './App.css'
import MenuComponent from './components/MenuComponent'
import {useState} from 'react'

interface MenuItem {
  id: number
  name: string
  price: number
  rating: number
  imgLink: string
}

interface CartContents {
  id: number
  name: string
  price: number
  quantity: number
}

const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'River Spot',
    price: 100,
    rating: 5,
    imgLink: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Cold Plains',
    price: 250,
    rating: 5,
    imgLink: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Great Plains',
    price: 170,
    rating: 5,
    imgLink: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Grassy Plains',
    price: 80,
    rating: 5,
    imgLink: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80'
  }
]

function App() {
  const [cartList, setCartList] = useState<CartContents[]>([])

  const addToCart = (item: MenuItem, quantity: number) => {
    setCartList(prev => {
      const existingItem = prev.find(cartItem => cartItem.id === item.id)
      if (existingItem) {
        return prev.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + quantity }
            : cartItem
        )
      }
      return [...prev, { id: item.id, name: item.name, price: item.price, quantity }]
    })
  }


  const removeFromCart = (id: number, quantity: number) => {
  if (quantity !== 1) {
    setCartList(prev =>
      prev.map(cartItem =>
        cartItem.id === id
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      )
    )
    return
  }

  setCartList(prev => prev.filter(cartItem => cartItem.id !== id))
}

  const totalItems = cartList.reduce((sum, cartItem) => sum + cartItem.quantity, 0)
  const grandTotal = cartList.reduce((sum, cartItem) => sum + cartItem.price * cartItem.quantity, 0)

  return (
    <div className='app'>
      <header className='hero'>
        <div>
          <h1>Plains Menu</h1>
          <p>Choose your favorites, add them to the order, and review the cart.</p>
        </div>
        
      </header>

      <main className='content'>
        <section className='allfoodgrid'>
          {menuItems.map(item => (
            <MenuComponent
              key={item.id}
              id = {item.id}
              name={item.name}
              price={item.price}
              rating={item.rating}
              imgLink={item.imgLink}
              addToCart={() => addToCart(item, 1)}
              decreaseCart={removeFromCart}
            />
          ))}
        </section>

        <aside className='cart-panel'>
          <h2>Order Summary</h2>

          {cartList.length === 0 ? (
            <p className='empty-cart'>Your order is empty. Add a menu item to start.</p>
          ) : (
            <div className='cart-list'>
              {cartList.map(cartItem => (
                <div key={cartItem.id} className='cart-item'>
                  <div className='cart-item-info'>
                    <h3>{cartItem.name}</h3>
                    <p>${cartItem.price.toFixed(2)} each</p>
                    <p>Quantity: {cartItem.quantity}</p>
                  </div>
                  
                  
                </div>
              ))}
            </div>
          )}

          <div className='order-footer'>
            <div className='order-row'>
              <span>Total items</span>
              <strong>{totalItems}</strong>
            </div>
            <div className='order-row'>
              <span>Grand total</span>
              <strong>${grandTotal.toFixed(2)}</strong>
            </div>
            <button className='checkout-button' disabled={cartList.length === 0}>
              Place Order
            </button>
          </div>
        </aside>
      </main>
    </div>
  )
}

export default App
