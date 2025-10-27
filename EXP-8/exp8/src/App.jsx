import React, { useState } from 'react';
import tasksData from './tasks.json';

function App() {
  const [tasks, setTasks] = useState(tasksData);
  const [input, setInput] = useState('');

  const addTask = () => {
    if (!input.trim()) return;
    const newTask = { id: Date.now(), text: input, completed: false };
    setTasks([...tasks, newTask]);
    setInput('');
  };

  const toggleTask = id => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = id => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded shadow mt-10">
      <h1 className="text-xl font-bold mb-4">To-Do List</h1>
      <div className="flex mb-4">
        <input
          className="border p-2 flex-grow"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Add a task"
        />
        <button className="ml-2 bg-blue-500 text-white px-4 py-2" onClick={addTask}>Add</button>
      </div>
      {tasks.length === 0 ? (
        <p className="text-gray-500">No tasks found</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <li key={task.id} className="flex justify-between items-center mb-2">
              <span
                className={`flex-grow cursor-pointer ${task.completed ? 'line-through text-gray-400' : ''}`}
                onClick={() => toggleTask(task.id)}
              >
                {task.text}
              </span>
              <button className="ml-2 text-red-500" onClick={() => deleteTask(task.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
