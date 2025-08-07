import { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

export const Signup = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const nav = useNavigate();

  const hC = e => setForm({ ...form, [e.target.name]: e.target.value });

  const hS = async e => {
    e.preventDefault();
    const { data } = await axios.post(
      `${import.meta.env.VITE_API_URL}/api/auth/signup`,
      form
    );
    localStorage.setItem('token', data.token);
    nav('/');
  };

  return (
    <div className="auth-card">
      <h2 style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Create Your Plivo Account</h2>
      <form onSubmit={hS}>
        <div className="form-group">
          <input
            name="name"
            placeholder=" "
            onChange={hC}
            required
          />
          <label>Name</label>
        </div>
        <div className="form-group">
          <input
            name="email"
            placeholder=" "
            onChange={hC}
            required
          />
          <label>Email</label>
        </div>
        <div className="form-group">
          <input
            name="password"
            type="password"
            placeholder=" "
            onChange={hC}
            required
          />
          <label>Password</label>
        </div>
        <button type="submit">Create Account</button>
      </form>
      <p>Already have an account? <Link to="/login">Log in</Link></p>
    </div>
  );
}

export default Signup;