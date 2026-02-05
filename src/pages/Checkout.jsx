import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Checkout({ cart, user }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1) // 1: Address, 2: Payment, 3: Confirmation
  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States'
  })
  const [payment, setPayment] = useState({
    accountType: 'checking',
    accountNumber: '',
    routingNumber: '',
    ssn: ''
  })
  const [orderId, setOrderId] = useState(null)

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const processingFee = total > 50 ? 0 : 5
  const tax = (total * 0.08).toFixed(2)
  const grandTotal = (parseFloat(total) + processingFee + parseFloat(tax)).toFixed(2)

  const validateAddress = () => {
    if (!address.fullName || !address.phone || !address.street || !address.city || !address.state || !address.zipCode) {
      alert('Please fill all address fields')
      return false
    }
    return true
  }

  const validatePayment = () => {
    if (!payment.accountType || !payment.accountNumber || !payment.routingNumber || !payment.ssn) {
      alert('Please fill all account details')
      return false
    }
    if (payment.accountNumber.length !== 12) {
      alert('Account number must be 12 digits')
      return false
    }
    return true
  }

  const handlePlaceOrder = () => {
    if (!validatePayment()) return

    const order = {
      id: 'APP-' + Date.now(),
      date: new Date().toLocaleDateString(),
      items: cart,
      address,
      total: grandTotal,
      status: 'Approved',
      estimatedActivation: new Date(Date.now() + 3*24*60*60*1000).toLocaleDateString()
    }

    // Save order to localStorage
    const orders = JSON.parse(localStorage.getItem('orders') || '[]')
    orders.push(order)
    localStorage.setItem('orders', JSON.stringify(orders))
    setOrderId(order.id)
    setStep(3)
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>Complete Your Application</h1>

      {/* Progress Steps */}
      <div style={{
        display: 'flex',
        gap: '2rem',
        marginBottom: '2rem',
        justifyContent: 'center'
      }}>
        {[1, 2, 3].map(s => (
          <div key={s} style={{
            textAlign: 'center',
            opacity: s <= step ? 1 : 0.5
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: s <= step ? '#1976d2' : '#ddd',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 0.5rem',
              fontWeight: 'bold'
            }}>
              {s}
            </div>
            <p style={{fontSize: '0.9rem'}}>
              {s === 1 ? 'Personal Info' : s === 2 ? 'Bank Account' : 'Confirmation'}
            </p>
          </div>
        ))}
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem'}}>
        {/* Main Content */}
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px'}}>
          {step === 1 && (
            <div>
              <h2 style={{marginBottom: '1.5rem'}}>Personal Information</h2>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
                <div className="form-group">
                  <label>Full Name</label>
                  <input
                    type="text"
                    value={address.fullName}
                    onChange={(e) => setAddress({...address, fullName: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={address.phone}
                    onChange={(e) => setAddress({...address, phone: e.target.value})}
                  />
                </div>
                <div className="form-group" style={{gridColumn: '1 / -1'}}>
                  <label>Residential Address</label>
                  <input
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress({...address, street: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>City</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({...address, city: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>State</label>
                  <input
                    type="text"
                    value={address.state}
                    onChange={(e) => setAddress({...address, state: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Zip Code</label>
                  <input
                    type="text"
                    value={address.zipCode}
                    onChange={(e) => setAddress({...address, zipCode: e.target.value})}
                  />
                </div>
                <div className="form-group">
                  <label>Country</label>
                  <input
                    type="text"
                    value={address.country}
                    readOnly
                  />
                </div>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => validateAddress() && setStep(2)}
                style={{marginTop: '1.5rem'}}
              >
                Continue to Bank Account
              </button>
            </div>
          )}

          {step === 2 && (
            <div>
              <h2 style={{marginBottom: '1.5rem'}}>Bank Account Information</h2>
              <div style={{display: 'grid', gridTemplateColumns: '1fr', gap: '1rem'}}>
                <div className="form-group">
                  <label>Account Type</label>
                  <select
                    value={payment.accountType}
                    onChange={(e) => setPayment({...payment, accountType: e.target.value})}
                  >
                    <option value="checking">Checking Account</option>
                    <option value="savings">Savings Account</option>
                    <option value="business">Business Account</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Account Number</label>
                  <input
                    type="text"
                    placeholder="000000000000"
                    maxLength="12"
                    value={payment.accountNumber}
                    onChange={(e) => setPayment({...payment, accountNumber: e.target.value.replace(/\D/g, '')})}
                  />
                </div>
                <div className="form-group">
                  <label>Routing Number</label>
                  <input
                    type="text"
                    placeholder="000000000"
                    maxLength="9"
                    value={payment.routingNumber}
                    onChange={(e) => setPayment({...payment, routingNumber: e.target.value.replace(/\D/g, '')})}
                  />
                </div>
                <div className="form-group">
                  <label>Social Security Number (for verification)</label>
                  <input
                    type="password"
                    placeholder="XXX-XX-XXXX"
                    maxLength="11"
                    value={payment.ssn}
                    onChange={(e) => setPayment({...payment, ssn: e.target.value})}
                  />
                </div>
              </div>
              <div style={{display: 'flex', gap: '1rem', marginTop: '1.5rem'}}>
                <button
                  className="btn"
                  onClick={() => setStep(1)}
                  style={{flex: 1, backgroundColor: '#ddd'}}
                >
                  Back
                </button>
                <button
                  className="btn btn-primary"
                  onClick={handlePlaceOrder}
                  style={{flex: 1}}
                >
                  Place Order - ${grandTotal}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div style={{textAlign: 'center'}}>
              <div style={{fontSize: '3rem', marginBottom: '1rem'}}>✅</div>
              <h2 style={{marginBottom: '0.5rem'}}>Application Approved!</h2>
              <p style={{fontSize: '1.1rem', marginBottom: '1rem'}}>Welcome to FastBank</p>
              <div style={{
                backgroundColor: '#e3f2fd',
                padding: '1.5rem',
                borderRadius: '4px',
                marginBottom: '1.5rem'
              }}>
                <p style={{fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>Application ID: {orderId}</p>
                <p style={{color: '#666'}}>Your account will be active within 3 business days</p>
              </div>
              <button
                className="btn btn-primary"
                onClick={() => {
                  localStorage.removeItem('cart')
                  navigate('/orders')
                }}
              >
                View Applications
              </button>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', height: 'fit-content'}}>
          <h3 style={{marginBottom: '1rem'}}>Application Summary</h3>
          <div style={{maxHeight: '300px', overflowY: 'auto', marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid #eee'}}>
            {cart.map(item => (
              <div key={item.id} style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem'}}>
                <span>{item.name} × {item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem'}}>
            <span>Service Fees</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem', fontSize: '0.9rem'}}>
            <span>Processing Fee</span>
            <span>{processingFee === 0 ? 'WAIVED' : '$' + processingFee.toFixed(2)}</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', fontSize: '0.9rem', paddingBottom: '1rem', borderBottom: '1px solid #eee'}}>
            <span>Tax (8%)</span>
            <span>${tax}</span>
          </div>
          <div style={{display: 'flex', justifyContent: 'space-between', fontSize: '1.1rem', fontWeight: 'bold', color: '#1976d2'}}>
            <span>Total</span>
            <span>${grandTotal}</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Checkout
