import './App.css'
import AddProductComponent from './components/AddProductComponent'
import MenuComponent from './components/MenuComponent'
import { useState, useEffect } from 'react'

interface MenuItem {
  id: number
  name: string
  price: number
  rating: number
  imgLink: string
  description: string
  category: string,
  stock: number;
}

interface CartContents {
  id: number
  name: string
  price: number
  quantity: number
  description: string
  category: string
  stock: number;
}

const initialMenuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Washing Machine',
    price: 200,
    rating: 4.5,
    imgLink: './homeappliance1.jpg',
    description: '',
    category: 'Home Appliances',
    stock: 10
  },
  {
    id: 2,
    name: 'Refrigiratior',
    price: 500,
    rating: 4,
    imgLink: './homeappliance2.jpg',
    description: '',
    category: 'Home Appliances',
    stock: 2
  },
  {
    id: 3,
    name: 'Vaccuum Cleaner',
    price: 150,
    rating: 4.8,
    imgLink: './homeappliance3.jpg',
    description: '',
    category: 'Home Appliances',
    stock: 5
  },
  {
    id: 4,
    name: 'Air Conditioner',
    price: 650,
    rating: 4,
    imgLink: './homeappliance4.jpg',
    description: '',
    category: 'Home Appliances',
    stock: 15
  },
  {
    id: 5,
    name: 'Microwave',
    price: 150,
    rating: 5,
    imgLink: './kitappliance1.jpg',
    description: '',
    category: 'Kitchen Appliances',
    stock: 24
  },
  {
    id: 6,
    name: 'Electric Kettle',
    price: 40,
    rating: 4.2,
    imgLink: './kitappliance2.jpg',
    description: '',
    category: 'Kitchen Appliances',
    stock: 18
  },
  {
    id: 7,
    name: 'Air Fryer',
    price: 400,
    rating: 4.2,
    imgLink: './kitappliance3.jpg',
    description: '',
    category: 'Kitchen Appliances',
    stock: 11
  },
  {
    id: 8,
    name: 'Oven',
    price: 600,
    rating: 4,
    imgLink: './kitappliance4.jpg',
    description: '',
    category: 'Kitchen Appliances',
    stock: 0
  },
  {
    id: 9,
    name: 'Smart Watch',
    price: 120,
    rating: 4.2,
    imgLink: './gadgets1.jpg',
    description: '',
    category: 'Gadgets',
    stock: 30
  },
  {
    id: 10,
    name: 'Smart Phone',
    price: 200,
    rating: 4.2,
    imgLink: './gadgets2.jpg',
    description: '',
    category: 'Gadgets',
    stock: 25
  }
]

