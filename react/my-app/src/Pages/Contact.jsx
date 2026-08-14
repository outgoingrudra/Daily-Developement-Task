import React from 'react'
import Login from '../components/Login'

export default function Contact({user}) {
  return (
    <div>
        <h1>Contact Page</h1>
        <Login user={user}/>
    </div>
  )
}
