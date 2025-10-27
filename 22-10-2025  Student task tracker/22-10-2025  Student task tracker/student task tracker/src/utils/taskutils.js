// Step 2: JavaScript Operators and Functions
export const calculateCompletion = (completed, total) => {
  // Uses ternary operator
  return total > 0 ? (completed / total) * 100 : 0;
};

export const isHighPriority = (task) => {
  // Uses logical comparison
  return task.priority === 'High';
};

// Step 3: Conditional Statements and Loops
export function filterTasks(tasks, status) {
  const filtered = [];
  // Uses for...of loop
  for (let task of tasks) {
    // Uses if...else if
    if (status === 'completed' && task.completed) {
      filtered.push(task);
    } else if (status === 'pending' && !task.completed) {
      filtered.push(task);
    }
  }
  return filtered;
}

// Step 7: Promises and Async Handling
export const saveTask = (task) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Saved task:', task);
      // Simulating a successful save by resolving with the task
      resolve({ success: true, task: task });
    }, 1000); // Simulates 1-second save time
  });
};