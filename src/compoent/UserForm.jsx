import { useState } from 'react'
import UserCard from './Usercard'

function UserForm() {
  const [name, setName] = useState('Shouq')
  const [age, setAge] = useState('23')
  const [location, setLocation] = useState('Riyadh')

  const handleUpdate = () => {
    const inputName = document.getElementById('name').value
    const inputAge = document.getElementById('age').value
    const inputLocation = document.getElementById('location').value

    if (inputName) setName(inputName)
    if (inputAge) setAge(inputAge)
    if (inputLocation) setLocation(inputLocation)
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '20px' }}>
      <input type="text" id="name" placeholder="your name" />
      <br />
      <input type="number" id="age" placeholder="your age" />
      <br />
      <input type="text" id="location" placeholder="your location" />
      <br /><br />

      <button type="button" onClick={handleUpdate}>press here</button>

      <br />
      <UserCard name={name} age={age} location={location} />
    </div>
  )
}

export default UserForm