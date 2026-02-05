import React, { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { PRODUCTS, CATEGORIES } from '../data/products'
import StarRating from '../components/StarRating'

function Shopping({ addToCart, cart }) {
  const [notification, setNotification] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('popular')
  const [priceRange, setPriceRange] = useState([0, 300])

  const filteredProducts = useMemo(() => {
    let filtered = PRODUCTS

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(p => p.category === selectedCategory)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.description.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    // Filter by price range
    filtered = filtered.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1])

    // Sort
    if (sortBy === 'price-low') {
      filtered.sort((a, b) => a.price - b.price)
    } else if (sortBy === 'price-high') {
      filtered.sort((a, b) => b.price - a.price)
    } else if (sortBy === 'rating') {
      filtered.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'newest') {
      filtered.sort((a, b) => b.id - a.id)
    }

    return filtered
  }, [selectedCategory, searchTerm, sortBy, priceRange])

  const handleAddToCart = (product) => {
    addToCart(product)
    setNotification(`${product.name} added to cart!`)
    setTimeout(() => setNotification(''), 2000)
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>💼 Banking Services</h1>
      {notification && <div className="success-message">{notification}</div>}

      <div style={{display: 'flex', gap: '2rem', marginBottom: '2rem'}}>
        {/* Sidebar Filters */}
        <div style={{
          width: '250px',
          backgroundColor: 'white',
          padding: '1.5rem',
          borderRadius: '8px',
          height: 'fit-content',
          boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
        }}>
          {/* Search */}
          <div style={{marginBottom: '1.5rem'}}>
            <h3 style={{marginBottom: '0.75rem', fontSize: '1rem'}}>Search</h3>
            <input
              type="text"
              placeholder="Search services..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '0.9rem'
              }}
            />
          </div>

          {/* Service Types */}
          <div style={{marginBottom: '1.5rem'}}>
            <h3 style={{marginBottom: '0.75rem', fontSize: '1rem'}}>Service Type</h3>
            {CATEGORIES.map(cat => (
              <div key={cat} style={{marginBottom: '0.5rem'}}>
                <label style={{display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem'}}>
                  <input
                    type="radio"
                    checked={selectedCategory === cat}
                    onChange={() => setSelectedCategory(cat)}
                  />
                  {cat}
                </label>
              </div>
            ))}
          </div>

          {/* Fee Range */}
          <div style={{marginBottom: '1.5rem'}}>
            <h3 style={{marginBottom: '0.75rem', fontSize: '1rem'}}>Annual Fee</h3>
            <div style={{display: 'flex', gap: '0.5rem', alignItems: 'center', fontSize: '0.9rem'}}>
              <input
                type="range"
                min="0"
                max="300"
                value={priceRange[0]}
                onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                style={{flex: 1}}
              />
            </div>
            <div style={{display: 'flex', gap: '0.5rem', marginTop: '0.5rem', fontSize: '0.9rem'}}>
              <input
                type="range"
                min="0"
                max="300"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                style={{flex: 1}}
              />
            </div>
            <div style={{marginTop: '0.5rem', fontSize: '0.9rem'}}>
              ${priceRange[0]} - ${priceRange[1]}
            </div>
          </div>

          {/* Sort */}
          <div>
            <h3 style={{marginBottom: '0.75rem', fontSize: '1rem'}}>Sort By</h3>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #ddd',
                borderRadius: '4px',
                fontSize: '0.9rem'
              }}
            >
              <option value="popular">Popular</option>
              <option value="newest">Newest</option>
              <option value="price-low">Fee: Low to High</option>
              <option value="price-high">Fee: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>

        {/* Services */}
        <div style={{flex: 1}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem'}}>
            <p style={{color: '#666'}}>
              Showing <strong>{filteredProducts.length}</strong> services
            </p>
            <Link to="/cart" className="btn btn-primary" style={{width: 'auto', padding: '0.5rem 1rem'}}>
              📋 Applications ({cart.length})
            </Link>
          </div>

          {filteredProducts.length === 0 ? (
            <div style={{
              backgroundColor: 'white',
              padding: '3rem',
              borderRadius: '8px',
              textAlign: 'center',
              color: '#666'
            }}>
              <p style={{fontSize: '1.1rem', marginBottom: '1rem'}}>No services found</p>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('All')
                  setPriceRange([0, 300])
                }}
                style={{width: 'auto'}}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map(product => (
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
                    <div style={{color: product.inStock ? '#4caf50' : '#f44336', fontSize: '0.85rem', marginBottom: '0.5rem'}}>
                      {product.inStock ? '✓ Available' : '✗ Unavailable'}
                    </div>
                    <button
                      className="btn-add-cart"
                      onClick={() => handleAddToCart(product)}
                      disabled={!product.inStock}
                      style={{opacity: !product.inStock ? 0.5 : 1}}
                    >
                      Apply Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Shopping
