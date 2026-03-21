import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Menu() {
  const [userName, setUserName] = useState("");
  const [foods, setFoods] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [showToast, setShowToast] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    fetchFoods();
    updateCartCount();

    const savedName = localStorage.getItem("userName");
    if (savedName) {
      setUserName(savedName);
    }
  }, []);

  // ✅ FETCH DATA
  const fetchFoods = async () => {
    try {
      const res = await axios.get(
        "https://scanbitefood.onrender.com/api/food"
      );

      console.log("API DATA:", res.data); // 👈 DEBUG
      setFoods(res.data);
    } catch (error) {
      console.log("Error fetching foods", error);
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

    setShowToast(true);
    setTimeout(() => setShowToast(false), 1500);
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  // ✅ FILTER
  const filteredFoods = foods.filter((food) =>
    food.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    food.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={pageStyle}>
      <div style={emojiBackground}>
        {Array(200).fill("🍕 🍔 🍟 ☕ 🥤 🍩 🌮 🍗 ").join("")}
      </div>

      <div style={{ position: "relative", zIndex: 1 }}>
        <div style={navbarStyle}>
          <h2>🍕 ScanBite</h2>

          <div>
            <button onClick={() => navigate("/menu")} style={navStyle}>
              Menu
            </button>
            <button onClick={() => navigate("/cart")} style={navStyle}>
              Cart ({cartCount})
            </button>
            <button onClick={() => navigate("/orders")} style={navStyle}>
              Orders
            </button>
            <button onClick={() => navigate("/admin")} style={navStyle}>
              Admin
            </button>

            <span style={{ marginRight: "15px" }}>
              Hi, {userName}
            </span>

            <button onClick={handleLogout} style={logoutButton}>
              Logout
            </button>
          </div>
        </div>

        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <input
            type="text"
            placeholder="🔍 Search food..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={searchStyle}
          />
        </div>

        <h3 style={{ textAlign: "center", margin: "30px 0" }}>
          Our Delicious Menu
        </h3>

        {/* ✅ GRID DISPLAY */}
        <div style={gridStyle}>
          {filteredFoods.length === 0 ? (
            <p>No items found</p>
          ) : (
            filteredFoods.map((food) => (
              <div key={food._id} style={cardStyle}>
                <h3>{food.name}</h3>
                <p>{food.description}</p>
                <p><b>{food.category}</b></p>
                <h4>₹{food.price}</h4>

                <button
                  onClick={() => addToCart(food)}
                  style={addButton}
                >
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </div>

        {showToast && (
          <div style={toastStyle}>
            ✅ Item added to cart!
          </div>
        )}
      </div>
    </div>
  );
}

export default Menu;