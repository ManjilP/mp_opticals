function CartDrawer({
  cart,
  cartOpen,
  setCartOpen,
  removeFromCart,
  updateQuantity,
  openCheckout,
}) {
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      {cartOpen && (
        <div
          className="cart-backdrop"
          onClick={() => setCartOpen(false)}
        />
      )}

      <div className={`cart-drawer ${cartOpen ? "open" : ""}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          {cart.length > 0 && (
            <button
              className="cart-checkout-btn"
              onClick={openCheckout}
            >
              Proceed to Checkout
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <p className="empty-cart">Your cart is empty.</p>
        ) : (
          <>
            <div className="cart-items">
              {cart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-item-info">
                    <div className="cart-item-name">{item.name}</div>
                    <div className="cart-item-sub">{item.subtitle}</div>

                    <div className="cart-item-meta-row">
                      <div className="cart-qty">
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, -1)}
                        >
                          −
                        </button>
                        <span className="cart-qty-value">
                          {item.quantity}
                        </span>
                        <button
                          className="cart-qty-btn"
                          onClick={() => updateQuantity(item.id, 1)}
                        >
                          +
                        </button>
                      </div>

                      <div className="cart-item-price">
                        Nrs {item.price} × {item.quantity} ={" "}
                        <strong>Nrs {item.price * item.quantity}</strong>
                      </div>
                    </div>
                  </div>

                  <button
                    className="cart-remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-subtotal">
                <span>Subtotal</span>
                <strong>Nrs {subtotal}</strong>
              </div>
              <button
                className="cart-checkout-btn"
                onClick={openCheckout}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

export default CartDrawer;
