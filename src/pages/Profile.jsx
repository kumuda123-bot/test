import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Profile({ user, onLogout }) {
  const navigate = useNavigate()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: '',
    state: ''
  })

  const handleSaveProfile = () => {
    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const userIndex = users.findIndex(u => u.email === user.email)
    if (userIndex !== -1) {
      users[userIndex] = { ...users[userIndex], ...formData }
      localStorage.setItem('users', JSON.stringify(users))
    }
    setIsEditing(false)
    alert('Profile updated successfully')
  }

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      onLogout()
      navigate('/login')
    }
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>My Profile</h1>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem'}}>
        {/* Profile Card */}
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px'}}>
          <div style={{
            fontSize: '3rem',
            width: '80px',
            height: '80px',
            backgroundColor: '#ff6b35',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '1.5rem',
            color: 'white'
          }}>
            👤
          </div>

          {!isEditing ? (
            <>
              <div style={{marginBottom: '1.5rem'}}>
                <p style={{color: '#666', marginBottom: '0.25rem'}}>Full Name</p>
                <p style={{fontSize: '1.1rem', fontWeight: 'bold'}}>{formData.name}</p>
              </div>
              <div style={{marginBottom: '1.5rem'}}>
                <p style={{color: '#666', marginBottom: '0.25rem'}}>Email</p>
                <p style={{fontSize: '1rem'}}>{formData.email}</p>
              </div>
              <div style={{marginBottom: '1.5rem'}}>
                <p style={{color: '#666', marginBottom: '0.25rem'}}>Phone</p>
                <p style={{fontSize: '1rem'}}>{formData.phone || 'Not added'}</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => setIsEditing(true)}
                style={{width: '100%', marginBottom: '1rem'}}
              >
                Edit Profile
              </button>
              <button
                className="btn"
                onClick={handleLogout}
                style={{width: '100%', backgroundColor: '#f44336', color: 'white'}}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={formData.email}
                  readOnly
                  style={{backgroundColor: '#f5f5f5'}}
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({...formData, city: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => setFormData({...formData, state: e.target.value})}
                  />
                </div>
              </div>
              <div style={{display: 'flex', gap: '1rem'}}>
                <button
                  className="btn btn-primary"
                  onClick={handleSaveProfile}
                  style={{flex: 1}}
                >
                  Save Changes
                </button>
                <button
                  className="btn"
                  onClick={() => setIsEditing(false)}
                  style={{flex: 1, backgroundColor: '#ddd'}}
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>

        {/* Statistics */}
        <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '1rem'}}>
          <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px'}}>
            <p style={{color: '#666', marginBottom: '0.5rem'}}>Total Orders</p>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#ff6b35'}}>
              {JSON.parse(localStorage.getItem('orders') || '[]').length}
            </p>
          </div>
          <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px'}}>
            <p style={{color: '#666', marginBottom: '0.5rem'}}>Member Since</p>
            <p style={{fontSize: '1.1rem', fontWeight: 'bold'}}>
              {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </p>
          </div>
          <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px'}}>
            <p style={{color: '#666', marginBottom: '0.5rem'}}>Account Status</p>
            <p style={{fontSize: '1.1rem', fontWeight: 'bold', color: '#4caf50'}}>✓ Active</p>
          </div>
          <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px'}}>
            <p style={{color: '#666', marginBottom: '0.5rem'}}>Wishlist Items</p>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: '#ff6b35'}}>
              {JSON.parse(localStorage.getItem('wishlist') || '[]').length}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile
