"use client"

import SubscribeEmail from '@/components/SubscribeEmail'
import Link from 'next/link'
import React, { useState } from 'react'

export default function page() {
  const [count , setCount] = useState(0)
  return (
    <div>
      <h1 className=" h-12 bg-red-100"> 
       <Link href={"/about"}> <button className=" border border-red-100 cursor-pointer">About Page</button></Link>
       <Link href={"/products"}> <button className=" border border-red-100 cursor-pointer">product Page</button></Link>
      </h1>
       <div className=" text-3xl  mb-5  text-center">   Count : {count}</div>
          <button className="p-4 m-2 bg-blue-600 text-white text-xl rounded-md  " onClick={()=>{setCount(count+1)}}>inc</button>
          <button className="p-4 m-2 bg-blue-600 text-white text-xl  rounded-md "  onClick={()=>{setCount(count+1)}}>Dec</button>


       
          

          <SubscribeEmail/>
    </div>
  )
}
