import React, { useState } from 'react';
import './login.css';
import { FaUser, FaLock, FaLeaf, FaArrowRight } from 'react-icons/fa';

const Login = ({ onLogin, role = 'admin', onBack }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    
    let isValid = false;
    
    if (role === 'admin') {
        isValid = username === 'Admin' && password === 'Admin123';
    } else if (role === 'user') {
        isValid = username === 'User' && password === 'User123';
    }
    
    if (isValid) {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            onLogin(role);
        }, 800);
    } else {
        setError('Invalid credentials. Please try again.');
    }
  };

  return (
    <div className="login-container">
        <div className="login-card">
            <div className="login-header">
                <div className="login-logo">
                    <FaLeaf />
                </div>
                <h2>{role === 'admin' ? 'Admin Portal' : 'User Portal'}</h2>
                <p>{role === 'admin' ? 'Sign in to manage the system' : 'Sign in to your account'}</p>
                {onBack && (
                    <button 
                        onClick={onBack}
                        className="btn btn-link text-white-50 p-0 mt-2"
                        style={{ fontSize: '0.85rem', textDecoration: 'none' }}
                    >
                        ← Back to role selection
                    </button>
                )}
            </div>

            {error && (
                <div className="alert alert-danger py-2 text-center small mb-3 border-0" style={{ background: 'rgba(239, 68, 68, 0.2)', color: '#fca5a5' }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                <div className="login-input-group">
                    <div className="login-input-icon">
                        <FaUser />
                    </div>
                    <input 
                        type="text" 
                        className="login-input" 
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        required
                    />
                </div>

                <div className="login-input-group">
                    <div className="login-input-icon">
                        <FaLock />
                    </div>
                    <input 
                        type="password" 
                        className="login-input" 
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>

                <div className="login-links">
                    <div className="d-flex align-items-center gap-2">
                        <input type="checkbox" id="rememberMe" style={{ accentColor: '#3b82f6' }} />
                        <label htmlFor="rememberMe">Remember me</label>
                    </div>
                    <a href="#">Forgot Password?</a>
                </div>

                <button type="submit" className="login-btn">
                    {loading ? 'Authenticating...' : 'Sign In'}
                </button>
            </form>
        </div>
    </div>
  );
};

export default Login;
