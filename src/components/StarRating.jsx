import React from 'react'

function StarRating({ rating, reviews, size = 'normal' }) {
  const stars = Math.floor(rating)
  const fontSize = size === 'small' ? '0.8rem' : '1rem'
  
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize}}>
      <span>{'⭐'.repeat(stars)}{'☆'.repeat(5 - stars)}</span>
      <span style={{color: '#666', fontSize: '0.85rem'}}>
        {rating} ({reviews} reviews)
      </span>
    </div>
  )
}

export default StarRating
