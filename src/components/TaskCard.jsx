import React from 'react';

const TaskCard = ({ title, description, completed }) => {
  return (
    <div style={{
      backgroundColor: '#1e1e1e',
      borderRadius: '8px',
      padding: '1rem',
      marginBottom: '1rem',
      boxShadow: '0 0 10px rgba(0,0,0,0.3)'
    }}>
      <h3 style={{ marginBottom: '0.5rem' }}>{title}</h3>
      <p style={{ marginBottom: '0.5rem' }}>{description}</p>
      <p style={{ color: completed ? '#00e676' : '#ff5252' }}>
        {completed ? '✅ Completed' : '⏳ In Progress'}
      </p>
    </div>
  );
};

export default TaskCard;
