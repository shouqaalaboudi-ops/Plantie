import { useState } from 'react'
import './Header.css'

function Header() {
  const [count, setCount] = useState(0)
  const [username, setUsername] = useState('Shouq')
  const [inputValue, setInputValue] = useState('')

  const handleUpdate = () => {
    setUsername(inputValue)
  }

  return (
    <div>
      <h1>My App!!!!!!</h1>
      <h2>Welcome, {username}</h2>

      
      <br /><br />

      <input 
        type="text" 
        placeholder="enter your name here ..." 
        onChange={(e) => setInputValue(e.target.value)}
      />
      <button onClick={handleUpdate}>
        Update Name 
      </button>
    </div>
  )
}

export default Header