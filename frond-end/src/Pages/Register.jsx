import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Register.css';
import axiosInstance from '../Services/AxiosConfig';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleChange = e => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value, 
    });
  };

  const handleSubmit = async e => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    try {
      const reqBody = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
      };

      const result = await axiosInstance.post('/register', reqBody);
      if (result.status == 201) {
        alert('Registration successfully');
      }
      setFormData({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="register-container">
      <div className="register-left">
        <div className="register-overlay">
          <h1>Join Our Community!</h1>
          <p>Create your account and explore our exclusive collection.</p>
        </div>
      </div>

      <div className="register-right">
        <div className="register-form">
          <h2>Create Account</h2>
          <p className="register-subtitle">
            Enter your details to get started.
          </p>

          <form onSubmit={handleSubmit}>
            <div className="register-group">
              <label>Full Name</label>
              <input
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-group">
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

            <div className="register-group">
              <label>Password</label>
              <input
                type="password"
                name="password"
                placeholder="Create a password"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <div className="register-group">
              <label>Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm your password"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="register-button">
              Create Account
            </button>
          </form>

          <p className="register-switch">
            Already have an account?
            <Link to="/"> Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
