import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Transfer({ user }) {
  const navigate = useNavigate()
  const [step, setStep] = useState(1)
  const [fromAccount, setFromAccount] = useState('checking')
  const [transferData, setTransferData] = useState({
    amount: '',
    recipientName: '',
    recipientAccount: '',
    recipientBank: '',
    notes: '',
    transferType: 'internal' // internal or external
  })
  const [confirmData, setConfirmData] = useState(null)

  const accounts = [
    {id: 'checking', name: 'FastBank Checking', balance: 5234.50},
    {id: 'savings', name: 'Emergency Fund', balance: 15000.00}
  ]

  const handleTransfer = () => {
    if (!transferData.amount || !transferData.recipientName || !transferData.recipientAccount) {
      alert('Please fill all required fields')
      return
    }

    const amount = parseFloat(transferData.amount)
    const fromAccountObj = accounts.find(a => a.id === fromAccount)

    if (amount > fromAccountObj.balance) {
      alert('Insufficient funds')
      return
    }

    setConfirmData({
      ...transferData,
      amount,
      fromAccount: fromAccountObj.name,
      date: new Date().toLocaleString()
    })
    setStep(2)
  }

  const handleConfirm = () => {
    // Save transaction
    const transactions = JSON.parse(localStorage.getItem('userTransactions_' + user?.email) || '[]')
    transactions.unshift({
      description: `Transfer to ${transferData.recipientName}`,
      amount: parseFloat(transferData.amount),
      type: 'debit',
      date: new Date().toLocaleString(),
      status: 'completed'
    })
    localStorage.setItem('userTransactions_' + user?.email, JSON.stringify(transactions))

    setStep(3)
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>💸 Send Money</h1>

      {step === 1 && (
        <div style={{maxWidth: '500px', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <p style={{marginBottom: '1rem', color: '#666'}}>Step 1 of 2: Transfer Details</p>

          <div className="form-group">
            <label>From Account</label>
            <select
              value={fromAccount}
              onChange={(e) => setFromAccount(e.target.value)}
              style={{padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', width: '100%', fontSize: '1rem'}}
            >
              {accounts.map(acc => (
                <option key={acc.id} value={acc.id}>
                  {acc.name} - Balance: ${acc.balance.toFixed(2)}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label>Transfer Type</label>
            <div style={{display: 'flex', gap: '1rem'}}>
              {[
                {value: 'internal', label: '🏦 To Another FastBank Account'},
                {value: 'external', label: '🔗 To Other Bank'}
              ].map(type => (
                <button
                  key={type.value}
                  onClick={() => setTransferData({...transferData, transferType: type.value})}
                  style={{
                    flex: 1,
                    padding: '1rem',
                    border: transferData.transferType === type.value ? '2px solid #1976d2' : '1px solid #ddd',
                    backgroundColor: transferData.transferType === type.value ? '#f0f7ff' : 'white',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontWeight: transferData.transferType === type.value ? '600' : '400'
                  }}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label>Recipient Name *</label>
            <input
              type="text"
              placeholder="John Doe"
              value={transferData.recipientName}
              onChange={(e) => setTransferData({...transferData, recipientName: e.target.value})}
            />
          </div>

          <div className="form-group">
            <label>{transferData.transferType === 'internal' ? 'Recipient Account Number' : 'Account Number'} *</label>
            <input
              type="text"
              placeholder={transferData.transferType === 'internal' ? '1234567890' : '9876543210'}
              value={transferData.recipientAccount}
              onChange={(e) => setTransferData({...transferData, recipientAccount: e.target.value})}
            />
          </div>

          {transferData.transferType === 'external' && (
            <div className="form-group">
              <label>Routing Number *</label>
              <input
                type="text"
                placeholder="021000021"
                value={transferData.recipientBank}
                onChange={(e) => setTransferData({...transferData, recipientBank: e.target.value})}
              />
            </div>
          )}

          <div className="form-group">
            <label>Amount *</label>
            <div style={{position: 'relative'}}>
              <span style={{position: 'absolute', left: '0.75rem', top: '0.75rem', fontSize: '1.1rem'}}>$</span>
              <input
                type="number"
                placeholder="0.00"
                value={transferData.amount}
                onChange={(e) => setTransferData({...transferData, amount: e.target.value})}
                style={{paddingLeft: '1.75rem'}}
              />
            </div>
          </div>

          <div className="form-group">
            <label>Notes (optional)</label>
            <textarea
              placeholder="Add a note for yourself or the recipient..."
              value={transferData.notes}
              onChange={(e) => setTransferData({...transferData, notes: e.target.value})}
              style={{padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', width: '100%', fontFamily: 'inherit', resize: 'vertical', minHeight: '80px'}}
            />
          </div>

          <button
            className="btn btn-primary"
            onClick={handleTransfer}
            style={{width: '100%'}}
          >
            Continue to Review
          </button>
        </div>
      )}

      {step === 2 && confirmData && (
        <div style={{maxWidth: '500px', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <p style={{marginBottom: '1.5rem', color: '#666'}}>Step 2 of 2: Review & Confirm</p>

          <div style={{backgroundColor: '#f5f5f5', padding: '1.5rem', borderRadius: '8px', marginBottom: '1.5rem'}}>
            <div style={{display: 'grid', gap: '1rem'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{color: '#666'}}>From Account:</span>
                <span style={{fontWeight: '600'}}>{confirmData.fromAccount}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{color: '#666'}}>To:</span>
                <span style={{fontWeight: '600'}}>{confirmData.recipientName}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between', borderTop: '1px solid #ddd', paddingTop: '1rem', marginTop: '1rem'}}>
                <span style={{color: '#666', fontSize: '1.1rem'}}>Amount:</span>
                <span style={{fontWeight: '700', fontSize: '1.3rem', color: '#1976d2'}}>${confirmData.amount.toFixed(2)}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{color: '#666'}}>Estimated Delivery:</span>
                <span style={{fontWeight: '600'}}>1-2 Business Days</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{color: '#666'}}>Date & Time:</span>
                <span style={{fontWeight: '600'}}>{confirmData.date}</span>
              </div>
            </div>
          </div>

          <div style={{backgroundColor: '#e3f2fd', border: '1px solid #1976d2', padding: '1rem', borderRadius: '4px', marginBottom: '1.5rem', fontSize: '0.9rem'}}>
            <p style={{color: '#0d47a1', margin: 0}}>🔒 This transfer will be processed securely and cannot be reversed once confirmed.</p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
            <button
              className="btn"
              onClick={() => setStep(1)}
              style={{backgroundColor: '#ddd'}}
            >
              Back
            </button>
            <button
              className="btn btn-primary"
              onClick={handleConfirm}
            >
              Confirm Transfer
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div style={{maxWidth: '500px', backgroundColor: 'white', padding: '2rem', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <div style={{fontSize: '4rem', marginBottom: '1rem'}}>✅</div>
          <h2 style={{color: '#4caf50', marginBottom: '1rem'}}>Transfer Successful!</h2>
          <p style={{color: '#666', marginBottom: '1.5rem'}}>
            ${confirmData.amount.toFixed(2)} has been sent to {confirmData.recipientName}
          </p>
          <p style={{color: '#999', fontSize: '0.9rem', marginBottom: '2rem'}}>
            Confirmation ID: TXN-{Math.random().toString(36).substr(2, 9).toUpperCase()}
          </p>
          <button
            className="btn btn-primary"
            onClick={() => navigate('/dashboard')}
            style={{width: '100%'}}
          >
            Back to Dashboard
          </button>
        </div>
      )}
    </div>
  )
}

export default Transfer
