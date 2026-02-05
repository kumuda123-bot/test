import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleLogin = (e) => {
    e.preventDefault()
    
    if (!email || !password) {
      setError('Please fill all fields')
      return
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]')
    const user = users.find(u => u.email === email && u.password === password)

    if (user) {
      setError('')
      onLogin({ name: user.name, email: user.email })
      navigate('/')
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <div className="form-container">
      <h2 style={{marginBottom: '1.5rem', textAlign: 'center'}}>Login</h2>
      {error && <div className="error-message">{error}</div>}
      <form onSubmit={handleLogin}>
        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>
        <button type="submit" className="btn btn-primary">Login</button>
      </form>
      <div className="link-text">
        Don't have account? <Link to="/signup">Sign up</Link>
      </div>
    </div>
  )
}

export default Login
