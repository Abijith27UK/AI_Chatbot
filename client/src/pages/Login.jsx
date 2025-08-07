import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export const Login = () => {
  const [email, setEmail] = useState('');
  const [pass, setPass]   = useState('');
  const nav = useNavigate();

  const hS = async e => {
    e.preventDefault();
    try {
        const { data } = await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        { email, password: pass }
        );
        localStorage.setItem('token', data.token);
        nav('/dashboard');
    } catch (err) {
        console.error('Login error:', err.response?.data || err.message);
        alert(err.response?.data?.errors?.[0]?.msg || 'Login failed');
    }
  };

  return (
    <div className="auth-card">
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Login to your Plivo Account</h2>
      <form onSubmit={hS}>
        <div className="form-group">
          <input
            type="email"
            value={email}
            placeholder=" "
            onChange={e => setEmail(e.target.value)}
            required
          />
          <label>Email</label>
        </div>
        <div className="form-group">
          <input
            type="password"
            value={pass}
            placeholder=" "
            onChange={e => setPass(e.target.value)}
            required
          />
          <label>Password</label>
        </div>
        <button type="submit">Log In</button>
      </form>
      <p>New here? <Link to="/signup">Create an account</Link></p>
    </div>
  );
}

export default Login;