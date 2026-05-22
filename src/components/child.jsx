// Child.jsx
import React from 'react'

function Child(props) {

  return (
    <div>
      <h1>Child Component</h1>

      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "70%" }}>
        
        <thead>
          <tr>
            <th>S.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {
            props.users.map((user, index) => (
              <tr key={user.id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button onClick={() => props.deleteUser(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>

      </table>
    </div>
  )
}

export default Child