import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Login.css';
import axiosInstance from '../Services/AxiosConfig';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const navigate=useNavigate()
  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const reqBody = {
        email: formData.email,
        password: formData.password,
      };

      const result = await axiosInstance.post('/login', reqBody);
      if (result.status == 200) {
        localStorage.setItem('token', result.data.token);
        alert('login ')
        if(result.data.user.email=="adim@gmail.com")
        {
              navigate('/admin')
        }else{
          navigate("/landing")
        }

      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-left">
        <div className="auth-overlay">
          <h1>Welcome Back!</h1>
          <p>
            Discover amazing products and enjoy a seamless shopping experience.
          </p>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form">
          <h2>Login</h2>
          <p className="auth-subtitle">
            Welcome back! Please enter your details.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-options">
              <label>
                <input type="checkbox" />
                Remember me
              </label>

              <a href="#forgot">Forgot password?</a>
            </div>

            <button type="submit" className="auth-button">
              Login
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?
            <Link to="/register"> Create Account</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
