import { useState } from 'react';
import TaskCard from '../components/TaskCard';

export default function Dashboard() {
  const [filter, setFilter] = useState('all');

  const tasks = [
    { title: 'Design UI', description: 'Create dark-themed layout', completed: true },
    { title: 'Set up routing', description: 'Add React Router to app', completed: true },
    { title: 'Build Task Cards', description: 'Create reusable task components', completed: false },
  ];

  const filteredTasks = tasks.filter(task => {
    if (filter === 'completed') return task.completed;
    if (filter === 'pending') return !task.completed;
    return true; // 'all'
  });

  return (
    <div>
      <h2 style={{ marginBottom: '1rem' }}>📋 Your Tasks</h2>

      {/* Filter Buttons */}
      <div style={{ marginBottom: '1rem' }}>
        <button onClick={() => setFilter('all')} style={{ marginRight: '0.5rem' }}>
          🧃 All
        </button>
        <button onClick={() => setFilter('completed')} style={{ marginRight: '0.5rem' }}>
          ✅ Completed
        </button>
        <button onClick={() => setFilter('pending')}>
          ⏳ Pending
        </button>
      </div>

      {/* Task Cards */}
      {filteredTasks.map((task, index) => (
        <TaskCard
          key={index}
          title={task.title}
          description={task.description}
          completed={task.completed}
        />
      ))}
    </div>
  );
}
