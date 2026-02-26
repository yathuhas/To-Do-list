import React from 'react';
import './CompletedTasks.css';

// CompletedTasks component for displaying completed tasks
function CompletedTasks({ tasks, onToggleComplete, onDelete, onBack }) {
  const completedTasks = tasks.filter(task => task.completed);

  const handleDelete = (taskId) => {
    const confirmed = window.confirm('Are you sure you want to delete this completed task?');
    if (confirmed) {
      onDelete(taskId);
    }
  };

  const handleUncomplete = (taskId) => {
    const confirmed = window.confirm('Are you sure you want to mark this task as incomplete?');
    if (confirmed) {
      onToggleComplete(taskId);
    }
  };

  return (
    <div className="completed-tasks">
      <div className="completed-header">
        <button onClick={onBack} className="btn btn-secondary back-btn">
          ← Back to Active Tasks
        </button>
        <h1>Completed Tasks ({completedTasks.length})</h1>
      </div>

      {completedTasks.length === 0 ? (
        <div className="no-completed-tasks">
          <div className="empty-state">
            <h2>No completed tasks yet!</h2>
            <p>Complete some tasks to see them here.</p>
          </div>
        </div>
      ) : (
        <div className="completed-list">
          {completedTasks.map(task => (
            <div key={task.id} className="completed-task-item">
              <div className="completed-task-header">
                <div className="completed-checkbox">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => handleUncomplete(task.id)}
                    title="Mark as incomplete"
                  />
                </div>
                
                <div className="completed-task-content">
                  <h3 className="completed-task-title">{task.title}</h3>
                  <p className="completed-task-description">{task.description}</p>
                  <div className="completed-task-meta">
                    <span className="completed-due-date">Due: {task.dueDate}</span>
                    <span className="completed-badge">✓ COMPLETED</span>
                  </div>
                </div>
              </div>
              
              <div className="completed-task-actions">
                <button 
                  onClick={() => handleUncomplete(task.id)}
                  className="btn btn-warning btn-sm"
                  title="Mark as incomplete"
                >
                  ↺ Undo
                </button>
                <button 
                  onClick={() => handleDelete(task.id)}
                  className="btn btn-danger btn-sm"
                  title="Delete task"
                >
                  🗑 Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="completed-summary">
        <div className="summary-stats">
          <div className="stat-item">
            <span className="stat-number">{completedTasks.length}</span>
            <span className="stat-label">Completed</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{tasks.filter(task => !task.completed).length}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">{tasks.length}</span>
            <span className="stat-label">Total</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CompletedTasks;
