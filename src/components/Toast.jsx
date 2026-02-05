import React from 'react'

function Toast({ message, type = 'success', visible = true }) {
  if (!visible) return null
  
  const bgColor = type === 'success' ? '#4caf50' : type === 'error' ? '#f44336' : '#2196F3'
  
  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      backgroundColor: bgColor,
      color: 'white',
      padding: '1rem 1.5rem',
      borderRadius: '4px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
      zIndex: 1000,
      animation: 'slideIn 0.3s ease-in-out'
    }}>
      {message}
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(400px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  )
}

export default Toast
