import React from 'react'
import { Link } from 'react-router-dom'

const User = () => {
    const user = [
        { id: 1, name: 'superman', gmail: 'superman@gmail.com', age: 20 },
        { id: 2, name: 'batman', gmail: 'batman@gmail.com', age: 20 },
        { id: 3, name: 'spiderman', gmail: 'superman@gmail.com', age: 20 },
        { id: 4, name: 'ironman', gmail: 'superman@gmail.com', age: 20 },
    ]
    return (
       <>
  {user.map((data) => (
    <div key={data.id}>
      <Link to={`/user/${data.name}`}>
        <h1>{data.name}</h1>
      </Link>
    </div>
  ))}
</>

    )
}

export default User
