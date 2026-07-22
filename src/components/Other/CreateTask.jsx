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
    <div className="p-5 bg-[#1c1c1c] mt-7 rounded">
      <form onSubmit={submitHandler} className="flex flex-wrap w-full items-start justify-between">
        <div className="w-1/2">
          <h3 className="text-sm text-gray-300 mb-0.5">Task title</h3>
          <input 
            value={taskTitle} 
            onChange={(e) => setTaskTitle(e.target.value)} 
            className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4"  
            type="text" 
            placeholder="Make a Task"
            required
          />
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Date</h3>
            <input 
              value={taskDate} 
              onChange={(e) => setTaskDate(e.target.value)} 
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" 
              type="date"
              required
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Asign to</h3>
            <input 
              value={asignTo} 
              onChange={(e) => setAsignTo(e.target.value)} 
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" 
              type="text" 
              placeholder="Enter a employee name"
              required
            />
          </div>
          <div>
            <h3 className="text-sm text-gray-300 mb-0.5">Category</h3>
            <input 
              value={category} 
              onChange={(e) => setCategory(e.target.value)} 
              className="text-sm py-1 px-2 w-4/5 rounded outline-none bg-transparent border-[1px] border-gray-400 mb-4" 
              type="text" 
              placeholder="design, dev etc"
              required
            />
          </div>
        </div>
        <div className="w-2/5 flex flex-col items-start">
          <h3 className="text-sm text-gray-300 mb-0.5">Description</h3>
          <textarea 
            value={taskDescription} 
            onChange={(e) => setTaskDescription(e.target.value)} 
            className="w-full h-44 text-sm py-2 px-4 rounded outline-none bg-transparent border-[1px] border-gray-400" 
            required
          ></textarea>
          <button className="bg-emerald-500 py-3 hover:bg-emerald-800 px-5 rounded text-sm mt-4 w-full">Create Task</button>
        </div>
      </form>
    </div>
  )
}

export default CreateTask
