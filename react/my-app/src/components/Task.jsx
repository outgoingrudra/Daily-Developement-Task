import React, { useState } from 'react'

export default function Task() {
    const [tasks , setTasks] = useState([{name : "Work" , done : false }])

  return (
    <div className=' h-[100vh]'>
         <h3 className="text-3xl text-center font-semibold  ">Task Manager</h3>
         <div className="flex justify-center items-center"><input type="text" className="border h-12 w-120 " />
           <button className="border h-12 w-20 bg-teal-400 text-2xl cursor-pointer"> ADD</button></div>

           <div className="show">
            {
                tasks.map((task ,idx) => <div>
                         {task.name}
                </div>)
            }
           </div>
    </div>
  )
}
