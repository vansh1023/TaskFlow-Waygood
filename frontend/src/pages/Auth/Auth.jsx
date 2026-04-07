import React, { useState } from "react";
import './auth.scss'

import LoginForm from "../../components/Auth/LoginForm/LoginForm.jsx";
import RegisterForm from "../../components/Auth/RegisterForm/RegisterForm.jsx";


const Auth = () => {

    const [isLogin, setIsLogin] = useState(true);

  return (

    <div className="auth">
      <div className="container">
        <h1 className="title">TaskFlow</h1>

        <div className="tabs">
          <button
            className={`tab ${isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>

          <button
            className={`tab ${!isLogin ? "active" : ""}`}
            onClick={() => setIsLogin(false)}
          >
            Register
          </button>
        </div>

        <div className="form-container">
          {isLogin ? <LoginForm /> : <RegisterForm />}
        </div>
      </div>
    </div>
  );
};

export default Auth;
