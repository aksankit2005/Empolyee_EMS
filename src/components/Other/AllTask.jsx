import React, { useContext } from 'react'
import { AuthContext } from '../../pages/Authprovider'

const AllTask = () => {
    const authData=useContext(AuthContext)
  return (
    <div className='bg-white border border-slate-100 p-6 mt-6 rounded-2xl shadow-sm'>
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-indigo-500">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.03 0 1.9.693 2.166 1.638m-7.377 12.408-9-9m9 9-3-1.5m3 1.5 1.5-3" />
        </svg>
        Employee Task Overview
      </h2>
      <div className='overflow-hidden rounded-xl border border-slate-100'>
        <div className='bg-indigo-50/50 py-3.5 px-6 flex justify-between font-bold text-xs uppercase tracking-wider text-slate-500 border-b border-slate-100'> 
          <span className='w-1/5'>Employee</span>
          <span className='w-1/5 text-center'>New Task</span>
          <span className='w-1/5 text-center'>Active Task</span>
          <span className='w-1/5 text-center'>Completed</span>
          <span className='w-1/5 text-center'>Failed</span>
        </div>
        <div className='divide-y divide-slate-100 max-h-[300px] overflow-y-auto'>
          {authData.employees.map(function(e,idx){
            return (
              <div key={idx} className='py-4 px-6 flex justify-between items-center transition-all duration-200 hover:bg-slate-50/50'> 
                <span className='w-1/5 font-semibold text-slate-700'>{e.firstName}</span>
                <span className='w-1/5 text-center font-bold text-rose-500 bg-rose-50 py-1 px-2.5 rounded-full text-xs inline-block mx-auto max-w-[50px]'>{e.taskCounts.newTask}</span>
                <span className='w-1/5 text-center font-bold text-blue-500 bg-blue-50 py-1 px-2.5 rounded-full text-xs inline-block mx-auto max-w-[50px]'>{e.taskCounts.active}</span>
                <span className='w-1/5 text-center font-bold text-emerald-600 bg-emerald-50 py-1 px-2.5 rounded-full text-xs inline-block mx-auto max-w-[50px]'>{e.taskCounts.completed}</span>
                <span className='w-1/5 text-center font-bold text-amber-600 bg-amber-50 py-1 px-2.5 rounded-full text-xs inline-block mx-auto max-w-[50px]'>{e.taskCounts.failed}</span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default AllTask
