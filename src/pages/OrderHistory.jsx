import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function OrderHistory({ user }) {
  const [orders, setOrders] = useState([])
  const [expandedOrder, setExpandedOrder] = useState(null)

  useEffect(() => {
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    setOrders(savedOrders)
  }, [])

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>💳 Transaction History</h1>

      {orders.length === 0 ? (
        <div style={{
          backgroundColor: 'white',
          padding: '3rem',
          borderRadius: '8px',
          textAlign: 'center',
          color: '#666'
        }}>
          <p style={{fontSize: '1.1rem', marginBottom: '1.5rem'}}>No transactions yet</p>
          <Link to="/shop" className="btn btn-primary" style={{display: 'inline-block', width: 'auto'}}>
            Browse Services
          </Link>
        </div>
      ) : (
        <div style={{
          backgroundColor: 'white',
          borderRadius: '8px',
          overflow: 'hidden'
        }}>
          {orders.map((order, idx) => (
            <div key={idx} style={{
              borderBottom: idx !== orders.length - 1 ? '1px solid #eee' : 'none'
            }}>
              <div
                onClick={() => setExpandedOrder(expandedOrder === idx ? null : idx)}
                style={{
                  padding: '1.5rem',
                  cursor: 'pointer',
                  backgroundColor: expandedOrder === idx ? '#f5f5f5' : 'white',
                  display: 'grid',
                  gridTemplateColumns: '2fr 1fr 1fr 1fr',
                  gap: '1rem',
                  alignItems: 'center'
                }}
              >
                <div>
                  <p style={{fontWeight: 'bold', marginBottom: '0.25rem'}}>Order {order.id}</p>
                  <p style={{fontSize: '0.9rem', color: '#666'}}>{order.date}</p>
                </div>
                <div>
                  <p style={{fontSize: '0.9rem', color: '#666'}}>Items</p>
                  <p style={{fontWeight: 'bold'}}>{order.items.length}</p>
                </div>
                <div>
                  <p style={{fontSize: '0.9rem', color: '#666'}}>Total</p>
                  <p style={{fontWeight: 'bold'}}>${order.total}</p>
                </div>
                <div style={{display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
                  <span style={{
                    backgroundColor: '#4caf50',
                    color: 'white',
                    padding: '0.25rem 0.75rem',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    fontWeight: 'bold'
                  }}>
                    {order.status}
                  </span>
                  <span style={{fontSize: '1.2rem', color: '#999'}}>
                    {expandedOrder === idx ? '▼' : '▶'}
                  </span>
                </div>
              </div>

              {expandedOrder === idx && (
                <div style={{
                  padding: '1.5rem',
                  backgroundColor: '#f9f9f9',
                  borderTop: '1px solid #eee'
                }}>
                  <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
                    <div>
                      <h3 style={{marginBottom: '1rem'}}>Shipping Address</h3>
                      <p><strong>{order.address.fullName}</strong></p>
                      <p>{order.address.street}</p>
                      <p>{order.address.city}, {order.address.state} {order.address.zipCode}</p>
                      <p>{order.address.country}</p>
                      <p style={{marginTop: '0.5rem', color: '#666'}}>Phone: {order.address.phone}</p>
                    </div>
                    <div>
                      <h3 style={{marginBottom: '1rem'}}>Estimated Delivery</h3>
                      <p style={{fontSize: '1.1rem', fontWeight: 'bold', color: '#ff6b35'}}>
                        {order.estimatedDelivery}
                      </p>
                      <p style={{color: '#666', marginTop: '1rem'}}>5-7 business days</p>
                    </div>
                  </div>

                  <h3 style={{marginTop: '1.5rem', marginBottom: '1rem'}}>Order Items</h3>
                  {order.items.map((item, itemIdx) => (
                    <div key={itemIdx} style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '0.75rem 0',
                      borderBottom: itemIdx !== order.items.length - 1 ? '1px solid #eee' : 'none'
                    }}>
                      <span>{item.name} × {item.quantity}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrderHistory
