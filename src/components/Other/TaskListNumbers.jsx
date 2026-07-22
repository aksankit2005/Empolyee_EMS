import React from 'react'

const TaskListNumbers = ({data}) => {
  return (
    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-4'>
      {/* New Task */}
      <div className='relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-rose-50 to-white border border-rose-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group'>
        <div className='absolute -right-4 -bottom-4 text-rose-500/10 transition-transform duration-300 group-hover:scale-110'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-24 h-24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        <span className='text-sm font-semibold uppercase tracking-wider text-rose-500'>New Tasks</span>
        <h2 className='text-4xl font-extrabold text-slate-800 mt-2'>{data.taskCounts.newTask}</h2>
      </div>

      {/* Active Task */}
      <div className='relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-blue-50 to-white border border-blue-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group'>
        <div className='absolute -right-4 -bottom-4 text-blue-500/10 transition-transform duration-300 group-hover:scale-110'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-24 h-24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
          </svg>
        </div>
        <span className='text-sm font-semibold uppercase tracking-wider text-blue-600'>Active Tasks</span>
        <h2 className='text-4xl font-extrabold text-slate-800 mt-2'>{data.taskCounts.active}</h2>
      </div>

      {/* Completed */}
      <div className='relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-emerald-50 to-white border border-emerald-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group'>
        <div className='absolute -right-4 -bottom-4 text-emerald-500/10 transition-transform duration-300 group-hover:scale-110'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-24 h-24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
          </svg>
        </div>
        <span className='text-sm font-semibold uppercase tracking-wider text-emerald-600'>Completed</span>
        <h2 className='text-4xl font-extrabold text-slate-800 mt-2'>{data.taskCounts.completed}</h2>
      </div>

      {/* Failed */}
      <div className='relative overflow-hidden rounded-2xl p-6 bg-gradient-to-br from-amber-50 to-white border border-amber-100 shadow-sm transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 group'>
        <div className='absolute -right-4 -bottom-4 text-amber-500/10 transition-transform duration-300 group-hover:scale-110'>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-24 h-24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 3.75h.008v.008H12v-.008Z" />
          </svg>
        </div>
        <span className='text-sm font-semibold uppercase tracking-wider text-amber-600'>Failed Tasks</span>
        <h2 className='text-4xl font-extrabold text-slate-800 mt-2'>{data.taskCounts.failed}</h2>
      </div>
    </div>
  );
};

export default TaskListNumbers
