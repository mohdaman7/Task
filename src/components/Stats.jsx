import React from 'react';

const Stats = ({ tasks }) => {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;


  return (
    <div className="stats">
      <p>Total: {totalTasks} | Completed: {completedTasks} | Pending: {pendingTasks}</p>
    </div>
  );
};

export default Stats;

