git checkout -b has

git add .

git commit -m "make changes in pnl function and increase upload size"

git push origin has












# To-Do List Application

A simple full-stack To-Do List application built with React (frontend) and Node.js with Express (backend).

## Features

### Frontend (React)
- ✅ Clean and simple UI with basic CSS
- ✅ Display tasks with title, description, and due date
- ✅ Mark tasks as completed with checkbox
- ✅ Completed tasks show with strikethrough text and grey color
- ✅ Add new tasks with validation
- ✅ Edit existing tasks with confirmation dialog
- ✅ Delete tasks with confirmation dialog
- ✅ Real-time UI updates

### Backend (Node.js + Express)
- ✅ REST API with full CRUD operations
- ✅ In-memory storage (no database required)
- ✅ CORS enabled for frontend-backend communication
- ✅ Error handling and validation

## Project Structure

```
pro/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── package.json
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the React development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/tasks` | Fetch all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |
| GET | `/health` | Health check endpoint |

### Task Object Structure

```json
{
  "id": 1,
  "title": "Sample Task",
  "description": "This is a sample task",
  "dueDate": "2024-12-31",
  "completed": false
}
```

## Usage

1. **Start both servers**: Make sure both backend (port 5000) and frontend (port 3000) are running
2. **Add Tasks**: Fill in the title, description, and due date, then click "Add Task"
3. **Mark Complete**: Check the checkbox next to a task to mark it as completed
4. **Edit Tasks**: Click the "Edit" button, modify the fields, then click "Save"
5. **Delete Tasks**: Click the "Delete" button and confirm the deletion

## Features Details

### Adding Tasks
- All fields (title, description, due date) are required
- Tasks are automatically added to the list
- Form resets after successful submission

### Editing Tasks
- Click "Edit" button on any task
- Modify title and description
- Click "Save" to confirm changes (shows confirmation dialog)
- Click "Cancel" to discard changes

### Deleting Tasks
- Click "Delete" button on any task
- Confirmation dialog appears before deletion
- Task is immediately removed after confirmation

### Task Completion
- Check the checkbox to mark task as completed
- Completed tasks appear with:
  - Grey background
  - Strikethrough text
  - Reduced opacity
- Uncheck to mark as incomplete again

## Development

### Backend Development
- Use `npm run dev` to start with nodemon for auto-restart
- Server runs on port 5000 by default
- Tasks are stored in memory (reset on server restart)

### Frontend Development
- React development server with hot reload
- Axios for API communication
- Functional components with hooks (useState, useEffect)

## Troubleshooting

### Common Issues

1. **Frontend can't connect to backend**
   - Make sure backend server is running on port 5000
   - Check for CORS errors in browser console
   - Verify both servers are running in different terminals

2. **Tasks not loading**
   - Check backend server is running
   - Check browser console for errors
   - Verify API endpoints are accessible

3. **Port conflicts**
   - Backend: Change PORT in server.js or set environment variable
   - Frontend: React will automatically suggest alternative port

### Error Messages
- "Failed to fetch tasks": Backend server not running or network issue
- "Please fill in all fields": Form validation error
- "Task not found": Trying to update/delete non-existent task

## Technologies Used

### Frontend
- React 18.2.0
- React DOM 18.2.0
- Axios 1.6.0
- React Scripts 5.0.1

### Backend
- Node.js
- Express 4.18.2
- CORS 2.8.5

## License

This project is open source and available under the MIT License.
