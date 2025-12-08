import React, { useContext, useEffect, useState } from "react";
import { StoreContext } from "../../context/StoreContext";
import "./Orders.css";

const Orders = () => {
  const { url, token } = useContext(StoreContext);
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    if (!token) return;

    const res = await fetch(`${url}/api/order/user-orders`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    console.log("Orders:", data);
    
    if (data.success) setOrders(data.orders);
    console.log("Updated Orders List:", data.orders);

  };

  const cancelOrder = async (orderId) => {
    if (!window.confirm("Cancel this order?")) return;

    const res = await fetch(`${url}/api/order/cancel/${orderId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    const data = await res.json();
    console.log("Cancel Response:", data);

    if (data.success) {
      alert("Order cancelled successfully!");
      fetchOrders(); // 🔥 Refresh UI after cancel
    } else {
      alert(data.message || "Failed to cancel order");
    }
  };

  // ▶ Load orders when component loads
  useEffect(() => {
    fetchOrders();
  }, [token]);

  return (
    <div className="orders">
      <h2>Your Orders</h2>

      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        orders.map((order, index) => (
          <div key={order._id} className="order-item">
            <h4>Order #{index + 1}</h4>
            <p>Total: ${order.totalAmount}</p>
            <p>Date: {new Date(order.createdAt).toLocaleString()}</p>
            <button
              className="cancel-btn"
              onClick={() => cancelOrder(order._id)}
            >
              Cancel Order
            </button>
          </div>
        ))
      )}
    </div>
  );
};

export default Orders;
