import React, { useState } from 'react';
import './Login.css';

// Login component with fixed credentials
function Login({ onLogin }) {
  const [credentials, setCredentials] = useState({
    username: 'yathu',
    password: '0731ya'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Fixed credentials for login
  const FIXED_CREDENTIALS = {
    username: 'yathu',
    password: '0731ya'
  };

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({
      ...prev,
      [name]: value
    }));
    setError(''); // Clear error when user types
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validate form
    if (!credentials.username.trim() || !credentials.password.trim()) {
      setError('Please enter both username and password');
      setLoading(false);
      return;
    }

    // Simulate API call delay
    setTimeout(() => {
      // Check credentials against fixed values
      if (credentials.username === FIXED_CREDENTIALS.username && 
          credentials.password === FIXED_CREDENTIALS.password) {
        // Successful login
        onLogin();
      } else {
        // Failed login
        setError('Invalid username or password');
      }
      setLoading(false);
    }, 500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>To-Do List</h1>
          <p>Please login to continue</p>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              name="username"
              value={credentials.username}
              onChange={handleChange}
              placeholder="Enter username"
              disabled={loading}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="Enter password"
              disabled={loading}
              autoComplete="current-password"
            />
          </div>

          <button 
            type="submit" 
            className="login-btn"
            disabled={loading}
          >
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="login-info">
          <h3>Demo Credentials:</h3>
          <p><strong>Username:</strong> yathu</p>
          <p><strong>Password:</strong> 0731ya</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
