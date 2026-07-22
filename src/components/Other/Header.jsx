import React from 'react'

const Header = (props) => {
  const logOutUser=()=>{
    localStorage.setItem('loggedInUser','')
    props.changeUser('')
    // window.location.reload()
  }
  const username = props.data ? props.data.firstName : 'Ankit'
  return (
    <div className='flex items-end justify-between'>
      <h1 className='text-2xl font-medium'>Hello !<br /><span className='text-2xl font-semibold'>{username}</span></h1>
      <button onClick={logOutUser} className='bg-red-400 font-lg font-medium  text-white px-5 py-2 rounded-sm'>Log out</button>
    </div>
  )
}

export default Header
