import { useState, useEffect } from "react";
import "./App.css";
import heroImage from "./assets/hero.jpeg";
import logo from "./assets/logo.png";
import productImage from "./assets/product.png";

function App() {
  const [cart, setCart] = useState([]);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const addToCart = (name, price) => {
    setCart([...cart, { name, price }]);
  };

  const products = [
    {
      name: "Noir Dottie Frill Top",
      price: 3000,
      img: productImage,
    },
  ];

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className={`navbar ${scrolled ? "navbar-scrolled" : ""}`}>

        {/* LEFT LINKS */}
        <ul className="nav-links">
          <li>NEW DROP</li>
          <li>SHOP ALL</li>
          <li>CAMPAIGNS</li>
          <li>SALE</li>
        </ul>

        {/* CENTER LOGO */}
        <div className="logo-container">
          <img src={logo} alt="Rivero Logo" className="logo-image" />
        </div>

      </nav>

      {/* HERO SECTION */}
      <section
        className="hero"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="overlay"></div>

        <div className="hero-content">
          <button>SHOP NOW</button>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="section">

        <div className="products">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.img} alt={product.name} />

              <div className="product-info">
                <h3>{product.name}</h3>

                <p>Rs {product.price}.00</p>

                <button
                  onClick={() =>
                    addToCart(product.name, product.price)
                  }
                >
                  Add To Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CART */}
      <section className="cart-section">
        <h2>Your Cart</h2>

        {cart.length === 0 ? (
          <p>No items added.</p>
        ) : (
          cart.map((item, index) => (
            <div className="cart-item" key={index}>
              {item.name} - Rs {item.price}.00
            </div>
          ))
        )}
      </section>

    </div>
  );
}

export default App;