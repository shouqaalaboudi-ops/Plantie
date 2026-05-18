import React from 'react'

function UserCard({ name, age, location }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px', display: 'inline-block', marginTop: '15px' }}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>Location: {location}</p>
    </div>
  )
}

export default UserCard
