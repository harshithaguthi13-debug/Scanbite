import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    // 🔥 AUTO STATUS UPDATE (except Cancelled & Delivered)
    const updatedOrders = savedOrders.map((order) => {
      if (order.status === "Cancelled" || order.status === "Delivered") {
        return order;
      }

      const orderTime = new Date(order.createdAt).getTime();
      const now = new Date().getTime();
      const diffMinutes = (now - orderTime) / 60000;

      if (diffMinutes > 2) {
        return { ...order, status: "Delivered" };
      } else if (diffMinutes > 1) {
        return { ...order, status: "Out for Delivery" };
      } else {
        return { ...order, status: "Preparing" };
      }
    });

    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  }, []);

  // 🎨 STATUS COLOR
  const getStatusColor = (status) => {
    if (status === "Preparing") return "orange";
    if (status === "Out for Delivery") return "blue";
    if (status === "Delivered") return "green";
    if (status === "Cancelled") return "red";
    return "black";
  };

  // ❌ CANCEL FULL ORDER
  const handleCancelOrder = (orderIndex) => {
    const updatedOrders = [...orders];
    updatedOrders[orderIndex].status = "Cancelled";

    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  };

  // ❌ CANCEL PARTICULAR ITEM
  const cancelItem = (orderIndex, itemIndex) => {
    const updatedOrders = [...orders];

    updatedOrders[orderIndex].items.splice(itemIndex, 1);

    const newTotal = updatedOrders[orderIndex].items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    updatedOrders[orderIndex].totalAmount = newTotal;

    if (updatedOrders[orderIndex].items.length === 0) {
      updatedOrders[orderIndex].status = "Cancelled";
    }

    localStorage.setItem("orders", JSON.stringify(updatedOrders));
    setOrders(updatedOrders);
  };

  // 🔁 REORDER
  const handleReorder = (orderItems) => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    orderItems.forEach((item) => {
      const index = existingCart.findIndex(
        (cartItem) => cartItem.name === item.name
      );

      if (index !== -1) {
        existingCart[index].quantity += item.quantity;
      } else {
        existingCart.push({ ...item });
      }
    });

    localStorage.setItem("cart", JSON.stringify(existingCart));
    navigate("/cart");
  };

  return (
    <div
      style={{
        padding: "30px",
        background: "#f4f6f8",
        minHeight: "100vh"
      }}
    >
      <h2>📦 Your Orders</h2>

      {orders.length === 0 ? (
        <p>No orders yet</p>
      ) : (
        orders.map((order, orderIndex) => (
          <div
            key={orderIndex}
            style={{
              background: "white",
              padding: "20px",
              marginTop: "20px",
              borderRadius: "12px",
              boxShadow: "0 6px 12px rgba(0,0,0,0.1)"
            }}
          >
            <h4>Total: ₹{order.totalAmount}</h4>

            {/* 💳 PAYMENT INFO */}
            <p><strong>Payment Method:</strong> {order.paymentMethod}</p>
            <p>
              <strong>Payment Status:</strong>{" "}
              {order.paymentStatus}
            </p>

            <p>
              Date: {new Date(order.createdAt).toLocaleString()}
            </p>

            <h4 style={{ color: getStatusColor(order.status) }}>
              Status: {order.status}
            </h4>

            <hr />

            {/* ITEMS */}
            {order.items.map((item, itemIndex) => (
              <div
                key={itemIndex}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "8px"
                }}
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                {order.status !== "Delivered" &&
                  order.status !== "Cancelled" && (
                    <button
                      onClick={() =>
                        cancelItem(orderIndex, itemIndex)
                      }
                      style={{
                        backgroundColor: "red",
                        color: "white",
                        border: "none",
                        padding: "4px 10px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        fontSize: "12px"
                      }}
                    >
                      Cancel Item
                    </button>
                  )}
              </div>
            ))}

            {/* ACTION BUTTONS */}
            <div style={{ marginTop: "15px" }}>
              <button
                onClick={() => handleReorder(order.items)}
                style={{
                  marginRight: "10px",
                  padding: "8px 15px",
                  backgroundColor: "#142850",
                  color: "white",
                  border: "none",
                  borderRadius: "6px",
                  cursor: "pointer"
                }}
              >
                🔁 Reorder
              </button>

              {order.status !== "Delivered" &&
                order.status !== "Cancelled" && (
                  <button
                    onClick={() =>
                      handleCancelOrder(orderIndex)
                    }
                    style={{
                      padding: "8px 15px",
                      backgroundColor: "red",
                      color: "white",
                      border: "none",
                      borderRadius: "6px",
                      cursor: "pointer"
                    }}
                  >
                    ❌ Cancel Order
                  </button>
                )}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Orders;