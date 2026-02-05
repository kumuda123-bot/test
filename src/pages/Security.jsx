import React, { useState } from 'react'

function Security() {
  const [twoFAEnabled, setTwoFAEnabled] = useState(true)
  const [devices] = useState([
    {name: 'Chrome on Windows', lastUsed: 'Today at 10:23 AM', trusted: true},
    {name: 'Safari on iPhone', lastUsed: 'Yesterday at 3:45 PM', trusted: true},
    {name: 'Firefox on Mac', lastUsed: '3 days ago', trusted: false}
  ])

  const [showChangePassword, setShowChangePassword] = useState(false)
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  })

  const handleChangePassword = () => {
    if (passwordData.newPassword === passwordData.confirmPassword && passwordData.newPassword.length > 0) {
      alert('Password changed successfully!')
      setPasswordData({currentPassword: '', newPassword: '', confirmPassword: ''})
      setShowChangePassword(false)
    } else {
      alert('Passwords do not match!')
    }
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>🔒 Security Settings</h1>

      {/* Security Score */}
      <div style={{
        background: 'linear-gradient(135deg, #4caf50 0%, #388e3c 100%)',
        color: 'white',
        padding: '2rem',
        borderRadius: '8px',
        marginBottom: '2rem',
        textAlign: 'center'
      }}>
        <p style={{opacity: 0.9, marginBottom: '0.5rem'}}>Account Security Score</p>
        <p style={{fontSize: '2.5rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>Strong 🛡️</p>
        <p style={{opacity: 0.9}}>Your account is well protected. Keep it this way!</p>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem'}}>
        {/* Password */}
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem'}}>
            <div>
              <h3 style={{marginBottom: '0.25rem'}}>Password</h3>
              <p style={{color: '#999', fontSize: '0.9rem'}}>Last changed 60 days ago</p>
            </div>
            <span style={{backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600'}}>
              ✓ Strong
            </span>
          </div>
          <button
            className="btn btn-primary"
            onClick={() => setShowChangePassword(!showChangePassword)}
            style={{width: '100%'}}
          >
            {showChangePassword ? '✕ Cancel' : 'Change Password'}
          </button>

          {showChangePassword && (
            <div style={{marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid #eee'}}>
              <div className="form-group">
                <label>Current Password</label>
                <input
                  type="password"
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input
                  type="password"
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                />
              </div>
              <div className="form-group">
                <label>Confirm Password</label>
                <input
                  type="password"
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                />
              </div>
              <button className="btn btn-primary" onClick={handleChangePassword} style={{width: '100%'}}>
                Update Password
              </button>
            </div>
          )}
        </div>

        {/* Two-Factor Authentication */}
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem'}}>
            <div>
              <h3 style={{marginBottom: '0.25rem'}}>Two-Factor Authentication</h3>
              <p style={{color: '#999', fontSize: '0.9rem'}}>Extra security layer for your account</p>
            </div>
            <span style={{backgroundColor: '#e8f5e9', color: '#2e7d32', padding: '0.25rem 0.75rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '600'}}>
              {twoFAEnabled ? '✓ Enabled' : '✗ Disabled'}
            </span>
          </div>
          <button
            className="btn"
            onClick={() => setTwoFAEnabled(!twoFAEnabled)}
            style={{width: '100%', backgroundColor: twoFAEnabled ? '#f44336' : '#4caf50', color: 'white'}}
          >
            {twoFAEnabled ? 'Disable 2FA' : 'Enable 2FA'}
          </button>
          <p style={{color: '#999', fontSize: '0.85rem', marginTop: '1rem'}}>
            When enabled, you'll need to verify your identity using your phone when logging in from new devices.
          </p>
        </div>
      </div>

      {/* Trusted Devices */}
      <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '2rem'}}>
        <h3 style={{marginBottom: '1.5rem'}}>🖥️ Trusted Devices</h3>
        <div style={{display: 'grid', gap: '1rem'}}>
          {devices.map((device, idx) => (
            <div key={idx} style={{
              padding: '1.5rem',
              border: '1px solid #eee',
              borderRadius: '8px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}>
              <div>
                <p style={{fontWeight: '600', marginBottom: '0.25rem'}}>{device.name}</p>
                <p style={{color: '#999', fontSize: '0.9rem'}}>Last used: {device.lastUsed}</p>
                <p style={{
                  marginTop: '0.5rem',
                  display: 'inline-block',
                  padding: '0.25rem 0.75rem',
                  borderRadius: '20px',
                  fontSize: '0.85rem',
                  backgroundColor: device.trusted ? '#e8f5e9' : '#fff3cd',
                  color: device.trusted ? '#2e7d32' : '#856404'
                }}>
                  {device.trusted ? '✓ Trusted' : '⚠️ Untrusted'}
                </p>
              </div>
              <button className="btn" style={{padding: '0.5rem 1rem', backgroundColor: '#f44336', color: 'white', fontSize: '0.9rem'}}>
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Security Alerts */}
      <div style={{backgroundColor: '#fff3cd', border: '1px solid #ffc107', padding: '1.5rem', borderRadius: '8px'}}>
        <p style={{fontWeight: '600', color: '#856404', marginBottom: '0.5rem'}}>⚠️ Recent Security Alerts</p>
        <ul style={{margin: 0, paddingLeft: '1.5rem', color: '#856404'}}>
          <li>Successful login from Chrome on Windows - Today 10:23 AM</li>
          <li>Password changed - 60 days ago</li>
          <li>Two-factor authentication enabled - 6 months ago</li>
        </ul>
      </div>
    </div>
  )
}

export default Security
