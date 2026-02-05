import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import StarRating from '../components/StarRating'

function ProductDetail({ addToCart, addToWishlist, wishlist }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = PRODUCTS.find(p => p.id === parseInt(id))
  const [quantity, setQuantity] = useState(1)
  const [notification, setNotification] = useState('')
  const isWishlisted = wishlist.some(item => item.id === product?.id)

  if (!product) {
    return (
      <div className="container" style={{textAlign: 'center', padding: '3rem'}}>
        <h2>Product not found</h2>
        <button className="btn btn-primary" onClick={() => navigate('/shop')} style={{width: 'auto', marginTop: '1rem'}}>
          Back to Shop
        </button>
      </div>
    )
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product)
    }
    setNotification(`Added ${quantity} item(s) to cart!`)
    setTimeout(() => setNotification(''), 2000)
  }

  const handleWishlist = () => {
    addToWishlist(product)
    setNotification(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist')
    setTimeout(() => setNotification(''), 2000)
  }

  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)

  return (
    <div className="container">
      {notification && <div className="success-message">{notification}</div>}
      
      <button 
        className="btn" 
        onClick={() => navigate('/shop')}
        style={{marginBottom: '1.5rem', backgroundColor: '#ddd', padding: '0.5rem 1rem'}}
      >
        ← Back to Shop
      </button>

      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: '3rem',
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        marginBottom: '2rem'
      }}>
        {/* Product Image */}
        <div style={{
          fontSize: '6rem',
          backgroundColor: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '400px'
        }}>
          {product.emoji}
        </div>

        {/* Product Details */}
        <div>
          <h1 style={{marginBottom: '0.5rem'}}>{product.name}</h1>
          <StarRating rating={product.rating} reviews={product.reviews} />
          
          <div style={{margin: '1.5rem 0', paddingBottom: '1.5rem', borderBottom: '1px solid #eee'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem'}}>
              <span style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#ff6b35'}}>
                ${product.price}
              </span>
              <span style={{fontSize: '1rem', color: '#999', textDecoration: 'line-through'}}>
                ${product.originalPrice}
              </span>
              <span style={{backgroundColor: '#ff6b35', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.9rem'}}>
                Save {discount}%
              </span>
            </div>
            <p style={{color: product.inStock ? '#4caf50' : '#f44336', fontWeight: 'bold'}}>
              {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
            </p>
          </div>

          <p style={{fontSize: '1rem', marginBottom: '1.5rem', lineHeight: '1.6'}}>
            {product.description}
          </p>

          <div style={{marginBottom: '1.5rem'}}>
            <h3 style={{marginBottom: '0.5rem'}}>Key Features:</h3>
            <ul style={{marginLeft: '1.5rem', color: '#666'}}>
              {product.features.map((feature, idx) => (
                <li key={idx} style={{marginBottom: '0.3rem'}}>✓ {feature}</li>
              ))}
            </ul>
          </div>

          <div style={{marginBottom: '1.5rem'}}>
            <label style={{display: 'block', marginBottom: '0.5rem', fontWeight: '500'}}>Quantity:</label>
            <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
              <button 
                className="btn" 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                style={{padding: '0.5rem 1rem', backgroundColor: '#ddd', width: 'auto'}}
              >
                -
              </button>
              <input 
                type="number" 
                value={quantity} 
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                style={{width: '60px', padding: '0.5rem', textAlign: 'center', border: '1px solid #ddd', borderRadius: '4px'}}
              />
              <button 
                className="btn" 
                onClick={() => setQuantity(quantity + 1)}
                style={{padding: '0.5rem 1rem', backgroundColor: '#ddd', width: 'auto'}}
              >
                +
              </button>
            </div>
          </div>

          <div style={{display: 'flex', gap: '1rem'}}>
            <button 
              className="btn btn-primary"
              onClick={handleAddToCart}
              disabled={!product.inStock}
              style={{flex: 1, opacity: !product.inStock ? 0.5 : 1}}
            >
              🛒 Add to Cart
            </button>
            <button 
              className="btn"
              onClick={handleWishlist}
              style={{
                width: '50px',
                padding: '0.75rem',
                backgroundColor: isWishlisted ? '#ff6b35' : '#ddd',
                color: isWishlisted ? 'white' : '#333',
                fontSize: '1.3rem'
              }}
            >
              ❤️
            </button>
          </div>

          <div style={{
            marginTop: '1.5rem',
            padding: '1rem',
            backgroundColor: '#f0f0f0',
            borderRadius: '4px',
            fontSize: '0.9rem',
            color: '#666'
          }}>
            <p><strong>Seller:</strong> {product.seller}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Free Shipping</strong> on orders over $50</p>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px'}}>
        <h2 style={{marginBottom: '1.5rem'}}>Customer Reviews</h2>
        <div style={{
          backgroundColor: '#f5f5f5',
          padding: '1.5rem',
          borderRadius: '4px',
          textAlign: 'center',
          color: '#999'
        }}>
          <p>Be the first to review this product!</p>
          <button className="btn btn-primary" style={{width: 'auto', marginTop: '1rem'}}>
            Write a Review
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductDetail
