import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Navbar({ isLoggedIn, user, onLogout, cartCount = 0, wishlistCount = 0 }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  return (
    <nav className="navbar">
      <Link to="/" style={{textDecoration: 'none', color: 'white'}}>
        <div className="navbar-brand">🏦 FastBank</div>
      </Link>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        {isLoggedIn && <li><Link to="/dashboard">Dashboard</Link></li>}
        {isLoggedIn && <li><Link to="/transfer">💸 Transfer</Link></li>}
        {isLoggedIn && <li><Link to="/billpay">📄 Bills</Link></li>}
        {isLoggedIn && <li><Link to="/investments">💰 Invest</Link></li>}
        {isLoggedIn && <li><Link to="/loans">🏦 Loans</Link></li>}
        {isLoggedIn && <li><Link to="/shop">Services</Link></li>}
        {isLoggedIn && <li><Link to="/cart">📋 Applications ({cartCount})</Link></li>}
        {isLoggedIn && <li><Link to="/transactions">💳 History</Link></li>}
        {isLoggedIn && <li><Link to="/profile">👤 Account</Link></li>}
        {isLoggedIn && <li><span style={{color: '#64b5f6'}}>{user?.name}</span></li>}
        {!isLoggedIn ? (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Open Account</Link></li>
          </>
        ) : (
          <li><button className="btn btn-primary" onClick={handleLogout} style={{padding: '0.5rem 1rem', width: 'auto', fontSize: '0.9rem'}}>Logout</button></li>
        )}
      </ul>
    </nav>
  )
}

export default Navbar
