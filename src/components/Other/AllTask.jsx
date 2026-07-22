import React, { useContext } from 'react'
import { AuthContext } from '../../pages/Authprovider'

const AllTask = () => {
    const authData=useContext(AuthContext)
  return (
    <div className='bg-[#1c1c1c] p-5 mt-5 h-text '>
        <div className='bg-purple-600 py-2 mb-2 px-4 flex justify-between rounded'> 
            <h2 className='w-1/5 '>Employee</h2>
            <h3 className='w-1/5 '>New Task</h3>
            <h5 className='w-1/5 '>Active Task</h5>
            <h5 className='w-1/5 '>Completed</h5>
            <h5 className='w-1/5 '>Failed</h5>

        </div>
        <div className='h[80%] overflow-auto'>
        {authData.employees.map(function(e,idx){
            return  <div key={idx} className=' border-2 border-purple-300 py-2 mb-2 px-4 flex justify-between rounded'> 
            <h2 className='w-1/5 text-white'>{e.firstName}</h2>
            <h3 className='w-1/5 text-yellow-600'>{e.taskCounts.newTask}</h3>
            <h5 className='w-1/5 text-blue-400'>{e.taskCounts.active}</h5>
            <h5 className='w-1/5 text-green-500'>{e.taskCounts.completed}</h5>
            <h5 className='w-1/5 text-red-700'>{e.taskCounts.failed}</h5>

        </div>
        })}
        </div>
        
      
    </div>
  )
}

export default AllTask
