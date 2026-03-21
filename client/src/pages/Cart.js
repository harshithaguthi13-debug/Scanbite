import React, { useEffect, useState } from "react";

function Cart() {
  const [cart, setCart] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const updateCart = (updatedCart) => {
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    setCart(updatedCart);
  };

  const increaseQty = (index) => {
    const updatedCart = [...cart];
    updatedCart[index].quantity += 1;
    updateCart(updatedCart);
  };

  const decreaseQty = (index) => {
    const updatedCart = [...cart];

    if (updatedCart[index].quantity > 1) {
      updatedCart[index].quantity -= 1;
    } else {
      updatedCart.splice(index, 1);
    }

    updateCart(updatedCart);
  };

  const emptyCart = () => {
    localStorage.removeItem("cart");
    setCart([]);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // ✅ UPDATED CHECKOUT WITH PAYMENT
  const handleCheckout = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }

    const existingOrders =
      JSON.parse(localStorage.getItem("orders")) || [];

    const newOrder = {
      items: cart,
      totalAmount: total,
      paymentMethod: paymentMethod,
      paymentStatus:
        paymentMethod === "Cash on Delivery" ? "Pending" : "Paid",
      status: "Preparing",
      createdAt: new Date().toISOString()
    };

    existingOrders.push(newOrder);

    localStorage.setItem("orders", JSON.stringify(existingOrders));

    alert("Order placed successfully!");

    localStorage.removeItem("cart");
    setCart([]);
  };

  return (
    <div style={{ background: "#f4f6f8", minHeight: "100vh", padding: "30px" }}>
      
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <h2>🛒 Your Cart</h2>
        <a href="/menu" style={{ textDecoration: "none" }}>
          ⬅ Back to Menu
        </a>
      </div>

      {cart.length === 0 ? (
        <p style={{ marginTop: "20px" }}>Cart is empty</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div
              key={index}
              style={{
                background: "white",
                padding: "20px",
                marginTop: "15px",
                borderRadius: "12px",
                boxShadow: "0 6px 12px rgba(0,0,0,0.1)"
              }}
            >
              <h3>{item.name}</h3>
              <p>Price: ₹{item.price}</p>

              <div style={{ marginTop: "10px" }}>
                <button onClick={() => decreaseQty(index)}>−</button>
                <span style={{ margin: "0 12px" }}>
                  {item.quantity}
                </span>
                <button onClick={() => increaseQty(index)}>+</button>
              </div>
            </div>
          ))}

          <h3 style={{ marginTop: "20px" }}>
            Total: ₹{total}
          </h3>

          {/* 💳 PAYMENT METHOD */}
          <div style={{ marginTop: "20px" }}>
            <h4>Select Payment Method</h4>

            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
              style={{
                padding: "8px",
                borderRadius: "6px",
                marginTop: "10px"
              }}
            >
              <option>Cash on Delivery</option>
              <option>UPI</option>
              <option>Card</option>
            </select>
          </div>

          {/* ACTION BUTTONS */}
          <div style={{ marginTop: "20px" }}>
            <button
              onClick={handleCheckout}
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
              Checkout
            </button>

            <button
              onClick={emptyCart}
              style={{
                padding: "8px 15px",
                backgroundColor: "#dc3545",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
              }}
            >
              Empty Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;