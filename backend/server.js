const express = require('express');
const cors = require('cors');
const path = require('path');

// Initialize Express app
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors()); // Enable CORS for frontend-backend communication
app.use(express.json()); // Parse JSON bodies

// In-memory storage for tasks (simple array)
let tasks = [
  {
    id: 1,
    title: "Sample Task",
    description: "This is a sample task to get started",
    dueDate: "2024-12-31",
    completed: false
  }
];

let nextId = 2;

// Helper function to find task by ID
const findTaskById = (id) => {
  return tasks.find(task => task.id === parseInt(id));
};

// REST API Endpoints

// GET /tasks - Fetch all tasks
app.get('/tasks', (req, res) => {
  try {
    res.json(tasks);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// POST /tasks - Add a new task
app.post('/tasks', (req, res) => {
  try {
    const { title, description, dueDate } = req.body;
    
    // Validate required fields
    if (!title || !description || !dueDate) {
      return res.status(400).json({ 
        error: 'Title, description, and due date are required' 
      });
    }
    
    // Create new task
    const newTask = {
      id: nextId++,
      title: title.trim(),
      description: description.trim(),
      dueDate: dueDate,
      completed: false
    };
    
    // Add to tasks array
    tasks.push(newTask);
    
    // Return the new task
    res.status(201).json(newTask);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create task' });
  }
});

// PUT /tasks/:id - Update task (title, description, completed status)
app.put('/tasks/:id', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    const { title, description, completed } = req.body;
    
    // Find the task
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    // Update task fields (only update provided fields)
    if (title !== undefined) {
      tasks[taskIndex].title = title.trim();
    }
    if (description !== undefined) {
      tasks[taskIndex].description = description.trim();
    }
    if (completed !== undefined) {
      tasks[taskIndex].completed = Boolean(completed);
    }
    
    // Return updated task
    res.json(tasks[taskIndex]);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// DELETE /tasks/:id - Delete a single task
app.delete('/tasks/:id', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);
    
    // Find the task
    const taskIndex = tasks.findIndex(task => task.id === taskId);
    
    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }
    
    // Remove task from array
    const deletedTask = tasks.splice(taskIndex, 1)[0];
    
    // Return deleted task
    res.json(deletedTask);
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API endpoints available at:`);
  console.log(`  GET    /tasks     - Get all tasks`);
  console.log(`  POST   /tasks     - Create new task`);
  console.log(`  PUT    /tasks/:id - Update task`);
  console.log(`  DELETE /tasks/:id - Delete task`);
});
