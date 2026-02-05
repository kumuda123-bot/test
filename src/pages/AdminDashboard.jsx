import React, { useState, useEffect } from 'react'
import { PRODUCTS } from '../data/products'

function AdminDashboard() {
  const [orders, setOrders] = useState([])
  const [users, setUsers] = useState([])
  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalOrders: 0,
    totalProducts: 0,
    totalUsers: 0
  })

  useEffect(() => {
    // Load orders and users
    const savedOrders = JSON.parse(localStorage.getItem('orders') || '[]')
    const savedUsers = JSON.parse(localStorage.getItem('users') || '[]')
    
    setOrders(savedOrders)
    setUsers(savedUsers)

    // Calculate stats
    const totalRevenue = savedOrders.reduce((sum, order) => sum + parseFloat(order.total), 0)
    setStats({
      totalRevenue: totalRevenue.toFixed(2),
      totalOrders: savedOrders.length,
      totalProducts: PRODUCTS.length,
      totalUsers: savedUsers.length
    })
  }, [])

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>📊 Admin Dashboard</h1>

      {/* Statistics Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '2rem'
      }}>
        <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <p style={{color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem'}}>Total Revenue</p>
          <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#4caf50'}}>${stats.totalRevenue}</p>
        </div>
        <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <p style={{color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem'}}>Total Orders</p>
          <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#ff6b35'}}>{stats.totalOrders}</p>
        </div>
        <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <p style={{color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem'}}>Total Products</p>
          <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#2196F3'}}>{stats.totalProducts}</p>
        </div>
        <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <p style={{color: '#666', marginBottom: '0.5rem', fontSize: '0.9rem'}}>Total Users</p>
          <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#9c27b0'}}>{stats.totalUsers}</p>
        </div>
      </div>

      {/* Recent Orders */}
      <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', marginBottom: '2rem'}}>
        <h2 style={{marginBottom: '1rem'}}>Recent Orders</h2>
        {orders.length === 0 ? (
          <p style={{color: '#666'}}>No orders yet</p>
        ) : (
          <div style={{overflowX: 'auto'}}>
            <table style={{width: '100%', borderCollapse: 'collapse'}}>
              <thead>
                <tr style={{borderBottom: '2px solid #eee'}}>
                  <th style={{textAlign: 'left', padding: '0.75rem'}}>Order ID</th>
                  <th style={{textAlign: 'left', padding: '0.75rem'}}>Date</th>
                  <th style={{textAlign: 'left', padding: '0.75rem'}}>Items</th>
                  <th style={{textAlign: 'left', padding: '0.75rem'}}>Total</th>
                  <th style={{textAlign: 'left', padding: '0.75rem'}}>Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(-5).reverse().map((order, idx) => (
                  <tr key={idx} style={{borderBottom: '1px solid #eee'}}>
                    <td style={{padding: '0.75rem'}}><strong>{order.id}</strong></td>
                    <td style={{padding: '0.75rem'}}>{order.date}</td>
                    <td style={{padding: '0.75rem'}}>{order.items.length}</td>
                    <td style={{padding: '0.75rem', fontWeight: 'bold'}}>${order.total}</td>
                    <td style={{padding: '0.75rem'}}>
                      <span style={{backgroundColor: '#4caf50', color: 'white', padding: '0.25rem 0.75rem', borderRadius: '4px', fontSize: '0.85rem'}}>
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Users List */}
      <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px'}}>
        <h2 style={{marginBottom: '1rem'}}>Registered Users</h2>
        {users.length === 0 ? (
          <p style={{color: '#666'}}>No users yet</p>
        ) : (
          <div style={{overflowX: 'auto'}}>
            <table style={{width: '100%', borderCollapse: 'collapse'}}>
              <thead>
                <tr style={{borderBottom: '2px solid #eee'}}>
                  <th style={{textAlign: 'left', padding: '0.75rem'}}>Name</th>
                  <th style={{textAlign: 'left', padding: '0.75rem'}}>Email</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, idx) => (
                  <tr key={idx} style={{borderBottom: '1px solid #eee'}}>
                    <td style={{padding: '0.75rem'}}><strong>{user.name}</strong></td>
                    <td style={{padding: '0.75rem'}}>{user.email}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminDashboard
