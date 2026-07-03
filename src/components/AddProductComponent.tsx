import './addproduct.css'
import { useState } from 'react'

interface Props {
  isOpen: boolean
  onClose: () => void
  addProduct: (
    name: string,
    category: string,
    price: number,
    rating: number,
    imgLink: string,
    description: string,
    stock: number
  ) => void
}

function AddProductComponent({
  isOpen,
  onClose,
  addProduct
}: Props) {
  const [name, setName] = useState('')
  const [category, setCategory] = useState('')
  const [price, setPrice] = useState('')
  const [rating, setRating] = useState('')
  const [imgLink, setImgLink] = useState('')
  const [description, setDescription] = useState('')
  const [stock, setStock] = useState('')

  if (!isOpen) return null

  const handleSubmit = () => {
    if (
      !name ||
      !category ||
      !price ||
      !rating ||
      !imgLink ||
      !description ||
      !stock
    ) {
      alert('Please fill in all fields!')
      return
    }

    addProduct(
      name,
      category,
      Number(price),
      Number(rating),
      imgLink,
      description,
      Number(stock)
    )

    // Clear the form
    setName('')
    setCategory('')
    setPrice('')
    setRating('')
    setImgLink('')
    setDescription('')
    setStock('')

    onClose()
  }

  return (
    <div className="add-product-overlay">
      <div className="add-product-container">
        <h2>Add New Product</h2>

        <input
          type="text"
          placeholder="Feature Image URL"
          value={imgLink}
          onChange={(e) => setImgLink(e.target.value)}
        />

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="">Select Category</option>
          <option value="Gadgets">Gadgets</option>
          <option value="Home Appliances">Home Appliances</option>
          <option value="Kitchen Appliances">Kitchen Appliances</option>
        </select>

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <input
          type="number"
          placeholder="Rating"
          min="0"
          max="5"
          step="0.1"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />

        <input
          type="number"
          placeholder="Price"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Quantity"
          min="0"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
        />

        <div className="button-group">
          <button onClick={onClose}>Cancel</button>
          <button onClick={handleSubmit}>Add Product</button>
        </div>
      </div>
    </div>
  )
}

export default AddProductComponent