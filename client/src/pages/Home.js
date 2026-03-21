import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userName");
    localStorage.removeItem("userId");
    navigate("/");
  };

  const goToMenu = () => {
    navigate("/menu");
  };

  return (
    <div style={pageStyle}>
      {/* Overlay */}
      <div style={overlayStyle}></div>

      {/* Left Content */}
      <div style={contentStyle}>
        <h1 style={{ fontSize: "55px", marginBottom: "15px" }}>
          Welcome to
        </h1>

        <h1 style={{ fontSize: "55px", marginBottom: "25px" }}>
          <span style={{ color: "#ff9800" }}>ScanBite</span>
        </h1>

        <p style={{ fontSize: "18px", marginBottom: "30px" }}>
          Fresh • Tasty • Delivered Fast
        </p>

        <button onClick={goToMenu} style={primaryButton}>
          View Menu
        </button>

        <button onClick={handleLogout} style={secondaryButton}>
          Logout
        </button>
      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const pageStyle = {
  height: "100vh",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1568901346375-23c9450c58cd')",
  backgroundSize: "contain",   // 👈 keeps burger shape clear
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right center",  // 👈 forces burger to RIGHT
  backgroundColor: "#111",  // fallback dark background
  display: "flex",
  alignItems: "center",
  paddingLeft: "8%",
  position: "relative",
  color: "white"
};

const overlayStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  bottom: 0,
  width: "60%",   // 👈 darkens only left side
  background: "linear-gradient(to right, rgba(0,0,0,0.8), rgba(0,0,0,0))",
  zIndex: 0
};

const contentStyle = {
  position: "relative",
  zIndex: 1,
  maxWidth: "500px"
};

const primaryButton = {
  padding: "12px 30px",
  marginRight: "15px",
  backgroundColor: "#ff9800",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "16px"
};

const secondaryButton = {
  padding: "12px 30px",
  backgroundColor: "white",
  color: "#142850",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  fontWeight: "bold",
  fontSize: "16px"
};

export default Home;