import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header() {
    
  const location = useLocation()

  
    
    const items = [
        {name : "Home" , path : "/"},
        {name : "About" , path : "/about"},
        {name : "Project" , path : "/projects"},
        {name : "Certificates" , path : "/certificates"},
        {name : "Contact" , path : "/contact"},
    ]
  return (
    <div className=' h-16 bg-green-400 flex justify-evenly items-center' >
         <div className='text-3xl font-serif hover:bg-green-500 px-3 py-2 rounded-lg hover:cursor-pointer'>Portfolio</div>
        {
            items.map((item , idx) =><Link key={idx} to={item.path}> <div className={`text-xl hover:bg-green-500 px-3 py-2 rounded-lg hover:cursor-pointer ${location.pathname== item.path? "bg-green-500" : "" }`}>{item.name}</div></Link>)
        }

    </div>
  )
}
