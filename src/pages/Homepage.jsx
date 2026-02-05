import React from 'react'
import { Link } from 'react-router-dom'

function Homepage({ isLoggedIn, user, isAdmin }) {
  return (
    <div className="container">
      {isLoggedIn ? (
        <>
          <div className="hero">
            <h1>Welcome back, {user?.name}! 👋</h1>
            <p>Manage your finances with ease and security</p>
            <div style={{display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '1.5rem'}}>
              <Link to="/shop" className="btn btn-primary" style={{display: 'inline-block', width: 'auto', padding: '0.75rem 2rem'}}>
                View Services
              </Link>
              <Link to="/orders" className="btn btn-primary" style={{display: 'inline-block', width: 'auto', padding: '0.75rem 2rem'}}>
                Transactions
              </Link>
              {isAdmin && (
                <Link to="/admin" className="btn btn-primary" style={{display: 'inline-block', width: 'auto', padding: '0.75rem 2rem', backgroundColor: '#1976d2'}}>
                  Admin Panel
                </Link>
              )}
            </div>
          </div>
          <div style={{marginTop: '2rem'}}>
            <h2 style={{textAlign: 'center', marginBottom: '2rem'}}>Banking Services</h2>
            <div className="products-grid">
              {[
                { icon: '💳', name: 'Accounts', desc: 'Checking, Savings & Money Market' },
                { icon: '💰', name: 'Loans', desc: 'Personal, Auto & Home Loans' },
                { icon: '💎', name: 'Credit Cards', desc: 'Premium & Student Cards' },
                { icon: '📈', name: 'Investments', desc: 'Stocks, Bonds & Funds' }
              ].map((cat, idx) => (
                <div key={idx} className="product-card">
                  <div className="product-image">{cat.icon}</div>
                  <div className="product-info">
                    <div className="product-name">{cat.name}</div>
                    <div className="product-description">{cat.desc}</div>
                    <Link to="/shop" className="btn-add-cart" style={{textDecoration: 'none', cursor: 'pointer'}}>Browse</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <div className="hero" style={{marginTop: '3rem'}}>
          <h1>Welcome to FastBank! 🏦</h1>
          <p>Your trusted partner for all banking needs</p>
          <div style={{display: 'flex', gap: '1rem', justifyContent: 'center'}}>
            <Link to="/login" className="btn btn-primary" style={{display: 'inline-block', width: 'auto', padding: '0.75rem 2rem'}}>
              Login
            </Link>
            <Link to="/signup" className="btn btn-primary" style={{display: 'inline-block', width: 'auto', padding: '0.75rem 2rem', backgroundColor: '#43a047'}}>
              Open Account
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Homepage
