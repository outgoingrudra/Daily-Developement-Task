"use client"

import SubscribeEmail from '@/components/SubscribeEmail'
import React, { useState } from 'react'

export default function page() {
  const [count , setCount] = useState(0)
  return (
    <div>
      <h1 className="text-2xl bg-red-100"> Hello World</h1>
       <div className=" text-3xl  mb-5  text-center">   Count : {count}</div>
          <button className="p-4 m-2 bg-blue-600 text-white text-xl rounded-md  " onClick={()=>{setCount(count+1)}}>inc</button>
          <button className="p-4 m-2 bg-blue-600 text-white text-xl  rounded-md "  onClick={()=>{setCount(count+1)}}>Dec</button>

          <SubscribeEmail/>
    </div>
  )
}
