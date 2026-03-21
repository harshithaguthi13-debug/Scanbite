import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const sortedOrders = savedOrders.sort(
      (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
    );

    setOrders(sortedOrders);
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  const getStatusColor = (status) => {
    if (status === "Preparing") return "#ff9800";
    if (status === "Out for Delivery") return "#2196f3";
    if (status === "Delivered") return "#4caf50";
    if (status === "Cancelled") return "#f44336";
    return "#333";
  };

  const totalOrders = orders.length;
  const totalRevenue = orders.reduce(
    (sum, order) => sum + (order.totalAmount || 0),
    0
  );
  const deliveredOrders = orders.filter(
    (order) => order.status === "Delivered"
  ).length;

  return (
    <div style={pageStyle}>
      
      {/* HEADER */}
      <div style={headerStyle}>
        <h2 style={{ color: "#2c3e50" }}>Admin Dashboard</h2>
        <button onClick={handleLogout} style={logoutBtn}>
          Logout
        </button>
      </div>

      {/* STAT CARDS */}
      <div style={cardContainer}>
        <div style={statCard}>
          <h3>Total Orders</h3>
          <p style={statNumber}>{totalOrders}</p>
        </div>

        <div style={statCard}>
          <h3>Total Revenue</h3>
          <p style={statNumber}>₹{totalRevenue}</p>
        </div>

        <div style={statCard}>
          <h3>Delivered Orders</h3>
          <p style={statNumber}>{deliveredOrders}</p>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <h3 style={{ marginBottom: "25px", color: "#2c3e50" }}>
        📦 Recent Orders
      </h3>

      {orders.length === 0 ? (
        <p>No past orders available.</p>
      ) : (
        orders.map((order, index) => (
          <div key={index} style={orderCard}>
            
            <div style={topRow}>
              <h4>Order #{orders.length - index}</h4>

              <span
                style={{
                  backgroundColor: getStatusColor(order.status),
                  color: "white",
                  padding: "6px 14px",
                  borderRadius: "20px",
                  fontSize: "13px",
                  fontWeight: "bold"
                }}
              >
                {order.status}
              </span>
            </div>

            <p style={subText}>
              🕒 {new Date(order.createdAt).toLocaleString()}
            </p>

            <p style={subText}>
              💳 Payment: {order.paymentMethod || "Cash"}
            </p>

            <h4 style={{ marginTop: "10px" }}>
              Total: ₹{order.totalAmount}
            </h4>

            <hr style={{ margin: "15px 0", borderColor: "#ddd" }} />

            {order.items.map((item, i) => (
              <div key={i} style={itemRow}>
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        ))
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const pageStyle = {
  minHeight: "100vh",
  padding: "40px",
  backgroundColor: "#eef1f5",   // ✅ Softer professional grey
  fontFamily: "Arial, sans-serif"
};

const headerStyle = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  marginBottom: "40px"
};

const logoutBtn = {
  padding: "8px 16px",
  backgroundColor: "#6c63ff",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  fontWeight: "bold"
};

const cardContainer = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
  gap: "25px",
  marginBottom: "40px"
};

const statCard = {
  background: "white",
  padding: "30px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
  textAlign: "center"
};

const statNumber = {
  fontSize: "28px",
  fontWeight: "bold",
  marginTop: "10px",
  color: "#6c63ff"
};

const orderCard = {
  background: "white",
  padding: "25px",
  marginBottom: "25px",
  borderRadius: "12px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)"
};

const topRow = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

const subText = {
  opacity: 0.7,
  marginBottom: "6px"
};

const itemRow = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "6px"
};

export default AdminDashboard;