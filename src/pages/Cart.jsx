import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Cart({ cart, removeFromCart, updateQuantity }) {
  const navigate = useNavigate()
  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const processingFee = subtotal > 50 ? 0 : 5
  const tax = (subtotal * 0.08).toFixed(2)
  const total = (subtotal + processingFee + parseFloat(tax)).toFixed(2)

  const handleCheckout = () => {
    if (cart.length === 0) {
      alert('No applications added')
      return
    }
    navigate('/checkout')
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>📋 Banking Applications</h1>
      
      {cart.length === 0 ? (
        <div className="cart-container" style={{textAlign: 'center'}}>
          <p style={{marginBottom: '1.5rem', fontSize: '1.1rem'}}>No applications added yet</p>
          <Link to="/shop" className="btn btn-primary" style={{width: '200px', margin: '0 auto', display: 'inline-block'}}>
            Browse Services
          </Link>
        </div>
      ) : (
        <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem'}}>
          {/* Cart Items */}
          <div>
            <div className="cart-container">
              {cart.map(item => (
                <div key={item.id} className="cart-item" style={{display: 'grid', gridTemplateColumns: '1fr auto auto', alignItems: 'center'}}>
                  <div>
                    <div style={{fontSize: '1.1rem', fontWeight: 'bold'}}>{item.name}</div>
                    <div style={{color: '#666', fontSize: '0.9rem'}}>Annual Fee: ${item.price}</div>
                  </div>
                  <div style={{display: 'flex', alignItems: 'center', gap: '0.75rem'}}>
                    <button 
                      className="btn"
                      style={{padding: '0.25rem 0.5rem', backgroundColor: '#ddd', minWidth: '30px'}}
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => updateQuantity(item.id, Math.max(1, parseInt(e.target.value) || 1))}
                      style={{width: '50px', padding: '0.25rem', textAlign: 'center', border: '1px solid #ddd', borderRadius: '4px'}}
                    />
                    <button 
                      className="btn"
                      style={{padding: '0.25rem 0.5rem', backgroundColor: '#ddd', minWidth: '30px'}}
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                  <div style={{display: 'flex', gap: '1rem', alignItems: 'center'}}>
                    <div style={{minWidth: '100px', textAlign: 'right', fontWeight: 'bold'}}>
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                    <button 
                      className="btn"
                      style={{padding: '0.5rem 0.75rem', backgroundColor: '#f44336', color: 'white', fontSize: '0.9rem'}}
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{marginTop: '1rem', display: 'flex', gap: '1rem'}}>
              <Link to="/shop" className="btn" style={{backgroundColor: '#ddd', textDecoration: 'none', flex: 1, textAlign: 'center'}}>
                Browse More Services
              </Link>
              <button 
                className="btn"
                onClick={() => {
                  if (window.confirm('Remove all applications?')) {
                    cart.forEach(item => removeFromCart(item.id))
                  }
                }}
                style={{backgroundColor: '#f44336', color: 'white', flex: 1}}
              >
                Clear Applications
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', height: 'fit-content', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
            <h2 style={{marginBottom: '1.5rem', fontSize: '1.3rem'}}>Application Summary</h2>
            
            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.95rem', paddingBottom: '1rem', borderBottom: '1px solid #eee'}}>
              <span>Service Fees ({cart.reduce((sum, item) => sum + item.quantity, 0)} items)</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>

            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.95rem', paddingBottom: '1rem', borderBottom: '1px solid #eee'}}>
              <span>Processing Fee</span>
              <span>{processingFee === 0 ? <span style={{color: '#4caf50', fontWeight: 'bold'}}>WAIVED</span> : '$' + processingFee.toFixed(2)}</span>
            </div>

            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '0.95rem', paddingBottom: '1.5rem', borderBottom: '2px solid #1976d2'}}>
              <span>Tax (8%)</span>
              <span>${tax}</span>
            </div>

            <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '1.2rem', fontWeight: 'bold', color: '#1976d2'}}>
              <span>Total</span>
              <span>${total}</span>
            </div>

            {processingFee === 0 && subtotal > 0 && (
              <div style={{
                backgroundColor: '#e3f2fd',
                border: '1px solid #1976d2',
                padding: '0.75rem',
                borderRadius: '4px',
                marginBottom: '1.5rem',
                fontSize: '0.85rem',
                color: '#0d47a1'
              }}>
                ✓ Processing fee waived for services over $50!
              </div>
            )}

            {subtotal > 0 && subtotal <= 50 && (
              <div style={{
                backgroundColor: '#fff3cd',
                border: '1px solid #ffc107',
                padding: '0.75rem',
                borderRadius: '4px',
                marginBottom: '1.5rem',
                fontSize: '0.85rem',
                color: '#856404'
              }}>
                Add ${(50 - subtotal).toFixed(2)} more to waive processing fee!
              </div>
            )}

            <button
              className="btn btn-primary"
              onClick={handleCheckout}
              style={{width: '100%', marginBottom: '0.75rem'}}
            >
              Apply Now
            </button>

            <Link to="/shop" className="btn" style={{width: '100%', backgroundColor: '#ddd', textAlign: 'center', textDecoration: 'none', display: 'block'}}>
              Browse More Services
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

export default Cart
