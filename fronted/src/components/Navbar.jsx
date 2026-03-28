


import { Link, useNavigate, useLocation } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => (location.pathname === path ? styles.activeLink : {});

  return (
    <nav style={styles.navbar}>
    
      <div style={styles.logo}>TeacherPortal</div>
      
     
      <div style={styles.navLinks}>
        <Link to="/dashboard" style={{ ...styles.link, ...isActive("/dashboard") }}>
          Dashboard
        </Link>
        <Link to="/teachers" style={{ ...styles.link, ...isActive("/teachers") }}>
          Teachers List
        </Link>
        <Link to="/users" style={{ ...styles.link, ...isActive("/users") }}>
          Users
        </Link>
      </div>

    
      <div style={styles.buttonContainer}>
        <button onClick={logout} style={styles.logoutBtn}>
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 20px",
    height: "60px",
    backgroundColor: "#2c3e50",
    color: "white",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  logo: {
    fontSize: "1.2rem",
    fontWeight: "bold",
    flex: "0 0 auto", 
  },
  navLinks: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    flex: "1", // This pushes the logo and button to the sides
  },
  link: {
    color: "#bdc3c7",
    textDecoration: "none",
    fontSize: "14px",
    transition: "0.3s",
  },
  activeLink: {
    color: "#fff",
    borderBottom: "2px solid #3498db",
    paddingBottom: "5px",
  },
  buttonContainer: {
    flex: "0 0 auto", // Keeps the button container only as wide as the button
    display: "flex",
    justifyContent: "flex-end",
  },
  logoutBtn: {
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    padding: "6px 14px", // Small, compact padding
    fontSize: "13px",    // Simple, small font
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background 0.2s",
  },
};