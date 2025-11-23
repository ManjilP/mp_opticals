// src/pages/AdminPanel.jsx
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, orderBy, query } from "firebase/firestore";

function AdminPanel({ onClose }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const q = query(
          collection(db, "orders"),
          orderBy("createdAt", "desc")
        );
        const snap = await getDocs(q);
        const data = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setOrders(data);
      } catch (e) {
        console.error(e);
        alert("Failed to load orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  return (
    <div className="checkout-backdrop">
      <div className="checkout-page admin-page">
        <button className="checkout-close" onClick={onClose}>
          ✕
        </button>

        <h2>Admin — Orders</h2>

        {loading ? (
          <p>Loading orders...</p>
        ) : orders.length === 0 ? (
          <p>No orders yet.</p>
        ) : (
          <div className="admin-orders-list">
            {orders.map((order) => (
              <div key={order.id} className="admin-order-card">
                <div className="admin-order-header">
                  <strong>{order.name}</strong> · {order.phone}
                </div>

                <div className="admin-order-meta">
                  <span>{order.address}</span>
                  <span>
                    {order.userEmail
                      ? `User: ${order.userEmail}`
                      : "Guest checkout"}
                  </span>
                  <span>
                    {order.createdAt?.toDate
                      ? order.createdAt.toDate().toLocaleString()
                      : "No date"}
                  </span>
                </div>

                <ul className="admin-order-items">
                  {order.items?.map((item, idx) => (
                    <li key={idx}>
                      {item.name} — Nrs {item.price}{" "}
                      {item.quantity ? `(x${item.quantity})` : null}
                    </li>
                  ))}
                </ul>

                <div className="admin-order-footer">
                  <span>Total: Nrs {order.subtotal}</span>
                  <span>
                    {order.paymentMethod} · {order.paymentStatus}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
