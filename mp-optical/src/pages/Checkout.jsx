// src/pages/Checkout.jsx
import { useState } from "react";
import { db } from "../firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

function Checkout({ cart, onOrderPlaced, onClose, user }) {
  const [name, setName] = useState(user?.displayName || "");
  const [phone, setPhone] = useState(user?.phoneNumber || "");
  const [address, setAddress] = useState("");
  const [loadingCOD, setLoadingCOD] = useState(false);
  const [loadingOnline, setLoadingOnline] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
  const formIncomplete = !name || !phone || !address || cart.length === 0;

  const baseOrderData = (paymentMethod, paymentStatus, extra = {}) => ({
    name,
    phone,
    address,
    items: cart,
    subtotal,
    paymentMethod,
    paymentStatus,
    userId: user?.uid || null,
    userEmail: user?.email || null,
    createdAt: serverTimestamp(),
    ...extra,
  });

  // 1) CASH ON DELIVERY
  const handleCOD = async (e) => {
    e.preventDefault();
    if (formIncomplete) return;

    setLoadingCOD(true);
    try {
      await addDoc(collection(db, "orders"), baseOrderData("COD", "pending"));
      onOrderPlaced("COD");
    } catch (err) {
      console.error(err);
      alert("Failed to place COD order. Please try again.");
    } finally {
      setLoadingCOD(false);
    }
  };

  // 2) ONLINE PAYMENT (KHALTI – still mock)
  const handleOnlinePayment = async (e) => {
    e.preventDefault();
    if (formIncomplete) return;

    setLoadingOnline(true);
    try {
      const fakeTransactionId = "KHALTI_TXN_" + Date.now();

      await addDoc(
        collection(db, "orders"),
        baseOrderData("Khalti", "paid", { transactionId: fakeTransactionId })
      );

      onOrderPlaced("Khalti");
    } catch (err) {
      console.error(err);
      alert("Online payment failed. Please try again.");
    } finally {
      setLoadingOnline(false);
    }
  };

  return (
    <div className="checkout-backdrop">
      <div className="checkout-page">
        <button className="checkout-close" onClick={onClose}>
          ✕
        </button>

        <h2>Checkout</h2>

        <form className="checkout-form">
          <label>
            Full Name
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
            />
          </label>

          <label>
            Phone Number
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="98xxxxxxxx"
            />
          </label>

          <label>
            Delivery Address
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Street, city, landmark..."
            />
          </label>

          <h3>Order Summary</h3>
          <ul className="checkout-items">
            {cart.map((item, i) => (
              <li key={i}>
                {item.name} — Nrs {item.price}
              </li>
            ))}
          </ul>

          <div className="checkout-total">Total: Nrs {subtotal}</div>

          <div className="checkout-actions">
            <button
              className="btn-primary"
              disabled={loadingCOD || formIncomplete}
              onClick={handleCOD}
            >
              {loadingCOD ? "Placing COD order..." : "Cash on Delivery"}
            </button>

            <button
              className="btn-secondary"
              disabled={loadingOnline || formIncomplete}
              onClick={handleOnlinePayment}
            >
              {loadingOnline ? "Processing payment..." : "Pay with Khalti (mock)"}
            </button>
          </div>

          <p className="checkout-note">
            Online payment is currently in test mode. No real money will be charged.
          </p>
        </form>
      </div>
    </div>
  );
}

export default Checkout;
