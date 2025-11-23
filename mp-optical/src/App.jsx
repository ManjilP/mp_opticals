import "./App.css";
import { useState, useEffect } from "react";
import ProductCard from "./components/ProductCard";
import CartDrawer from "./components/CartDrawer";
import LoginModal from "./components/LoginModal";
import { logout } from "./firebase";
import Checkout from "./pages/Checkout";
import AdminPanel from "./pages/AdminPanel";

const ADMIN_EMAIL = "your-admin-email@example.com"; // ← change this

function App() {
  // dark mode
  const [darkMode, setDarkMode] = useState(false);

  // auth user (from Google or phone)
  const [user, setUser] = useState(null);

  // cart state (each item now has quantity)
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);

  // login modal state
  const [loginOpen, setLoginOpen] = useState(false);

  // checkout overlay state
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  // admin panel overlay
  const [adminOpen, setAdminOpen] = useState(false);

  // restore theme on first load
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark") {
      setDarkMode(true);
    }
  }, []);

  // sync dark mode with body background
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-body");
    } else {
      document.body.classList.remove("dark-body");
    }
  }, [darkMode]);

  // Add to cart: if product already there, increase quantity
  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
  };

  // Remove whole line from cart
  const removeFromCart = (idToRemove) => {
    setCart((prev) => prev.filter((item) => item.id !== idToRemove));
  };

  // Change quantity by +1 / -1
  const updateQuantity = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0) // remove if qty becomes 0
    );
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (e) {
      console.error(e);
    }
    setUser(null);
  };

  // total items for badge
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Using placeholder images so they always load
  const products = [
    {
      id: 1,
      name: "Orion Square – Tortoise",
      subtitle: "Acetate · Unisex · Blue-light",
      price: 99,
      oldPrice: 129,
      tag: "New",
      hasOldPrice: true,
      image: "https://via.placeholder.com/300x160?text=Orion+Square",
    },
    {
      id: 2,
      name: "Halo Round – Gold",
      subtitle: "Metal · Lightweight · Prescription",
      price: 89,
      oldPrice: null,
      tag: "Best seller",
      hasOldPrice: false,
      image: "https://via.placeholder.com/300x160?text=Halo+Round",
    },
    {
      id: 3,
      name: "Solaris – Matte Black",
      subtitle: "Sunglasses · Polarized",
      price: 79,
      oldPrice: 99,
      tag: "-20%",
      hasOldPrice: true,
      image: "https://via.placeholder.com/300x160?text=Solaris",
    },
    {
      id: 4,
      name: "Pixel Shield – Clear",
      subtitle: "Blue-light only · No prescription",
      price: 59,
      oldPrice: null,
      tag: "Screen safe",
      hasOldPrice: false,
      image: "https://via.placeholder.com/300x160?text=Pixel+Shield",
    },
  ];

  return (
    <div className={`page ${darkMode ? "dark-theme" : ""}`}>
      {/* HEADER */}
      <header className="header">
        <div className="logo">
          <div className="logo-mark">MP</div>
          <span>MP Optical Eyewear</span>
        </div>

        <nav className="nav">
          <a href="#new">New In</a>
          <a href="#men">Men</a>
          <a href="#women">Women</a>
          <a href="#blue-light">Blue Light</a>
          <a href="#sale">Sale</a>
        </nav>

        <div className="header-actions">
          <button className="icon-btn" aria-label="Search">
            🔍
          </button>

          {/* THEME TOGGLE – gradient slider */}
          <button
            className="theme-toggle"
            aria-label="Toggle theme"
            onClick={() =>
              setDarkMode((prev) => {
                const next = !prev;
                localStorage.setItem("theme", next ? "dark" : "light");
                return next;
              })
            }
          >
            <div className="toggle-track">
              <div className="toggle-thumb"></div>
            </div>
          </button>

          <button
            className="icon-btn"
            aria-label="Cart"
            onClick={() => setCartOpen(true)}
          >
            🛒
            {cartItemCount > 0 && (
              <span className="cart-count">{cartItemCount}</span>
            )}
          </button>

          {user ? (
            <>
              {user.photoURL && (
                <img
                  src={user.photoURL}
                  alt={user.displayName || "User"}
                  className="user-avatar"
                />
              )}
              <span className="user-name">
                {user.displayName || user.phoneNumber || "User"}
              </span>

              {/* ADMIN BUTTON – only for admin email */}
              {user.email === ADMIN_EMAIL && (
                <button
                  className="btn-secondary"
                  onClick={() => setAdminOpen(true)}
                >
                  Admin
                </button>
              )}

              <button className="btn-primary" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <button
              className="btn-primary"
              onClick={() => setLoginOpen(true)}
            >
              Sign In
            </button>
          )}

          <button className="icon-btn mobile-menu-btn" aria-label="Menu">
            ☰
          </button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div>
          <div className="hero-badge">
            <span>New</span>
            Ultra-light frames • UV400 lenses
          </div>

          <h1 className="hero-title">
            See clearer, look <span>bolder</span>.
          </h1>

          <p className="hero-subtitle">
            Premium eyewear designed for all-day comfort — from prescription
            frames to blue-light blockers and sunglasses.
          </p>

          <div className="hero-meta">
            <div>
              <strong>48h</strong> dispatch on all orders
            </div>
            <div>
              <strong>Free returns</strong> inside 30 days
            </div>
            <div>
              <strong>Try-at-home</strong> kits available
            </div>
          </div>

          <div className="hero-actions">
            <button className="btn-primary">Shop bestsellers</button>
            <button className="btn-ghost">
              <span>▶</span> Virtual try-on
            </button>
          </div>

          <div className="hero-trust">
            <div className="hero-trust-avatars">
              <span></span>
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div>
              Trusted by 25k+ customers ·<strong> 4.8/5 average rating</strong>
            </div>
          </div>
        </div>

        {/* HERO RIGHT CARD */}
        <div className="hero-card">
          <div className="hero-card-pill">
            <div className="hero-card-pill-dot"></div>
            Live: 132 people are viewing this
          </div>

          <div className="hero-card-main">
            <div className="hero-card-product">
              <div className="lens-image">
                <div className="lens-oval">
                  <div className="lens-bridge"></div>
                </div>
                <div className="lens-shadow"></div>
              </div>

              <div className="hero-card-details">
                <h3>Nova Round – Matte Black</h3>
                <p>
                  Lightweight stainless steel with anti-glare, blue-light filter
                  and scratch-resistant coating.
                </p>

                <div className="chip-row">
                  <div className="chip">Blue-light filter</div>
                  <div className="chip">Ultra-light</div>
                  <div className="chip">Unisex</div>
                </div>

                <div className="price-row">
                  <div>
                    <span className="price-main">Nrs 89</span>
                    <span className="price-old">Nrs 119</span>
                  </div>
                  <div className="rating">★ ★ ★ ★ ★ (1.2k)</div>
                </div>
              </div>
            </div>

            <div className="hero-card-footer">
              <span>Free lens upgrade this week</span>
              <span>Ships from: EU · US · Asia</span>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section" id="categories">
        <div className="section-header">
          <div>
            <h2 className="section-title">Shop by collection</h2>
            <p className="section-subtitle">
              Find the perfect frame based on your lifestyle — office, outdoor,
              screen-heavy days or statement looks.
            </p>
          </div>
          <a href="#all" className="section-link">
            View all collections →
          </a>
        </div>

        <div className="category-grid">
          <article className="category-card">
            <div>
              <div className="category-label">For everyday</div>
              <div className="category-name">Essentials</div>
              <div className="category-meta">
                Minimal frames that go with everything, built for daily use.
              </div>
            </div>
            <div className="category-chip-row">
              <span className="category-chip">Thin metal</span>
              <span className="category-chip">Classic acetate</span>
            </div>
          </article>

          <article className="category-card" id="blue-light">
            <div>
              <div className="category-label">For screens</div>
              <div className="category-name">Blue-Light</div>
              <div className="category-meta">
                Block blue-light while keeping your style sharp during long
                hours.
              </div>
            </div>
            <div className="category-chip-row">
              <span className="category-chip">Developers</span>
              <span className="category-chip">Designers</span>
              <span className="category-chip">Students</span>
            </div>
          </article>

          <article className="category-card" id="sale">
            <div>
              <div className="category-label">Limited time</div>
              <div className="category-name">Seasonal Sale</div>
              <div className="category-meta">
                Up to 40% off selected sunglasses and prescription styles.
              </div>
            </div>
            <div className="category-chip-row">
              <span className="category-chip">Up to 40% off</span>
              <span className="category-chip">Free case</span>
            </div>
          </article>
        </div>
      </section>

      {/* PRODUCT GRID */}
      <section className="section" id="new">
        <div className="section-header">
          <div>
            <h2 className="section-title">New arrivals</h2>
            <p className="section-subtitle">
              Fresh silhouettes dropping this week — limited colours and
              finishes.
            </p>
          </div>
          <a href="#all" className="section-link">
            Browse all products →
          </a>
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />
          ))}
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div>© 2025 MP Optical Eyewear. All rights reserved.</div>

        <div className="footer-links">
          <a href="#">Shipping &amp; returns</a>
          <a href="#">FAQ</a>
          <a href="#">Contact</a>
          <a href="#">Privacy</a>
        </div>
      </footer>

      {/* CART DRAWER */}
      <CartDrawer
        cart={cart}
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
        openCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />

      {/* LOGIN MODAL (GOOGLE + PHONE) */}
      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        onLogin={(u) => {
          setUser(u);
          setLoginOpen(false);
        }}
      />

      {/* CHECKOUT OVERLAY */}
      {checkoutOpen && (
        <Checkout
          cart={cart}
          user={user}
          onOrderPlaced={(method) => {
            if (method === "Khalti") {
              alert("Online payment successful! Order placed.");
            } else {
              alert("COD order placed successfully!");
            }
            setCart([]);
            setCheckoutOpen(false);
          }}
          onClose={() => setCheckoutOpen(false)}
        />
      )}

      {/* ADMIN PANEL OVERLAY */}
      {adminOpen && <AdminPanel onClose={() => setAdminOpen(false)} />}

      {/* required for phone auth reCAPTCHA */}
      <div id="recaptcha-container"></div>
    </div>
  );
}

export default App;
