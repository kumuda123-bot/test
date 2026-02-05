import React, { useState } from 'react'

function Statements() {
  const [statements] = useState([
    {month: 'January 2026', date: '2026-02-01', transactions: 12, amount: 5234.50},
    {month: 'December 2025', date: '2026-01-01', transactions: 15, amount: 4156.75},
    {month: 'November 2025', date: '2025-12-01', transactions: 10, amount: 3890.25}
  ])

  const [selectedStatement, setSelectedStatement] = useState(null)

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>📊 Account Statements</h1>

      <div style={{backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
        {statements.map((statement, idx) => (
          <div key={idx} style={{
            padding: '1.5rem',
            borderBottom: idx < statements.length - 1 ? '1px solid #eee' : 'none',
            display: 'grid',
            gridTemplateColumns: '1fr auto auto',
            alignItems: 'center',
            gap: '2rem'
          }}>
            <div>
              <p style={{fontWeight: '600', marginBottom: '0.25rem'}}>{statement.month}</p>
              <p style={{color: '#999', fontSize: '0.9rem'}}>{statement.transactions} transactions</p>
            </div>
            <p style={{fontWeight: '600', color: '#1976d2'}}>
              ${statement.amount.toFixed(2)}
            </p>
            <div style={{display: 'flex', gap: '0.5rem'}}>
              <button
                className="btn"
                onClick={() => setSelectedStatement(statement)}
                style={{padding: '0.5rem 1rem', backgroundColor: '#ddd', fontSize: '0.9rem'}}
              >
                View
              </button>
              <button className="btn" style={{padding: '0.5rem 1rem', backgroundColor: '#1976d2', color: 'white', fontSize: '0.9rem'}}>
                📥 Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedStatement && (
        <div style={{marginTop: '2rem', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <h2 style={{marginBottom: '1.5rem'}}>{selectedStatement.month} Statement Details</h2>
          <p style={{color: '#999', marginBottom: '1.5rem'}}>Sample transactions from this period:</p>
          {[...Array(5)].map((_, idx) => (
            <div key={idx} style={{
              padding: '1rem',
              borderBottom: '1px solid #eee',
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              <div>
                <p style={{fontWeight: '600'}}>Transaction {idx + 1}</p>
                <p style={{color: '#999', fontSize: '0.9rem'}}>2026-{String(idx + 1).padStart(2, '0')}-15</p>
              </div>
              <p style={{fontWeight: '600'}}>-${(Math.random() * 500).toFixed(2)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Statements