function App() {
  const [cartList, setCartList] = useState<CartContents[]>([])
  const [completedList, setCompletedList] = useState<CartContents[]>([]);
  const [cartisOpen, setCartisOpen] = useState<boolean>(false)
  const [category, setCategory] = useState<string>('')


  const [menuItems, setMenuItems] = useState<MenuItem[]>(initialMenuItems);
  const [showAddProduct, setShowAddProduct] = useState(false)
const addToCart = (item: MenuItem, quantity: number) => {
  if (item.stock === 0) return

  setCartList(prev => {
    const existingItem = prev.find(cartItem => cartItem.id === item.id)

    if (existingItem) {
      return prev.map(cartItem =>
        cartItem.id === item.id
          ? {
              ...cartItem,
              quantity: Math.min(
                cartItem.quantity + quantity,
                item.stock
              )
            }
          : cartItem
      )
    }

    return [
      ...prev,
      {
        id: item.id,
        name: item.name,
        price: item.price,
        description: item.description,
        category: item.category,
        stock: item.stock,
        quantity: Math.min(quantity, item.stock)
      }
    ]
  })

  if (!cartisOpen) setCartisOpen(true)
}

  useEffect(() => {
    if (cartList.length === 0) {
      setCartisOpen(false)
    }
  }, [cartList])

 const updateQuantity = (id: number, delta: number) => {
  setCartList(prev =>
    prev
      .map(cartItem => {
        const menuItem = menuItems.find(i => i.id === id)!

        return cartItem.id === id
          ? {
              ...cartItem,
              quantity: Math.min(
                Math.max(cartItem.quantity + delta, 0),
                menuItem.stock
              )
            }
          : cartItem
      })
      .filter(cartItem => cartItem.quantity > 0)
  )
}

  const removeFromCart = (id: number) => {
    setCartList(prev => prev.filter(cartItem => cartItem.id !== id))
  }

  const ClickCart = () => {
    if (cartList.length === 0) return
    setCartisOpen(prev => !prev)
  }

  const totalItems = cartList.reduce(
    (sum, cartItem) => sum + cartItem.quantity,
    0
  )

  const grandTotal = cartList.reduce(
    (sum, cartItem) => sum + cartItem.price * cartItem.quantity,
    0
  )


  const placeOrder = () => {
  setMenuItems(prev =>
    prev.map(item => {
      const cartItem = cartList.find(c => c.id === item.id)

      if (!cartItem) return item

      return {
        ...item,
        stock: item.stock - cartItem.quantity
      }
    })
  )

  setCartList([])
}

const addProduct = (
  name: string,
  category: string,
  price: number,
  rating: number,
  imgLink: string,
  description: string,
  stock: number
) => {
  const newProduct: MenuItem = {
    id: Date.now(), // simple unique id
    name,
    category,
    price,
    rating,
    imgLink,
    description,
    stock
  }

  setMenuItems(prev => [...prev, newProduct])
}

  // FILTER ITEMS BASED ON SELECTED CATEGORY
  const filteredItems =
    category === ''
      ? menuItems
      : menuItems.filter(item => item.category === category)

  return (
    <div className='app'>
      <header className='hero'>
        <div className='hero3'>
          <h2>Patrick Electronics Shop</h2>
          <p>
            Choose your favorites, add them to the order, and review the cart.
          </p>

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value=''>All</option>
            <option value='Gadgets'>Gadgets</option>
            <option value='Home Appliances'>Home Appliances</option>
            <option value='Kitchen Appliances'>Kitchen Appliances</option>
          </select>
        </div>

        <div className='hero2'>
          <h2 className='cartbutton' onClick={() => setShowAddProduct(true)}
          >Add Product</h2>
        
          <h2 className='cartbutton' onClick={ClickCart}>
            Cart [{cartList.length}]
          </h2>
        </div>
      </header>

      <main className='content'>
        <section className='allfoodgrid'>
          {filteredItems.map(item => (
            <MenuComponent
              key={item.id}
              name={item.name}
              price={item.price}
              rating={item.rating}
              imgLink={item.imgLink}
              description={item.description}
              category={item.category}
              stock={item.stock}
              onAddToCart={(quantity) => addToCart(item, quantity)}
            />
          ))}
        </section>

        {cartisOpen && (
          <aside className='cart-panel'>
            <h2>Order Summary 🛒</h2>

            {cartList.length === 0 ? (
              <p className='empty-cart'>
                Your order is empty. Add a menu item to start.
              </p>
            ) : (
              <div className='cart-list'>
                {cartList.map(cartItem => (
                  <div key={cartItem.id} className='cart-item'>
                    <div className='cart-item-info'>
                      <h3>{cartItem.name}</h3>
                      <p>${cartItem.price.toFixed(2)} each</p>
                    </div>

                    <div className='cart-item-controls'>
                      <button
                        onClick={() => updateQuantity(cartItem.id, -1)}
                        className='cart-button'
                      >
                        −
                      </button>

                      <span className='cart-qty'>
                        {cartItem.quantity}
                      </span>

                      <button
                        onClick={() => updateQuantity(cartItem.id, 1)}
                        className='cart-button'
                      >
                        +
                      </button>

                      <span className='cart-subtotal'>
                        $
                        {(cartItem.price * cartItem.quantity).toFixed(2)}
                      </span>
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

              <button
                className='checkout-button'
                disabled={cartList.length === 0}
                onClick={placeOrder}
              >
                Place Order
              </button>
            </div>
          </aside>
        )}
      </main>




      <AddProductComponent
  isOpen={showAddProduct}
  onClose={() => setShowAddProduct(false)}
  addProduct={addProduct}
/>
    </div>
  )
}

export default App