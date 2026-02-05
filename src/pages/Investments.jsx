import React, { useState } from 'react'
import { Link } from 'react-router-dom'

function Investments() {
  const [portfolio] = useState([
    {symbol: 'AAPL', name: 'Apple Inc.', shares: 10, price: 225.50, value: 2255.00, change: 5.2},
    {symbol: 'MSFT', name: 'Microsoft Corp.', shares: 5, price: 420.00, value: 2100.00, change: 8.1},
    {symbol: 'GOOGL', name: 'Alphabet Inc.', shares: 3, price: 140.25, value: 420.75, change: 3.5},
    {symbol: 'TSLA', name: 'Tesla Inc.', shares: 2, price: 245.00, value: 490.00, change: -2.1}
  ])

  const totalValue = portfolio.reduce((sum, inv) => sum + inv.value, 0)
  const totalGain = portfolio.reduce((sum, inv) => sum + (inv.value * inv.change / 100), 0)

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>💰 Investment Portfolio</h1>

      {/* Portfolio Overview */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem'}}>
        {[
          {label: 'Total Value', value: `$${totalValue.toFixed(2)}`, icon: '📊'},
          {label: 'Total Gain/Loss', value: `$${totalGain.toFixed(2)}`, icon: '📈', color: totalGain > 0 ? '#4caf50' : '#f44336'},
          {label: 'Return %', value: `${(totalGain/totalValue*100).toFixed(2)}%`, icon: '🎯', color: totalGain > 0 ? '#4caf50' : '#f44336'}
        ].map((stat, idx) => (
          <div key={idx} style={{
            background: idx === 0 ? 'linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)' : 'white',
            color: idx === 0 ? 'white' : 'black',
            padding: '1.5rem',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
          }}>
            <p style={{opacity: idx === 0 ? 0.9 : 1, color: idx === 0 ? 'inherit' : '#999', marginBottom: '0.5rem'}}>
              {stat.icon} {stat.label}
            </p>
            <p style={{fontSize: '1.8rem', fontWeight: 'bold', color: stat.color || 'inherit'}}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Holdings */}
      <h2 style={{marginBottom: '1.5rem', fontSize: '1.3rem'}}>📋 Your Holdings</h2>
      <div style={{backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)', marginBottom: '2rem'}}>
        <div style={{overflowX: 'auto'}}>
          <table style={{width: '100%', borderCollapse: 'collapse'}}>
            <thead>
              <tr style={{backgroundColor: '#f5f5f5', borderBottom: '2px solid #eee'}}>
                <th style={{padding: '1rem', textAlign: 'left'}}>Symbol</th>
                <th style={{padding: '1rem', textAlign: 'left'}}>Company</th>
                <th style={{padding: '1rem', textAlign: 'right'}}>Shares</th>
                <th style={{padding: '1rem', textAlign: 'right'}}>Price</th>
                <th style={{padding: '1rem', textAlign: 'right'}}>Value</th>
                <th style={{padding: '1rem', textAlign: 'right'}}>Change %</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((inv, idx) => (
                <tr key={idx} style={{borderBottom: idx < portfolio.length - 1 ? '1px solid #eee' : 'none'}}>
                  <td style={{padding: '1rem', fontWeight: '600', color: '#1976d2'}}>{inv.symbol}</td>
                  <td style={{padding: '1rem'}}>{inv.name}</td>
                  <td style={{padding: '1rem', textAlign: 'right'}}>{inv.shares}</td>
                  <td style={{padding: '1rem', textAlign: 'right'}}>${inv.price.toFixed(2)}</td>
                  <td style={{padding: '1rem', textAlign: 'right', fontWeight: '600'}}>${inv.value.toFixed(2)}</td>
                  <td style={{
                    padding: '1rem',
                    textAlign: 'right',
                    fontWeight: '600',
                    color: inv.change > 0 ? '#4caf50' : '#f44336'
                  }}>
                    {inv.change > 0 ? '📈' : '📉'} {inv.change}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Action Buttons */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2rem'}}>
        <button className="btn btn-primary" style={{padding: '1rem'}}>
          ➕ Buy Stocks
        </button>
        <button className="btn btn-primary" style={{padding: '1rem'}}>
          💸 Sell Stocks
        </button>
      </div>

      {/* Info Box */}
      <div style={{backgroundColor: '#f0f7ff', border: '1px solid #1976d2', padding: '1.5rem', borderRadius: '8px'}}>
        <p style={{fontWeight: '600', color: '#1976d2', marginBottom: '0.5rem'}}>💡 Investment Tips</p>
        <ul style={{margin: 0, paddingLeft: '1.5rem', color: '#0d47a1'}}>
          <li>Diversify your portfolio across different sectors</li>
          <li>Monitor your investments regularly</li>
          <li>Consider your risk tolerance before investing</li>
          <li>Consult with a financial advisor for personalized guidance</li>
        </ul>
      </div>
    </div>
  )
}

export default Investments
