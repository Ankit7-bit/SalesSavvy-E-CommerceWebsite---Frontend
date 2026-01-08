// RegistrationPage.jsx
import React, { useState } from 'react';
import './assets/styles.css';
import { useNavigate, Link } from 'react-router-dom';
import { User, Mail, Lock, UserPlus, Shield } from 'lucide-react';

export default function RegistrationPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    if (!username.trim() || !email.trim() || !password.trim() || !role) {
      setError("All fields are required");
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:9090/api/users/register', {
        method: 'POST', 
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, email, password, role }),
      });
      
      const data = await response.json();

      if (response.ok) {
        console.log('User registered successfully:', data);
        // Redirect to login page
        navigate('/');
      } else {
        throw new Error(data.error || 'Registration failed');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="page-layout">
      <div className="page-container">
        <div className="form-container">
          <div style={{ marginBottom: "8px" }}>
            <UserPlus size={48} style={{ color: "#00ABE4", marginBottom: "16px" }} />
          </div>
          <h1 className="form-title">Create Account</h1>
          <p style={{ color: "#6b7280", fontSize: "0.9rem", marginBottom: "8px" }}>
            Join us today and start your journey
          </p>
          {error && <p className="error-message">{error}</p>}
          <form onSubmit={handleSignUp} className="form-content">
            <div className="form-group">
              <label htmlFor="username" className="form-label">
                <User size={16} />
                Username
              </label>
              <input
                id="username"
                type="text"
                placeholder="Choose a username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="form-input"
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">
                <Mail size={16} />
                Email
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="form-input"
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">
                <Lock size={16} />
                Password
              </label>
              <input
                id="password"
                type="password"
                placeholder="Create a strong password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="form-input"
                disabled={isLoading}
              />
            </div>
            <div className="form-group">
              <label htmlFor="role" className="form-label">
                <Shield size={16} />
                Role
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                required
                className="form-select"
                disabled={isLoading}
              >
                <option value="" disabled>Select your role</option>
                <option value="CUSTOMER">Customer</option>
              </select>
            </div>
            <button type="submit" className="form-button" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Sign Up"}
            </button>
          </form>
          <div className="form-footer">
            <p style={{ margin: 0 }}>
              Already have an account?{' '}
              <Link to="/" className="form-link">Log in here</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
