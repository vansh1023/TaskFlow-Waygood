import React, { useState } from "react";
import './navbar.scss'

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar">
      {/* Left */}
      <div className="nav-left">
        <h2 className="logo">TaskFlow</h2>
      </div>

      {/* Right */}
      <div className="nav-right">
        <ul className="nav-links">
          <li>Dashboard</li>
          <li>Tasks</li>
          <li>Settings</li>
        </ul>

        {/* Avatar Section */}
        <div className="profile" onClick={() => setOpen(!open)}>
          <img src="https://i.pravatar.cc/40" alt="user" className="avatar" />

          {open && (
            <div className="dropdown">
              <p>Profile</p>
              <p className="logout">Logout</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
