import React from 'react'

const AcceptTask = ({data}) => {
  return (
    <div className="h-full flex-shrink-0 w-[300px] p-6 bg-gradient-to-br from-blue-50/70 to-white border border-blue-100/80 rounded-2xl shadow-sm flex flex-col justify-between transition-all duration-300 hover:shadow-md hover:-translate-y-0.5">
      <div>
        <div className="flex justify-between items-center">
          <span className="bg-blue-100 text-blue-700 font-semibold px-2.5 py-1 rounded-lg text-xs uppercase tracking-wider">{data.category}</span>
          <span className="text-xs font-semibold text-slate-400">{data.taskDate}</span>
        </div>
        <h2 className="mt-4 text-lg font-bold text-slate-800 leading-snug">{data.taskTitle}</h2>
        <p className="text-sm text-slate-500 mt-2 line-clamp-3">
          {data.taskDescription}
        </p>
      </div>
      <div className='flex gap-3 mt-6'>
        <button className='flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-3 rounded-xl text-xs transition-all duration-200 active:scale-95 cursor-pointer hover:shadow-sm'>
          Complete
        </button>
        <button className='flex-1 bg-rose-500 hover:bg-rose-600 text-white font-semibold py-2 px-3 rounded-xl text-xs transition-all duration-200 active:scale-95 cursor-pointer hover:shadow-sm'>
          Failed
        </button>
      </div>
    </div>
  )
}

export default AcceptTask
