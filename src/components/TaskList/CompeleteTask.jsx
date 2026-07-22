import React from 'react'

const CompeleteTask = ({data}) => {
  return (
    <div className="h-full flex-shrink-0 w-[300px] p-6 bg-gradient-to-br from-emerald-50/70 to-white border border-emerald-100/80 rounded-2xl shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
      <div>
        <div className="flex justify-between items-center">
          <span className="bg-emerald-100 text-emerald-700 font-semibold px-2.5 py-1 rounded-lg text-xs uppercase tracking-wider">{data.category}</span>
          <span className="text-xs font-semibold text-slate-400">{data.taskDate}</span>
        </div>
        <h2 className="mt-4 text-lg font-bold text-slate-800 leading-snug">{data.taskTitle}</h2>
        <p className="text-sm text-slate-500 mt-2 line-clamp-3">
          {data.taskDescription}
        </p>
      </div>
      <div className='mt-6 w-full'>
        <div className='w-full bg-emerald-500 text-white font-semibold py-2 px-4 rounded-xl text-xs text-center flex items-center justify-center gap-1.5 shadow-sm'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-4 h-4">
            <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
          </svg>
          Completed
        </div>
      </div>
    </div>
  )
}

export default CompeleteTask
