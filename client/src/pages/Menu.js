import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Menu() {
  const [userName, setUserName] = useState("");
  const [foods, setFoods] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [showToast, setShowToast] = useState(false); // ✅ Toast state

  const navigate = useNavigate();

  useEffect(() => {
    fetchFoods();
    updateCartCount();

    const savedName = localStorage.getItem("userName");
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  const fetchFoods = async () => {
    try {
      const res = await axios.get("http://localhost:8000/api/food");
      setFoods(res.data);
    } catch (error) {
      console.log("Error fetching foods");
    }
  };

  const updateCartCount = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce(
      (sum, item) => sum + (item.quantity || 1),
      0
    );
    setCartCount(totalItems);
  };

  // 🔥 UPDATED ADD TO CART WITH REAL FEEL
  const addToCart = (food) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];

    const itemIndex = existingCart.findIndex(
      (item) => item._id === food._id
    );

    if (itemIndex !== -1) {
      existingCart[itemIndex].quantity += 1;
    } else {
      existingCart.push({ ...food, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    updateCartCount();

    // ✅ Show toast
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 1500);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const categories = ["All", ...new Set(foods.map((item) => item.category))];

  const filteredFoods = foods
    .filter((food) =>
      selectedCategory === "All"
        ? true
        : food.category === selectedCategory
    )
    .filter((food) =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      food.description.toLowerCase().includes(searchTerm.toLowerCase())
    );

  return (
    <div style={pageStyle}>
      
      {/* BACKGROUND EMOJIS */}
      <div style={emojiBackground}>
        {Array(200)
          .fill("🍕 🍔 🍟 ☕ 🥤 🍩 🌮 🍗 ")
          .join("")}
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>

        {/* NAVBAR */}
        <div style={navbarStyle}>
          <h2 style={{ margin: 0 }}>🍕 ScanBite</h2>

          <div style={{ display: "flex", alignItems: "center" }}>
            <button onClick={() => navigate("/menu")} style={navStyle}>
              Menu
            </button>

            <button onClick={() => navigate("/cart")} style={navStyle}>
              Cart ({cartCount})
            </button>

            <button onClick={() => navigate("/orders")} style={navStyle}>
              Your Orders
            </button>

            <button onClick={() => navigate("/admin")} style={navStyle}>
              Admin
            </button>

            <span style={{ marginRight: "20px", fontWeight: "bold" }}>
              Hi, {userName} 👋
            </span>

            <button onClick={handleLogout} style={logoutButton}>
              Logout
            </button>
          </div>
        </div>

        {/* SEARCH */}
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <input
            type="text"
            placeholder="🔍 Search for pizza, burger, coffee..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={searchStyle}
          />
        </div>

        <h3 style={{ textAlign: "center", margin: "30px 0" }}>
          Our Delicious Menu
        </h3>

        {/* FOOD GRID */}
        <div style={gridStyle}>
          {filteredFoods.map((food) => (
            <div key={food._id} style={cardStyle}>
              <h3>{food.name}</h3>
              <p style={{ color: "#555" }}>{food.description}</p>
              <h4 style={{ color: "#142850" }}>₹{food.price}</h4>

              <button
                onClick={() => addToCart(food)}
                style={addButton}
                onMouseDown={(e) => {
                  e.target.style.transform = "scale(0.92)";
                }}
                onMouseUp={(e) => {
                  e.target.style.transform = "scale(1)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = "scale(1)";
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* ✅ TOAST POPUP */}
        {showToast && (
          <div style={toastStyle}>
            ✅ Item added to cart!
          </div>
        )}

      </div>
    </div>
  );
}

/* ===== STYLES ===== */

const pageStyle = {
  background: "#f4f6f8",
  minHeight: "100vh",
  position: "relative",
  overflow: "hidden"
};

const emojiBackground = {
  position: "absolute",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  fontSize: "28px",
  opacity: 0.08,
  whiteSpace: "pre-wrap",
  pointerEvents: "none"
};

const navbarStyle = {
  backgroundColor: "#142850",
  color: "white",
  padding: "15px 30px",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const navStyle = {
  marginRight: "20px",
  background: "transparent",
  border: "none",
  color: "white",
  fontWeight: "500",
  cursor: "pointer"
};

const logoutButton = {
  backgroundColor: "white",
  color: "#142850",
  border: "none",
  padding: "6px 12px",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

const searchStyle = {
  width: "50%",
  padding: "10px 15px",
  borderRadius: "25px",
  border: "1px solid #ccc",
  outline: "none",
  fontSize: "16px"
};

const gridStyle = {
  padding: "0 40px 40px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "25px"
};

const cardStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "15px",
  boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
  textAlign: "center"
};

const addButton = {
  marginTop: "10px",
  padding: "10px 20px",
  backgroundColor: "#142850",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  transition: "all 0.2s ease"
};

const toastStyle = {
  position: "fixed",
  bottom: "30px",
  right: "30px",
  backgroundColor: "#4caf50",
  color: "white",
  padding: "12px 20px",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
};

export default Menu;