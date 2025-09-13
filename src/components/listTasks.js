import React from 'react';
import { useSelector } from 'react-redux';
import Task from './task';
import '../listTasks.css';
const ListTasks = () => {
  const { tasks, filter } = useSelector((state) => state.tasks);

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'all') return true;
    if (filter === 'complete') return task.status === 'complete';
    if (filter === 'incomplete') return task.status === 'incomplete';
    return true;
  });

  return (
    <div className='list-tasks-container'>
      <h2>List of Tasks</h2>
      {filteredTasks.length > 0 ? (
        filteredTasks.map((task) => <Task key={task.id} task={task} />)
      ) : (
        <p>No tasks found.</p>
      )}
    </div>
  );
};

export default ListTasks;
