import { useState } from "react";
import { useNavigate } from "react-router-dom";
import SideCart from "../components/SideCart";
import "./Cart.css";

function Cart() {
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [showDeliveryForm, setShowDeliveryForm] = useState(false);
  const [isSideCartOpen, setIsSideCartOpen] = useState(false);
  const [district, setDistrict] = useState("");
  const [suburb, setSuburb] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [agreed, setAgreed] = useState(false);

  const districts = ["Colombo", "Gampaha", "Kalutara", "Kandy", "Galle", "Matara", "Jaffna", "Anuradhapura"];

  const suburbs = district === "Colombo" 
    ? ["Akuregoda", "Colombo 01", "Colombo 02", "Colombo 03", "Colombo 04", "Colombo 05"]
    : district === "Gampaha"
    ? ["Negombo", "Gampaha", "Minuwangoda", "Ja-Ela"]
    : [];

  const handleAddShipping = () => {
    if (district && suburb && postalCode) {
      setShowDeliveryForm(false);
    }
  };

  const progressPercentage = (5500 / 25000) * 100;

  return (
    <div className="cart-page">
      <SideCart isOpen={isSideCartOpen} onClose={() => setIsSideCartOpen(false)} />

      <div className="cart-container">
        <button className="back-button" onClick={() => navigate("/")}>
          ← Continue Shopping
        </button>

        <h1 className="cart-title">YOUR CART</h1>

        <button className="open-cart-sidebar-button" onClick={() => setIsSideCartOpen(true)}>
          🛒 View Cart Sidebar
        </button>

        <div className="shipping-progress-banner">
          <p>Only Rs 19,500.00 away from Free Shipping</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
          </div>
        </div>

        <div className="cart-content">
          <div className="cart-items-section">
            <div className="cart-item">
              <div className="item-image">
                <img src="/product.png" alt="Low Rise Linen Pant" />
              </div>

              <div className="item-details">
                <h2>LOW RISE LINEN PANT WHITE</h2>
                <p className="item-price">Rs 5,500.00</p>

                <div className="quantity-control">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>
            </div>

            <div className="delivery-section">
              <h3>For Delivery Partner</h3>
              <p>Please add shipping address details below</p>

              {showDeliveryForm ? (
                <div className="delivery-form">
                  <div className="form-group">
                    <label>District</label>
                    <select value={district} onChange={(e) => { setDistrict(e.target.value); setSuburb(""); }}>
                      <option value="">Please select district</option>
                      {districts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Suburb</label>
                    <select 
                      value={suburb} 
                      onChange={(e) => setSuburb(e.target.value)}
                      disabled={!district}
                    >
                      <option value="">{district ? "Please select suburb" : "Please select district first"}</option>
                      {suburbs.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label>Postal Code</label>
                    <input 
                      type="text" 
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="Postal code"
                    />
                  </div>

                  <div className="form-actions">
                    <button className="add-shipping-button" onClick={handleAddShipping}>
                      ADD SHIPPING
                    </button>
                    <button className="cancel-button" onClick={() => setShowDeliveryForm(false)}>
                      CANCEL
                    </button>
                  </div>
                </div>
              ) : (
                <button className="add-shipping-trigger" onClick={() => setShowDeliveryForm(true)}>
                  + Add Shipping Address
                </button>
              )}
            </div>
          </div>

          <div className="cart-summary">
            <h3>ORDER SUMMARY</h3>

            <div className="summary-item">
              <span>LOW RISE LINEN PANT WHITE</span>
              <span>Rs 5,500.00</span>
            </div>

            <div className="cart-total">
              <div className="total-row">
                <span>Subtotal:</span>
                <span>Rs 5,500.00</span>
              </div>
              <div className="total-row final">
                <span>Total:</span>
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

            <button 
              className="checkout-button" 
              onClick={() => navigate("/checkout")}
              disabled={!agreed}
            >
              PROCEED TO CHECKOUT
            </button>

            <button className="continue-shopping-button" onClick={() => navigate("/")}>
              CONTINUE SHOPPING
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;
