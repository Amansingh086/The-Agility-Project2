import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Registration Modal State
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regMessage, setRegMessage] = useState('');

  const navigate = useNavigate();

  // Initialize empty users array in local storage if not exists
  useEffect(() => {
    if (!localStorage.getItem('users')) {
      localStorage.setItem('users', JSON.stringify([]));
    }
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const userExists = users.find(u => u.email === email && u.password === password);

    if (userExists) {
      navigate('/dashboard');
    } else {
      setError('Invalid email or password. Please register if you haven\'t.');
    }
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];

    if (users.find(u => u.email === regEmail)) {
      setRegMessage('Email already registered.');
      return;
    }

    const newUser = { name: regName, email: regEmail, password: regPassword };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));

    setRegMessage('Registration successful! You can now sign in.');
    setTimeout(() => {
      setIsRegisterOpen(false);
      setRegName('');
      setRegEmail('');
      setRegPassword('');
      setRegMessage('');
    }, 2000);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h2>Welcome Back</h2>
          <p>Login in to access your dashboard</p>
        </div>
        <form onSubmit={handleLogin} className="login-form">
          <div className="input-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="error-text">{error}</p>}
          <div className="button-group">
            <button type="submit" className="submit-btn">
              Login In
            </button>
            <button type="button" className="btn-secondary" onClick={() => setIsRegisterOpen(true)}>
              Register
            </button>
          </div>
        </form>
      </div>

      {isRegisterOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="login-header">
              <h2>Create Account</h2>
              <p>Join us today</p>
            </div>
            <form onSubmit={handleRegister} className="login-form">
              <div className="input-group">
                <label htmlFor="regName">Full Name</label>
                <input
                  type="text"
                  id="regName"
                  placeholder="John Doe"
                  value={regName}
                  onChange={(e) => setRegName(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="regEmail">Email Address</label>
                <input
                  type="email"
                  id="regEmail"
                  placeholder="you@example.com"
                  value={regEmail}
                  onChange={(e) => setRegEmail(e.target.value)}
                  required
                />
              </div>
              <div className="input-group">
                <label htmlFor="regPassword">Password</label>
                <input
                  type="password"
                  id="regPassword"
                  placeholder="••••••••"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  required
                />
              </div>
              {regMessage && <p className="success-text">{regMessage}</p>}
              <div className="button-group">
                <button type="submit" className="submit-btn">
                  Register
                </button>
                <button type="button" className="btn-secondary" onClick={() => setIsRegisterOpen(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
