import React from 'react'

export default  async function page({params}) {
    const {name} = await params;
    console.log(name);
    

    
  return (
    <div>
        <h1 className="text-2xl text-center  text-red-600 ">{name}</h1>
    </div>
  )
}
