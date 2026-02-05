import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Homepage from './pages/Homepage'
import Shopping from './pages/Shopping'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderHistory from './pages/OrderHistory'
import Profile from './pages/Profile'
import Wishlist from './pages/Wishlist'
import AdminDashboard from './pages/AdminDashboard'
import Dashboard from './pages/Dashboard'
import Transfer from './pages/Transfer'
import BillPay from './pages/BillPay'
import Investments from './pages/Investments'
import LoanCalculator from './pages/LoanCalculator'
import Statements from './pages/Statements'
import Security from './pages/Security'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])
  const [wishlist, setWishlist] = useState([])

  useEffect(() => {
    const savedUser = localStorage.getItem('user')
    const savedCart = localStorage.getItem('cart')
    const savedWishlist = localStorage.getItem('wishlist')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setIsLoggedIn(true)
    }
    if (savedCart) {
      setCart(JSON.parse(savedCart))
    }
    if (savedWishlist) {
      setWishlist(JSON.parse(savedWishlist))
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    setIsLoggedIn(true)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    setIsLoggedIn(false)
    setCart([])
    setWishlist([])
    localStorage.removeItem('user')
    localStorage.removeItem('cart')
  }

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id)
    let updatedCart
    if (existingItem) {
      updatedCart = cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    } else {
      updatedCart = [...cart, { ...product, quantity: 1 }]
    }
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter(item => item.id !== productId)
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const updateQuantity = (productId, quantity) => {
    const updatedCart = cart.map(item =>
      item.id === productId
        ? { ...item, quantity: Math.max(1, quantity) }
        : item
    )
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const addToWishlist = (product) => {
    const isWishlisted = wishlist.some(item => item.id === product.id)
    let updatedWishlist
    if (isWishlisted) {
      updatedWishlist = wishlist.filter(item => item.id !== product.id)
    } else {
      updatedWishlist = [...wishlist, product]
    }
    setWishlist(updatedWishlist)
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))
  }

  const removeFromWishlist = (productId) => {
    const updatedWishlist = wishlist.filter(item => item.id !== productId)
    setWishlist(updatedWishlist)
    localStorage.setItem('wishlist', JSON.stringify(updatedWishlist))
  }

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} user={user} onLogout={handleLogout} cartCount={cart.length} wishlistCount={wishlist.length} />
      <Routes>
        <Route path="/login" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} />
        <Route path="/signup" element={isLoggedIn ? <Navigate to="/dashboard" /> : <Signup onSignup={handleLogin} />} />
        <Route path="/" element={<Homepage isLoggedIn={isLoggedIn} user={user} />} />
        <Route path="/dashboard" element={isLoggedIn ? <Dashboard user={user} /> : <Navigate to="/login" />} />
        <Route path="/shop" element={isLoggedIn ? <Shopping addToCart={addToCart} cart={cart} /> : <Navigate to="/login" />} />
        <Route path="/product/:id" element={isLoggedIn ? <ProductDetail addToCart={addToCart} addToWishlist={addToWishlist} wishlist={wishlist} /> : <Navigate to="/login" />} />
        <Route path="/cart" element={isLoggedIn ? <Cart cart={cart} removeFromCart={removeFromCart} updateQuantity={updateQuantity} /> : <Navigate to="/login" />} />
        <Route path="/checkout" element={isLoggedIn ? <Checkout cart={cart} user={user} /> : <Navigate to="/login" />} />
        <Route path="/transactions" element={isLoggedIn ? <OrderHistory user={user} /> : <Navigate to="/login" />} />
        <Route path="/orders" element={isLoggedIn ? <OrderHistory user={user} /> : <Navigate to="/login" />} />
        <Route path="/profile" element={isLoggedIn ? <Profile user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/favorites" element={isLoggedIn ? <Wishlist wishlist={wishlist} removeFromWishlist={removeFromWishlist} addToCart={addToCart} /> : <Navigate to="/login" />} />
        <Route path="/transfer" element={isLoggedIn ? <Transfer user={user} /> : <Navigate to="/login" />} />
        <Route path="/billpay" element={isLoggedIn ? <BillPay /> : <Navigate to="/login" />} />
        <Route path="/investments" element={isLoggedIn ? <Investments /> : <Navigate to="/login" />} />
        <Route path="/loans" element={isLoggedIn ? <LoanCalculator /> : <Navigate to="/login" />} />
        <Route path="/statements" element={isLoggedIn ? <Statements /> : <Navigate to="/login" />} />
        <Route path="/security" element={isLoggedIn ? <Security /> : <Navigate to="/login" />} />
        <Route path="/admin" element={isLoggedIn && user?.email === 'admin@estore.com' ? <AdminDashboard /> : <Navigate to="/" />} />
      </Routes>
    </Router>
  )
}

export default App
