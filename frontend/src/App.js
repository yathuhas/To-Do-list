import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Login from './Login';
import CompletedTasks from './CompletedTasks';
import './App.css';

// Main App component
function App() {
  // Authentication state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // View state for navigation
  const [currentView, setCurrentView] = useState('active'); // 'active' or 'completed'
  
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Form state for adding new task
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    dueDate: ''
  });

  // Edit state
  const [editingTask, setEditingTask] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    dueDate: ''
  });

  // Base URL for API calls
  const API_URL = 'http://localhost:5000/tasks';

  // Fetch all tasks on component mount (only if authenticated)
  useEffect(() => {
    if (isAuthenticated) {
      fetchTasks();
    }
  }, [isAuthenticated]);

  // Function to fetch all tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTasks(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch tasks. Please make sure the backend server is running.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  // Function to add a new task
  const addTask = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!newTask.title.trim() || !newTask.description.trim() || !newTask.dueDate) {
      alert('Please fill in all fields');
      return;
    }

    try {
      const response = await axios.post(API_URL, newTask);
      setTasks([...tasks, response.data]);
      
      // Reset form
      setNewTask({
        title: '',
        description: '',
        dueDate: ''
      });
      
      setError('');
    } catch (err) {
      setError('Failed to add task. Please try again.');
      console.error('Error adding task:', err);
    }
  };

  // Function to toggle task completion status
  const toggleTaskCompletion = async (taskId) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    try {
      const response = await axios.put(`${API_URL}/${taskId}`, {
        completed: !task.completed
      });
      
      // Update tasks array with updated task
      setTasks(tasks.map(t => 
        t.id === taskId ? response.data : t
      ));
      
      setError('');
    } catch (err) {
      setError('Failed to update task status. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  // Function to start editing a task
  const startEdit = (task) => {
    setEditingTask(task.id);
    setEditForm({
      title: task.title,
      description: task.description,
      dueDate: task.dueDate
    });
  };

  // Function to save edited task
  const saveEdit = async (taskId) => {
    // Validate form
    if (!editForm.title.trim() || !editForm.description.trim() || !editForm.dueDate) {
      alert('Title, description, and due date cannot be empty');
      return;
    }

    // Show confirmation dialog
    const confirmed = window.confirm('Are you sure you want to save these changes?');
    if (!confirmed) return;

    try {
      const response = await axios.put(`${API_URL}/${taskId}`, editForm);
      
      // Update tasks array with updated task
      setTasks(tasks.map(t => 
        t.id === taskId ? response.data : t
      ));
      
      // Reset edit state
      setEditingTask(null);
      setEditForm({ title: '', description: '', dueDate: '' });
      setError('');
    } catch (err) {
      setError('Failed to update task. Please try again.');
      console.error('Error updating task:', err);
    }
  };

  // Function to cancel editing
  const cancelEdit = () => {
    setEditingTask(null);
    setEditForm({ title: '', description: '', dueDate: '' });
  };

  // Function to delete a task
  const deleteTask = async (taskId) => {
    // Show confirmation dialog
    const confirmed = window.confirm('Are you sure you want to delete this task?');
    if (!confirmed) return;

    try {
      await axios.delete(`${API_URL}/${taskId}`);
      
      // Remove task from tasks array
      setTasks(tasks.filter(t => t.id !== taskId));
      setError('');
    } catch (err) {
      setError('Failed to delete task. Please try again.');
      console.error('Error deleting task:', err);
    }
  };

  // Handle input changes for new task form
  const handleNewTaskChange = (e) => {
    const { name, value } = e.target;
    setNewTask(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle input changes for edit form
  const handleEditFormChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle view navigation
  const showCompletedTasks = () => {
    setCurrentView('completed');
  };

  const showActiveTasks = () => {
    setCurrentView('active');
  };

  // Handle task completion with navigation
  const handleTaskCompletion = async (taskId) => {
    await toggleTaskCompletion(taskId);
    // If task was completed, navigate to completed tasks view
    const task = tasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      setCurrentView('completed');
    }
  };

  // Handle login
  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  // Handle logout
  const handleLogout = () => {
    const confirmed = window.confirm('Are you sure you want to logout?');
    if (confirmed) {
      setIsAuthenticated(false);
      setTasks([]); // Clear tasks on logout
      setError('');
    }
  };

  // If not authenticated, show login page
  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  // If showing completed tasks view
  if (currentView === 'completed') {
    return (
      <CompletedTasks 
        tasks={tasks}
        onToggleComplete={toggleTaskCompletion}
        onDelete={deleteTask}
        onBack={showActiveTasks}
      />
    );
  }

  return (
    <div className="App">
      <div className="container">
        <div className="app-header">
          <h1>To-Do List</h1>
          <button onClick={handleLogout} className="btn btn-secondary logout-btn">
            Logout
          </button>
        </div>
        
        {/* Error message */}
        {error && <div className="error-message">{error}</div>}
        
        {/* Add Task Form */}
        <div className="add-task-section">
          <h2>Add New Task</h2>
          <form onSubmit={addTask} className="task-form">
            <div className="form-group">
              <label htmlFor="title">Title:</label>
              <input
                type="text"
                id="title"
                name="title"
                value={newTask.title}
                onChange={handleNewTaskChange}
                placeholder="Enter task title"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="description">Description:</label>
              <textarea
                id="description"
                name="description"
                value={newTask.description}
                onChange={handleNewTaskChange}
                placeholder="Enter task description"
                rows="3"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="dueDate">Due Date:</label>
              <input
                type="date"
                id="dueDate"
                name="dueDate"
                value={newTask.dueDate}
                onChange={handleNewTaskChange}
              />
            </div>
            
            <button type="submit" className="btn btn-primary">
              Add Task
            </button>
          </form>
        </div>

        {/* Tasks List */}
        <div className="tasks-section">
          <div className="tasks-header">
            <h2>Active Tasks ({tasks.filter(task => !task.completed).length})</h2>
            <button onClick={showCompletedTasks} className="btn btn-secondary view-completed-btn">
              View Completed ({tasks.filter(task => task.completed).length})
            </button>
          </div>
          
          {loading ? (
            <div className="loading">Loading tasks...</div>
          ) : tasks.filter(task => !task.completed).length === 0 ? (
            <div className="no-tasks">No active tasks. Add your first task above!</div>
          ) : (
            <div className="tasks-list">
              {tasks.filter(task => !task.completed).map(task => (
                <div 
                  key={task.id} 
                  className={`task-item ${task.completed ? 'completed' : ''}`}
                >
                  <div className="task-header">
                    <div className="task-checkbox">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleTaskCompletion(task.id)}
                      />
                    </div>
                    
                    {editingTask === task.id ? (
                      <div className="edit-form">
                        <input
                          type="text"
                          name="title"
                          value={editForm.title}
                          onChange={handleEditFormChange}
                          className="edit-input"
                        />
                        <textarea
                          name="description"
                          value={editForm.description}
                          onChange={handleEditFormChange}
                          className="edit-textarea"
                          rows="2"
                        />
                        <input
                          type="date"
                          name="dueDate"
                          value={editForm.dueDate}
                          onChange={handleEditFormChange}
                          className="edit-input"
                        />
                      </div>
                    ) : (
                      <div className="task-content">
                        <h3 className="task-title">{task.title}</h3>
                        <p className="task-description">{task.description}</p>
                        <p className="task-due-date">Due: {task.dueDate}</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="task-actions">
                    {editingTask === task.id ? (
                      <>
                        <button 
                          onClick={() => saveEdit(task.id)}
                          className="btn btn-success btn-sm"
                        >
                          Save
                        </button>
                        <button 
                          onClick={cancelEdit}
                          className="btn btn-secondary btn-sm"
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button 
                          onClick={() => startEdit(task)}
                          className="btn btn-warning btn-sm"
                          disabled={task.completed}
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => deleteTask(task.id)}
                          className="btn btn-danger btn-sm"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
