// OrderHistory.jsx
import React, { useEffect, useState, useContext } from "react";
import {
  collection,
  query,
  where,
  orderBy,
  getDocs,
} from "firebase/firestore";
import { db } from "./firebase";
import { AuthContext } from "./AuthContext";

const OrderHistory = () => {
  const { user } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const q = query(
          collection(db, "orders"),
          where("userId", "==", user.uid),
          orderBy("placedAt", "desc")
        );
        const snap = await getDocs(q);
        const data = snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
        setOrders(data);
      } catch (err) {
        console.error("Failed to fetch orders:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (loading) {
    return (
      <div className="cart-page">
        <div className="page-hd">
          <h1>Order History</h1>
          <p>Loading your past orders...</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="cart-page">
        <div className="cart-body">
          <div className="cart-empty-state">
            <div className="big-em">📋</div>
            <h2>No orders yet</h2>
            <p>Place your first order and it will appear here.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="page-hd">
        <h1>Order History</h1>
        <p>Hi, {user?.displayName || user?.email} — here are all your past orders.</p>
      </div>

      <div>
        {orders.map((order) => {
          const date = order.placedAt?.toDate
            ? order.placedAt.toDate().toLocaleString()
            : "Just now";

          return (
            <div className="order-history-card" key={order.id}>
              <div className="oh-header">
                <div>
                  <span className="oh-label">Order ID:</span>
                  <span className="oh-id"> #{order.id.slice(0, 8).toUpperCase()}</span>
                </div>
                <div className="oh-date">{date}</div>
              </div>

              <table className="oh-table">
                <thead>
                  <tr>
                    <th>Quantity</th>
                    <th>Item Name</th>
                    <th>Price</th>
                  </tr>
                </thead>
                <tbody>
                  {order.items.map((item, i) => (
                    <tr key={i}>
                      <td>{item.quantity}</td>
                      <td>{item.name}</td>
                      <td>Rs {(item.price * item.quantity).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="oh-footer">
                <div className="oh-totals">
                  <span>Subtotal: Rs {order.subtotal?.toLocaleString()}</span>
                  <span>Delivery: Rs {order.delivery?.toLocaleString()}</span>
                  <span>Tax: Rs {order.tax?.toLocaleString()}</span>
                </div>
                <div className="oh-grand">
                  Total — Rs {order.grandTotal?.toLocaleString()}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default OrderHistory;