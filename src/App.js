import React from 'react';
import AddTask from './components/addTask';
import ListTasks from './components/listTasks';


function App() {
  return (
    <div className="App">
      <h1>Task Manager</h1>
      <AddTask />
      <ListTasks />
    </div>
  );
}

export default App;
