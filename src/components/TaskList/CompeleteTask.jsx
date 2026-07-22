import React from 'react'

const CompeleteTask = ({data}) => {
  return (
   <div className="h-full flex-shrink-0 w-[300px] p-5 bg-blue-400 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="bg-red-500 px-3 py-1 rounded">{data.category}</h3>
          <h4>{data.taskDate}</h4>
        </div>
        <h2 className="mt-5 text-xl  font-semibold">{data.taskTitle}</h2>
        <p className="text-sm mt-2">
          {data.taskDescription}
        </p>
        <div className='mt-2'>
            <button className='w-full bg-purple-300 p-1 rounded'>Completed</button>
        </div>
      </div>
  )
}

export default CompeleteTask
