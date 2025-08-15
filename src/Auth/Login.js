import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({
    email: '',
    password: ''
  });

  function setValues(e) {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (loginData.email === "admin@gmail.com" && loginData.password === "admin123") {
      navigate("/dashboard");
    } else {
      alert(
        `email = admin@gmail.com
        password === "admin123
        `
      );
    }

    setLoginData({
      email: '',
      password: ''
    });
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4 shadow-lg text-white " style={{ background:'#171F2F', maxWidth: '400px', borderRadius: '10px' }}>
        
        <h3 className="text-center mb-4">
          Only for <span className=" fw-bold" style={{ color:'#22C55E'}}>Admin</span>
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              onChange={setValues}
              value={loginData.email}
              name="email"
              type="email"
              required
              placeholder="admin@gmail.com"
              className="form-control bg-transparent text-white placeholder-white"
            />
          </div>

          <div className="mb-3">
            <input
              onChange={setValues}
              value={loginData.password}
              name="password"
              type="password"
              required
              placeholder="admin123"
              className="form-control bg-transparent text-white placeholder-white"
            />
          </div>

          <button
            type="submit"
            className="btn w-100 fw-bold"
            style={{ background:'#22C55E', color:'white'}}
          >
            Login
          </button>
        </form>

      </div>
    </div>
  );
}

export default Login;
