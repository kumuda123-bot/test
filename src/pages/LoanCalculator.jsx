import React, { useState, useEffect } from 'react'

function LoanCalculator() {
  const [loanData, setLoanData] = useState({
    amount: 250000,
    rate: 6.5,
    term: 30
  })
  const [monthlyPayment, setMonthlyPayment] = useState(0)
  const [totalPayment, setTotalPayment] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)

  useEffect(() => {
    calculateLoan()
  }, [loanData])

  const calculateLoan = () => {
    const principal = parseFloat(loanData.amount)
    const monthlyRate = parseFloat(loanData.rate) / 100 / 12
    const numberOfPayments = parseInt(loanData.term) * 12

    if (monthlyRate === 0) {
      const monthly = principal / numberOfPayments
      setMonthlyPayment(monthly)
      setTotalPayment(principal)
      setTotalInterest(0)
    } else {
      const monthly = (principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) / 
                      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)
      const total = monthly * numberOfPayments
      
      setMonthlyPayment(monthly)
      setTotalPayment(total)
      setTotalInterest(total - principal)
    }
  }

  return (
    <div className="container">
      <h1 style={{marginBottom: '2rem'}}>🏦 Loan Calculator</h1>

      <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem'}}>
        {/* Calculator */}
        <div style={{backgroundColor: 'white', padding: '2rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
          <h2 style={{marginBottom: '1.5rem', fontSize: '1.2rem'}}>Calculate Your Loan</h2>

          <div className="form-group">
            <label>Loan Amount: ${loanData.amount.toLocaleString('en-US', {maximumFractionDigits: 0})}</label>
            <input
              type="range"
              min="10000"
              max="1000000"
              step="10000"
              value={loanData.amount}
              onChange={(e) => setLoanData({...loanData, amount: e.target.value})}
              style={{width: '100%'}}
            />
            <p style={{color: '#999', fontSize: '0.9rem', marginTop: '0.5rem'}}>$10,000 - $1,000,000</p>
          </div>

          <div className="form-group">
            <label>Interest Rate (%): {loanData.rate}%</label>
            <input
              type="range"
              min="2"
              max="12"
              step="0.1"
              value={loanData.rate}
              onChange={(e) => setLoanData({...loanData, rate: e.target.value})}
              style={{width: '100%'}}
            />
            <p style={{color: '#999', fontSize: '0.9rem', marginTop: '0.5rem'}}>2% - 12%</p>
          </div>

          <div className="form-group">
            <label>Loan Term (Years): {loanData.term} years</label>
            <input
              type="range"
              min="5"
              max="30"
              step="1"
              value={loanData.term}
              onChange={(e) => setLoanData({...loanData, term: e.target.value})}
              style={{width: '100%'}}
            />
            <p style={{color: '#999', fontSize: '0.9rem', marginTop: '0.5rem'}}>5 - 30 years</p>
          </div>

          <div style={{backgroundColor: '#f5f5f5', padding: '1rem', borderRadius: '4px', marginTop: '1.5rem'}}>
            <div style={{display: 'grid', gap: '0.75rem'}}>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{color: '#666'}}>Principal Amount:</span>
                <span style={{fontWeight: '600'}}>${parseFloat(loanData.amount).toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{color: '#666'}}>Interest Rate:</span>
                <span style={{fontWeight: '600'}}>{loanData.rate}%</span>
              </div>
              <div style={{display: 'flex', justifyContent: 'space-between'}}>
                <span style={{color: '#666'}}>Loan Term:</span>
                <span style={{fontWeight: '600'}}>{loanData.term} years ({loanData.term * 12} payments)</span>
              </div>
            </div>
          </div>

          <button className="btn btn-primary" style={{width: '100%', marginTop: '1.5rem'}}>
            Apply for This Loan
          </button>
        </div>

        {/* Results */}
        <div>
          <div style={{backgroundColor: 'linear-gradient(135deg, #1976d2 0%, #0d47a1 100%)', color: 'white', padding: '2rem', borderRadius: '8px', marginBottom: '1rem'}}>
            <p style={{opacity: 0.9, marginBottom: '0.5rem'}}>Monthly Payment</p>
            <p style={{fontSize: '2.5rem', fontWeight: 'bold'}}>${monthlyPayment.toLocaleString('en-US', {minimumFractionDigits: 2})}</p>
            <p style={{opacity: 0.9, fontSize: '0.9rem', marginTop: '1rem'}}>
              This is your estimated payment if you were approved at these terms.
            </p>
          </div>

          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem'}}>
            <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
              <p style={{color: '#999', marginBottom: '0.5rem', fontSize: '0.9rem'}}>Total Payment</p>
              <p style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#1976d2'}}>${totalPayment.toLocaleString('en-US', {minimumFractionDigits: 2})}</p>
            </div>
            <div style={{backgroundColor: '#fff3cd', padding: '1.5rem', borderRadius: '8px', textAlign: 'center'}}>
              <p style={{color: '#856404', marginBottom: '0.5rem', fontSize: '0.9rem'}}>Total Interest</p>
              <p style={{fontSize: '1.5rem', fontWeight: 'bold', color: '#f57f17'}}>${totalInterest.toLocaleString('en-US', {minimumFractionDigits: 2})}</p>
            </div>
          </div>

          {/* Amortization Preview */}
          <div style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
            <h3 style={{marginBottom: '1rem', fontSize: '1.1rem'}}>First 12 Months</h3>
            <div style={{display: 'grid', gap: '0.5rem', maxHeight: '200px', overflowY: 'auto'}}>
              {[...Array(12)].map((_, idx) => (
                <div key={idx} style={{display: 'flex', justifyContent: 'space-between', paddingBottom: '0.5rem', borderBottom: '1px solid #eee', fontSize: '0.9rem'}}>
                  <span>Month {idx + 1}</span>
                  <span style={{fontWeight: '600'}}>${monthlyPayment.toLocaleString('en-US', {minimumFractionDigits: 2})}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Loan Types */}
      <h2 style={{marginBottom: '1.5rem', fontSize: '1.3rem'}}>Our Loan Products</h2>
      <div style={{display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem'}}>
        {[
          {type: 'Auto Loan', rate: '4.5%', term: '60 months', icon: '🚗'},
          {type: 'Home Loan', rate: '6.2%', term: '360 months', icon: '🏠'},
          {type: 'Personal Loan', rate: '8.9%', term: '84 months', icon: '💼'}
        ].map((loan, idx) => (
          <div key={idx} style={{backgroundColor: 'white', padding: '1.5rem', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.08)'}}>
            <p style={{fontSize: '2rem', marginBottom: '0.5rem'}}>{loan.icon}</p>
            <p style={{fontWeight: '600', marginBottom: '0.5rem'}}>{loan.type}</p>
            <p style={{color: '#999', fontSize: '0.9rem', marginBottom: '1rem'}}>Starting at {loan.rate} APR</p>
            <button className="btn btn-primary" style={{width: '100%', padding: '0.75rem', fontSize: '0.9rem'}}>
              Learn More
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default LoanCalculator
