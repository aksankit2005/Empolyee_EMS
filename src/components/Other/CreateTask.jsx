import React, { useContext, useState } from 'react'
import { AuthContext } from '../../pages/Authprovider'

const CreateTask = () => {
  const authData = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [asignTo, setAsignTo] = useState('')
  const [category, setCategory] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()

    const newTask = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      completed: false,
      failed: false
    }

    const data = [...authData.employees]
    const targetEmployee = data.find((emp) => emp.firstName.toLowerCase() === asignTo.toLowerCase())

    if (targetEmployee) {
      targetEmployee.tasks.push(newTask)
      targetEmployee.taskCounts.newTask = targetEmployee.taskCounts.newTask + 1
      
      localStorage.setItem('employees', JSON.stringify(data))
      authData.setUserData({ ...authData, employees: data })
      
      alert("Task Created Successfully!")
    } else {
      alert("Employee not found! Please check the name.")
      return
    }

    setTaskTitle('')
    setTaskDescription('')
    setTaskDate('')
    setAsignTo('')
    setCategory('')
  }

  return (
    <div className="p-8 bg-white border border-slate-100 mt-7 rounded-2xl shadow-sm">
      <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 text-emerald-500">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
        </svg>
        Create New Task
      </h2>
      <form onSubmit={submitHandler} className="flex flex-wrap w-full items-start justify-between gap-6">
        <div className="flex-1 min-w-[300px] space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Task title</label>
            <input 
              value={taskTitle} 
              onChange={(e) => setTaskTitle(e.target.value)} 
              className="text-sm py-3 px-4 w-full rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200"  
              type="text" 
              placeholder="Make a Task"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Date</label>
            <input 
              value={taskDate} 
              onChange={(e) => setTaskDate(e.target.value)} 
              className="text-sm py-3 px-4 w-full rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200" 
              type="date"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Assign to</label>
            <input 
              value={asignTo} 
              onChange={(e) => setAsignTo(e.target.value)} 
              className="text-sm py-3 px-4 w-full rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200" 
              type="text" 
              placeholder="Enter employee name"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Category</label>
            <input 
              value={category} 
              onChange={(e) => setCategory(e.target.value)} 
              className="text-sm py-3 px-4 w-full rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200" 
              type="text" 
              placeholder="design, dev etc"
              required
            />
          </div>
        </div>
        <div className="flex-1 min-w-[300px] flex flex-col justify-between">
          <div className="mb-4">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">Description</label>
            <textarea 
              value={taskDescription} 
              onChange={(e) => setTaskDescription(e.target.value)} 
              className="w-full h-[220px] text-sm py-3 px-4 rounded-xl outline-none bg-slate-50 border border-slate-200 text-slate-800 focus:bg-white focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all duration-200 resize-none" 
              required
              placeholder="Detailed task description..."
            ></textarea>
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3.5 px-5 rounded-xl cursor-pointer hover:shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition-all duration-200 w-full">
            Create Task
          </button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask
