import React from 'react'

const Header = (props) => {
  const logOutUser=()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // window.location.reload()
  }
  const username = props.data ? props.data.firstName : 'Ankit'
  return (
    <div className='flex items-center justify-between bg-white border border-slate-100 p-6 rounded-2xl shadow-sm mb-4'>
      <div>
        <span className='text-xs font-semibold uppercase tracking-wider text-slate-400'>Welcome back</span>
        <h1 className='text-2xl font-bold text-slate-800 mt-0.5'>
          Hello, <span className='text-emerald-600'>{username}</span> 👋
        </h1>
      </div>
      <button 
        onClick={logOutUser} 
        className='bg-rose-500 hover:bg-rose-600 text-white font-semibold px-5 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-rose-500/20 active:scale-95 cursor-pointer text-sm'
      >
        Log out
      </button>
    </div>
  )
}

export default Header
