import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import Button from '../common/Button';
import Input from '../common/Input';
import './Auth.css';

const Login = ({ onToggleForm }) => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  
  const { login } = useAuth();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }
    if (!formData.password) {
      newErrors.password = 'Password is required';
    }
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      setLoading(true);
      const result = await login(formData.username, formData.password);
      setLoading(false);
      
      if (!result.success) {
        setErrors({ form: result.error });
      }
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Welcome Back!</h2>
        <p className="auth-subtitle">Sign in to continue to SplitSmart</p>
        
        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            label="Username"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            error={errors.username}
            placeholder="Enter your username"
            icon="👤"
            required
          />
          
          <Input
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="Enter your password"
            icon="🔒"
            required
          />
          
          {errors.form && (
            <div className="auth-error">{errors.form}</div>
          )}
          
          <Button 
            type="submit" 
            variant="primary" 
            fullWidth 
            loading={loading}
          >
            Log In
          </Button>
        </form>
        
        <div className="auth-footer">
          <p>Don't have an account?</p>
          <Button 
            variant="text" 
            onClick={onToggleForm}
          >
            Register
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Login;