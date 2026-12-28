"use client"

import { useRouter } from 'next/navigation'
import React from 'react'

export default function page() {

  const router = useRouter()
  

  return (
    <div>Company Page
    <br />

    <button onClick={()=> router.push("/")} className=" bg-red-100 p-3 m-5  rounded hover:bg-red-400 cursor-pointer">GO To Home Page</button>

    </div>
  )
}
