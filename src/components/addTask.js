import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask, setFilter } from '../features/tasks/tasksSlice';
import '../addTask.css';

const AddTask = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [activeFilter, setActiveFilter] = useState('all'); // Track active filter
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    dispatch(addTask({ title, description }));
    setTitle('');
    setDescription('');
  };

  const handleFilter = (filter) => {
    setActiveFilter(filter);
    dispatch(setFilter(filter));
  };

  return (
    <div className='add-task-container'>
      <form onSubmit={handleSubmit} className='add-task-form'>
        <h2>Add Task</h2>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>

      <div className='filter-group'>
        <h3>Filter</h3>
        <button
          className={activeFilter === 'all' ? 'active-filter' : ''}
          onClick={() => handleFilter('all')}
        >All</button>
        <button
          className={activeFilter === 'complete' ? 'active-filter' : ''}
          onClick={() => handleFilter('complete')}
        >Done</button>
        <button
          className={activeFilter === 'incomplete' ? 'active-filter' : ''}
          onClick={() => handleFilter('incomplete')}
        >Not Done</button>
      </div>
    </div>
  );
};

export default AddTask;
