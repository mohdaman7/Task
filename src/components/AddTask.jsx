import React, { useState } from 'react';

const AddTask = ({ onAddTask }) => {
  const [taskInput, setTaskInput] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault();
    if (taskInput.trim() !== '') {
      onAddTask(taskInput);
      setTaskInput('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-task">
      <input
        type="text"
        value={taskInput}
        onChange={(e) => setTaskInput(e.target.value)}
        placeholder="Enter a new task..."
      />
      <button type="submit">Add Task</button>
    </form>
  );
};

export default AddTask;