import React, { useState } from 'react'

function BillPay() {
  const [bills, setBills] = useState([
    {id: 1, biller: 'Electric Company', dueDate: '2026-02-15', amount: 120.50, status: 'unpaid'},
    {id: 2, biller: 'Internet Provider', dueDate: '2026-02-20', amount: 59.99, status: 'paid'},
    {id: 3, biller: 'Water Utility', dueDate: '2026-02-25', amount: 45.00, status: 'unpaid'}
  ])

  const [showAddBill, setShowAddBill] = useState(false)
  const [newBill, setNewBill] = useState({
    biller: '',
    accountNumber: '',
    amount: '',
    dueDate: '',
    frequency: 'once'
  })

  const handleAddBill = () => {
    if (newBill.biller && newBill.amount && newBill.dueDate) {
      setBills([...bills, {
        id: Date.now(),
        biller: newBill.biller,
        dueDate: newBill.dueDate,
        amount: parseFloat(newBill.amount),
        status: 'unpaid'
      }])
      setNewBill({biller: '', accountNumber: '', amount: '', dueDate: '', frequency: 'once'})
      setShowAddBill(false)
      alert('Bill added successfully!')
    }
  }

  const handlePayBill = (id) => {
    setBills(bills.map(b => b.id === id ? {...b, status: 'paid'} : b))
    alert('Bill payment scheduled!')
  }

  const totalDue = bills.filter(b => b.status === 'unpaid').reduce((sum, b) => sum + b.amount, 0)

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>📄 Pay Bills</h1>

      {/* Summary */}
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2rem'}}>
        {[
          {label: 'Total Due', value: `$${totalDue.toFixed(2)}`, color: '#1976d2'},
          {label: 'Bills This Month', value: bills.length, color: '#0d47a1'},
          {label: 'Paid This Month', value: bills.filter(b => b.status === 'paid').length, color: '#4caf50'}
        ].map((stat, idx) => (
          <div key={idx} style={{
            backgroundColor: 'white',
            padding: '1.5rem',
            borderRadius: '8px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.08)'
          }}>
            <p style={{color: '#999', marginBottom: '0.5rem'}}>{stat.label}</p>
            <p style={{fontSize: '2rem', fontWeight: 'bold', color: stat.color}}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Action Button */}
      <button
        className="btn btn-primary"
        onClick={() => setShowAddBill(!showAddBill)}
        style={{marginBottom: '2rem'}}
      >
        {showAddBill ? '✕ Cancel' : '➕ Add Bill'}
      </button>

      {/* Add Bill Form */}
      {showAddBill && (
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', marginBottom: '2rem', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <h3 style={{marginBottom: '1.5rem'}}>Add New Bill</h3>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem'}}>
            <div className="form-group">
              <label>Biller Name *</label>
              <input
                type="text"
                placeholder="Company name"
                value={newBill.biller}
                onChange={(e) => setNewBill({...newBill, biller: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Account Number</label>
              <input
                type="text"
                placeholder="Account #"
                value={newBill.accountNumber}
                onChange={(e) => setNewBill({...newBill, accountNumber: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Amount *</label>
              <input
                type="number"
                placeholder="0.00"
                value={newBill.amount}
                onChange={(e) => setNewBill({...newBill, amount: e.target.value})}
              />
            </div>
            <div className="form-group">
              <label>Due Date *</label>
              <input
                type="date"
                value={newBill.dueDate}
                onChange={(e) => setNewBill({...newBill, dueDate: e.target.value})}
              />
            </div>
            <div className="form-group" style={{gridColumn: '1 / -1'}}>
              <label>Frequency</label>
              <select
                value={newBill.frequency}
                onChange={(e) => setNewBill({...newBill, frequency: e.target.value})}
                style={{padding: '0.75rem', border: '1px solid #ddd', borderRadius: '4px', width: '100%'}}
              >
                <option value="once">Pay Once</option>
                <option value="monthly">Monthly</option>
                <option value="quarterly">Quarterly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleAddBill} style={{width: '100%', marginTop: '1rem'}}>
            Add Bill
          </button>
        </div>
      )}

      {/* Bills List */}
      <div style={{backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
        {bills.map((bill, idx) => (
          <div key={bill.id} style={{
            padding: '1.5rem',
            borderBottom: idx < bills.length - 1 ? '1px solid #eee' : 'none',
            display: 'grid',
            gridTemplateColumns: '1fr auto auto',
            alignItems: 'center',
            gap: '2rem'
          }}>
            <div>
              <p style={{fontWeight: '600', marginBottom: '0.25rem'}}>{bill.biller}</p>
              <p style={{color: '#999', fontSize: '0.9rem'}}>Due: {new Date(bill.dueDate).toLocaleDateString()}</p>
              <p style={{
                display: 'inline-block',
                marginTop: '0.5rem',
                padding: '0.25rem 0.75rem',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: '600',
                backgroundColor: bill.status === 'paid' ? '#e8f5e9' : '#fff3cd',
                color: bill.status === 'paid' ? '#2e7d32' : '#856404'
              }}>
                {bill.status === 'paid' ? '✓ Paid' : '⏳ Unpaid'}
              </p>
            </div>
            <p style={{fontSize: '1.3rem', fontWeight: 'bold', color: '#1976d2'}}>
              ${bill.amount.toFixed(2)}
            </p>
            {bill.status === 'unpaid' && (
              <button
                className="btn btn-primary"
                onClick={() => handlePayBill(bill.id)}
                style={{padding: '0.75rem 1.5rem', whiteSpace: 'nowrap'}}
              >
                Pay Now
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

export default BillPay
