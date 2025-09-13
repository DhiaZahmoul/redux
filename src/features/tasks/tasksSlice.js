import { createSlice } from '@reduxjs/toolkit';



const initialState = {
  tasks: [],
  filter: 'all' // all | complete | incomplete
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.tasks.push({
        id: Date.now(),
        title: action.payload.title,
        description: action.payload.description,
        status: 'incomplete'
      });
    },
    toggleStatus: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload);
      if (task) task.status = task.status === 'complete' ? 'incomplete' : 'complete';
    },
    editTitle: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) task.title = action.payload.title;
    },
    editDescription: (state, action) => {
      const task = state.tasks.find(t => t.id === action.payload.id);
      if (task) task.description = action.payload.description;
    },
    removeTask: (state, action) => {
      state.tasks = state.tasks.filter(t => t.id !== action.payload);
    },
    setFilter: (state, action) => {
      state.filter = action.payload; // 'all' | 'complete' | 'incomplete'
    }
  }
});

export const { addTask, toggleStatus, editTitle, editDescription, removeTask, setFilter } = tasksSlice.actions;
export default tasksSlice.reducer;
