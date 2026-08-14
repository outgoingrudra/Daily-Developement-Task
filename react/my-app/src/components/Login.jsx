import React, { useState } from 'react'
import HeavyCalculation from '../Pages/HeavyCalculation'

export default function Login({user}) {
    const [email ,setEmail] = useState("")
    const [pass ,setPass] = useState("")
    console.log(user);
    
  return (
   <div>
     <div>
        <h3>Login</h3>
        <input type="text" className="" value={email} onChange={(e)=> {setEmail(e.target.value)}} placeholder='enter email...' /><br />
        <input type="text" value={pass}  onChange={(e)=> {setPass(e.target.value)}}placeholder='enter pass...' /><br />
        <button>Login</button>
    </div>

       <HeavyCalculation/>
   </div>
  )
}
