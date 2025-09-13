import React from 'react'
import '../task.css'
import { toggleStatus, editTitle, editDescription } from '../features/tasks/tasksSlice';
import { useDispatch } from 'react-redux';
const Task = ({task}) => {
    const dispatch = useDispatch();

  return (
    <div className="task-container">
      <h3>{task.title}</h3>
      <p>Status: {task.status}</p>
      <p>Description: {task.description}</p>
      <button onClick={() => dispatch(toggleStatus(task.id))}>
        Toggle Status
      </button>
      <button onClick={() => dispatch(editTitle({ id: task.id, title: prompt('Enter new title:', task.title) || task.title }))}>
        Edit Title
      </button>
      <button onClick={() => dispatch(editDescription({ id: task.id, description: prompt('Enter new description:', task.description) || task.description }))}>
        Edit Description
      </button>
      
    </div>
  )
}

export default Task