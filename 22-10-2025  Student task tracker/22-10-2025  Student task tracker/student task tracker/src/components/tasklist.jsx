import { useState } from 'react';
// Importing all our utility functions
import {
  saveTask,
  calculateCompletion,
  isHighPriority,
  filterTasks,
} from '../utils/taskUtils';

function TaskList() {
  // Step 6: React Hooks (useState)
  // We use the initial tasks from Step 4 as default state
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Finish JS project', completed: false, priority: 'High' },
    { id: 2, title: 'Read React docs', completed: true, priority: 'Medium' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Step 6: Event Handling (addTask)
  const addTask = async () => {
    if (input.trim() === '' || isLoading) return;

    setIsLoading(true);
    // Step 4: Creating a task object
    const newTask = {
      id: Date.now(),
      title: input,
      completed: false,
      priority: 'Medium', // Default priority
    };

    try {
      // Step 7: Using Promises with async/await
      const response = await saveTask(newTask);
      if (response.success) {
        // Step 6: Updating state
        setTasks([...tasks, response.task]);
        setInput('');
      }
    } catch (error) {
      console.error('Failed to save task:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Step 6: Event Handling (toggleTask)
  const toggleTask = (id) => {
    setTasks(
      tasks.map((t) =>
        // Using spread syntax for objects
        t.id === id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  // --- Using Utility Functions for Display ---

  // Step 3: Using filterTasks
  const pendingCount = filterTasks(tasks, 'pending').length;
  const completedCount = filterTasks(tasks, 'completed').length;

  // Step 2: Using calculateCompletion
  const completionPercentage = calculateCompletion(completedCount, tasks.length);

  // Step 4: Using Set and Map (logging to console for demonstration)
  const priorities = new Set(tasks.map((t) => t.priority));
  console.log('Task Priorities (Set):', priorities);

  const taskMap = new Map(tasks.map((t) => [t.id, t.title]));
  console.log('Task ID-Title Map (Map):', taskMap);

  // Step 6: JSX Rendering (React's "DOM")
  return (
    <div>
      <h1>Student Task Tracker</h1>
      <div className="input-group">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter a new task"
          disabled={isLoading}
        />
        <button onClick={addTask} disabled={isLoading}>
          {isLoading ? 'Adding...' : 'Add Task'}
        </button>
      </div>

      <ul>
        {/* Step 3: Using a loop (via .map) */}
        {tasks.map((t) => (
          <li
            key={t.id}
            onClick={() => toggleTask(t.id)}
            style={{
              textDecoration: t.completed ? 'line-through' : 'none',
              cursor: 'pointer',
              // Step 2: Using ternary and logical operators (isHighPriority)
              fontWeight: isHighPriority(t) ? 'bold' : 'normal',
              color: isHighPriority(t) ? '#c94b4b' : '#333',
            }}
          >
            {t.title} ({t.priority})
          </li>
        ))}
      </ul>

      <div className="stats">
        <strong>Completion: </strong> {completionPercentage.toFixed(0)}%
        <br />
        <strong>Pending Tasks: </strong> {pendingCount}
      </div>
    </div>
  );
}

export default TaskList;