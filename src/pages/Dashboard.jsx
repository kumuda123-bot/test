import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Dashboard({ user }) {
  const [accounts, setAccounts] = useState([])
  const [totalBalance, setTotalBalance] = useState(0)
  const [recentTransactions, setRecentTransactions] = useState([])

  useEffect(() => {
    // Load accounts from localStorage
    const savedAccounts = JSON.parse(localStorage.getItem('userAccounts_' + user?.email) || '[]')
    setAccounts(savedAccounts.length > 0 ? savedAccounts : [
      {
        id: 1,
        type: 'Checking',
        name: 'FastBank Checking',
        balance: 5234.50,
        accountNumber: '****1234',
        lastActivity: '2 hours ago'
      },
      {
        id: 2,
        type: 'Savings',
        name: 'Emergency Fund',
        balance: 15000.00,
        accountNumber: '****5678',
        lastActivity: '5 days ago',
        apy: 4.5
      }
    ])

    // Load transactions
    const savedTransactions = JSON.parse(localStorage.getItem('userTransactions_' + user?.email) || '[]')
    setRecentTransactions(savedTransactions.slice(0, 5))

    // Calculate total balance
    const total = savedAccounts.reduce((sum, acc) => sum + (acc.balance || 0), 0) || 20234.50
    setTotalBalance(total)
  }, [user])

  return (
    <div className="container">
      <div style={{marginBottom: '2rem'}}>
        <h1>Welcome, {user?.name?.split(' ')[0]}! 👋</h1>
        <p style={{color: '#666'}}>Here's your financial overview</p>
      </div>

      {/* Total Balance Card */}
      <div style={{
        background: 'linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)',
        color: 'white',
        padding: '3rem',
        borderRadius: '12px',
        marginBottom: '2rem',
        boxShadow: '0 8px 24px rgba(25, 118, 210, 0.3)'
      }}>
        <p style={{opacity: 0.9, marginBottom: '0.5rem'}}>Total Balance</p>
        <h2 style={{fontSize: '2.5rem', marginBottom: '2rem'}}>
          ${totalBalance.toLocaleString('en-US', {minimumFractionDigits: 2})}
        </h2>
        <div style={{display: 'flex', gap: '1rem', flexWrap: 'wrap'}}>
          <Link to="/transfer" className="btn" style={{backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none'}}>
            💸 Send Money
          </Link>
          <Link to="/billpay" className="btn" style={{backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none'}}>
            📄 Pay Bills
          </Link>
          <Link to="/shop" className="btn" style={{backgroundColor: 'rgba(255,255,255,0.2)', color: 'white', textDecoration: 'none'}}>
            ➕ Open Account
          </Link>
        </div>
      </div>

      <div style={{display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem', marginBottom: '2rem'}}>
        {/* Accounts */}
        <div>
          <h2 style={{marginBottom: '1.5rem', fontSize: '1.3rem'}}>💳 Your Accounts</h2>
          <div style={{display: 'grid', gap: '1rem'}}>
            {accounts.map(account => (
              <div key={account.id} style={{
                backgroundColor: 'white',
                padding: '1.5rem',
                borderRadius: '8px',
                border: 'none',
                boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 6px 16px rgba(0,0,0,0.12)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.08)'}
              >
                <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'start'}}>
                  <div>
                    <p style={{color: '#1976d2', fontWeight: 'bold', marginBottom: '0.25rem'}}>{account.type}</p>
                    <p style={{fontSize: '1.1rem', fontWeight: 'bold', marginBottom: '0.5rem'}}>{account.name}</p>
                    <p style={{color: '#999', fontSize: '0.9rem'}}>Account {account.accountNumber}</p>
                    <p style={{color: '#999', fontSize: '0.85rem', marginTop: '0.5rem'}}>Last activity: {account.lastActivity}</p>
                  </div>
                  <div style={{textAlign: 'right'}}>
                    <p style={{fontSize: '1.8rem', fontWeight: 'bold', color: '#1976d2'}}>
                      ${account.balance.toLocaleString('en-US', {minimumFractionDigits: 2})}
                    </p>
                    {account.apy && <p style={{color: '#4caf50', fontSize: '0.9rem', marginTop: '0.5rem'}}>APY {account.apy}%</p>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div>
          <h2 style={{marginBottom: '1.5rem', fontSize: '1.3rem'}}>⚡ Quick Actions</h2>
          <div style={{display: 'grid', gap: '1rem'}}>
            {[
              {icon: '📊', title: 'View Statements', link: '/statements'},
              {icon: '🔒', title: 'Security Settings', link: '/security'},
              {icon: '💰', title: 'Investments', link: '/investments'},
              {icon: '🎯', title: 'Savings Goals', link: '/goals'},
              {icon: '📞', title: 'Contact Support', link: '/support'},
              {icon: '⚙️', title: 'Account Settings', link: '/settings'}
            ].map((action, idx) => (
              <Link 
                key={idx}
                to={action.link}
                style={{
                  backgroundColor: 'white',
                  padding: '1rem',
                  borderRadius: '8px',
                  textDecoration: 'none',
                  color: 'black',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  transition: 'all 0.3s ease',
                  border: '1px solid #eee'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#1976d2'
                  e.currentTarget.style.backgroundColor = '#f0f7ff'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#eee'
                  e.currentTarget.style.backgroundColor = 'white'
                }}
              >
                <span style={{fontSize: '1.5rem'}}>{action.icon}</span>
                <span style={{fontWeight: '500'}}>{action.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Transactions */}
      <div>
        <h2 style={{marginBottom: '1.5rem', fontSize: '1.3rem'}}>📊 Recent Transactions</h2>
        <div style={{backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          {recentTransactions.length > 0 ? (
            <div>
              {recentTransactions.map((tx, idx) => (
                <div key={idx} style={{
                  padding: '1rem 1.5rem',
                  borderBottom: idx < recentTransactions.length - 1 ? '1px solid #eee' : 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <div>
                    <p style={{fontWeight: '600', marginBottom: '0.25rem'}}>{tx.description || 'Transaction'}</p>
                    <p style={{color: '#999', fontSize: '0.9rem'}}>{tx.date || 'Today'}</p>
                  </div>
                  <p style={{fontSize: '1rem', fontWeight: 'bold', color: tx.type === 'credit' ? '#4caf50' : '#f44336'}}>
                    {tx.type === 'credit' ? '+' : '-'}${Math.abs(tx.amount || 0).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div style={{padding: '2rem', textAlign: 'center', color: '#999'}}>
              <p>No transactions yet. Start by making a transfer!</p>
            </div>
          )}
        </div>
      </div>

      {/* Security Alert */}
      <div style={{
        backgroundColor: '#f0f7ff',
        border: '1px solid #1976d2',
        padding: '1.5rem',
        borderRadius: '8px',
        marginTop: '2rem'
      }}>
        <p style={{color: '#0d47a1', fontWeight: '600', marginBottom: '0.5rem'}}>✅ Account Security</p>
        <p style={{color: '#1976d2', fontSize: '0.95rem'}}>Your account is protected with 2FA and bank-level encryption. Last login: Today at 10:23 AM from Chrome on Windows</p>
      </div>
    </div>
  )
}

export default Dashboard
