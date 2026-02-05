import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import StarRating from '../components/StarRating'

function Wishlist({ wishlist, removeFromWishlist, addToCart }) {
  const [notification, setNotification] = useState('')

  const handleAddToCart = (product) => {
    addToCart(product)
    setNotification(`${product.name} added to applications!`)
    setTimeout(() => setNotification(''), 2000)
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>⭐ Favorite Services</h1>
      {notification && <div className="success-message">{notification}</div>}

      {wishlist.length === 0 ? (
        <div style={{
          backgroundColor: 'white',
          padding: '3rem',
          borderRadius: '8px',
          textAlign: 'center',
          color: '#666'
        }}>
          <p style={{fontSize: '1.1rem', marginBottom: '1.5rem'}}>No favorite services saved</p>
          <Link to="/shop" className="btn btn-primary" style={{display: 'inline-block', width: 'auto'}}>
            Browse Services
          </Link>
        </div>
      ) : (
        <div className="products-grid">
          {wishlist.map(product => (
            <div key={product.id} className="product-card">
              <Link to={`/product/${product.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
                <div className="product-image">{product.emoji}</div>
              </Link>
              <div className="product-info">
                <Link to={`/product/${product.id}`} style={{textDecoration: 'none', color: 'inherit'}}>
                  <div className="product-name">{product.name}</div>
                </Link>
                <StarRating rating={product.rating} reviews={product.reviews} size="small" />
                <div style={{
                  display: 'flex',
                  gap: '0.5rem',
                  alignItems: 'center',
                  marginBottom: '0.5rem',
                  marginTop: '0.5rem'
                }}>
                  <span className="product-price">${product.price}</span>
                  <span style={{color: '#999', textDecoration: 'line-through', fontSize: '0.9rem'}}>
                    ${product.originalPrice}
                  </span>
                </div>
                <div style={{display: 'flex', gap: '0.5rem'}}>
                  <button
                    className="btn-add-cart"
                    onClick={() => handleAddToCart(product)}
                    style={{flex: 1}}
                  >
                    Apply Now
                  </button>
                  <button
                    className="btn"
                    onClick={() => removeFromWishlist(product.id)}
                    style={{
                      width: '50px',
                      backgroundColor: '#f44336',
                      color: 'white'
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Wishlist
