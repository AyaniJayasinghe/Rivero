import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SideCart.css";

function SideCart({ isOpen, onClose }) {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [agreed, setAgreed] = useState(false);

  if (!isOpen) return null;

  const handleCheckout = () => {
    if (agreed) {
      navigate("/checkout");
      onClose();
    }
  };

  const handleViewCart = () => {
    navigate("/cart");
    onClose();
  };

  const progressPercentage = (5500 / 25000) * 100;

  return (
    <div className="sidecart-overlay" onClick={onClose}>
      <div className="sidecart" onClick={(e) => e.stopPropagation()}>
        <div className="sidecart-header">
          <h2>Shopping Cart</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="sidecart-content">
          <div className="shipping-progress">
            <p className="progress-text">Only Rs 19,500.00 away from Free Shipping</p>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
          </div>

          <div className="cart-items">
            <div className="cart-item">
              <div className="item-image">
                <img src="/product.png" alt="Low Rise Linen Pant" />
              </div>

              <div className="item-details">
                <h3>LOW RISE LINEN PANT - WHITE</h3>
                <p className="item-size">Size: S</p>
                <p className="item-price">Rs 5,500.00</p>

                <div className="quantity-control">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>
            </div>
          </div>

          <div className="pickup-info">
            <p>📍 PICKUP AVAILABLE AT THE CULT ORIGINALS</p>
            <p className="ready-time">Usually ready in 2 hours</p>
          </div>

          <div className="free-shipping-notice">
            <p>🚚 Free Shipping For Orders Above LKR 20,000</p>
          </div>

          <div className="order-summary">
            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rs 5,500.00</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>Rs 5,500.00</span>
            </div>
          </div>

          <div className="terms-section">
            <label className="terms-checkbox">
              <input
                type="checkbox"
                checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
              />
              <span>I agree with Terms & Conditions</span>
            </label>
          </div>

          <div className="cart-actions">
            <button
              className="checkout-button"
              onClick={handleCheckout}
              disabled={!agreed}
            >
              CHECKOUT
            </button>
            <button className="view-cart-button" onClick={handleViewCart}>
              VIEW CART
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SideCart;
