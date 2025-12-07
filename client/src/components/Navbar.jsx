import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <header className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">InstaClone</Link>
      </div>

      <div className="nav-right">
        {user ? (
          <>
            <Link to="/">Home</Link>
            <Link to="/profile">Profile</Link>
            <button className="link-as-btn" onClick={logout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/signup" className="signup-link">Signup</Link>
          </>
        )}
      </div>
    </header>
  );
};

export default Navbar;
