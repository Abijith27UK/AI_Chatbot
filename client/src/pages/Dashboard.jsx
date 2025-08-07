import { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../App.css';

export const Dashboard = () => {
  const [user, setUser] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return nav('/login');

    axios
      .get(`${import.meta.env.VITE_API_URL}/api/auth`, {
        headers: { 'x-auth-token': token },
      })
      .then(res => {
        setUser(res.data);

        // ✅ Welcome toast
        toast.success(`Welcome back, ${res.data.name}!`, {
          position: 'top-right',
          autoClose: 3000,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
          theme: 'colored',
        });
      })
      .catch(() => nav('/login'));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    nav('/login');
    toast.info('You have been logged out', {
      position: 'top-right',
      autoClose: 2500,
      hideProgressBar: false,
      pauseOnHover: true,
      draggable: true,
      theme: 'light',
    });
  };

  const handleTask = () => {
    nav('/task');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Welcome to Plivo</h1>
        <p>Your personal dashboard</p>
      </div>

      {user ? (
        <>
          <div className="dashboard-user">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>

          <div className="dashboard-buttons">
            <button onClick={handleTask}>Go to Task</button>
            <button onClick={handleLogout}>Logout</button>
          </div>
        </>
      ) : (
        <p>Loading user info…</p>
      )}
    </div>
  );
};

export default Dashboard;
