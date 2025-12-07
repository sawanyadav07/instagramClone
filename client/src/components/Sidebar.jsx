import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">Instagram</h2>

      <nav className="sidebar-nav">
        <Link to="/">🏠 Home</Link>
        <Link to="/explore">🔍 Explore</Link>
        <Link to="/messages">💬 Messages</Link>
        <Link to="/profile">👤 Profile</Link>
        <Link to="/settings">⚙️ Settings</Link>
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        📕 Logout
      </button>
    </div>
  );
};

export default Sidebar;
