import React, { useState } from "react";
import './registerform.scss'

const RegisterForm = () => {

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Register Data:", { name, email, password });
  };

  return (

    <form className="register-form" onSubmit={handleSubmit}>
      <div className="field">
        <label>Name</label>
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      <div className="field">
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="field">
        <label>Password</label>
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <button type="submit" className="btn primary">
        Register
      </button>
    </form>
  );
};

export default RegisterForm;
