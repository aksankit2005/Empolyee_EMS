import React from 'react'
import Header from '../Other/Header'
import TaskListNumbers from '../Other/TaskListNumbers'
import TaskList from '../TaskList/TaskList'
const EmployeeDashborad = (props) => {
  return (
    <div className='min-h-screen bg-slate-50 p-6 md:p-10 text-slate-800 flex flex-col gap-2'>
      <Header changeUser={props.changeUser} data={props.data} />
      <TaskListNumbers data={props.data} />
      <TaskList data={props.data} />
    </div>
  )
}

export default EmployeeDashborad
