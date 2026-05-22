// App.jsx
import React, { useState } from 'react'
import Child from './components/child'

function App() {

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Rajesh",
      email: "rajesh@gmail.com"
    },
    {
      id: 2,
      name: "Rahul",
      email: "rahul@gmail.com"
    },
    {
      id: 3,
      name: "Kiran",
      email: "kiran@gmail.com"
    }
  ])

  // Delete Function
  const handleDelete = (id) => {
    const updatedUsers = users.filter((user) => user.id !== id)
    setUsers(updatedUsers)
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Parent Component</h1>
      <hr />

      <Child users={users} deleteUser={handleDelete} />
    </div>
  )
}

export default App