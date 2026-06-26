import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const [deliveryMethod, setDeliveryMethod] = useState("ship");
  const [saveInfo, setSaveInfo] = useState(false);
  const [newsletter, setNewsletter] = useState(false);

  return (
    <div className="checkout-page">
      <div className="checkout-container">
        <div className="checkout-header">
          <h1>The Cult Original</h1>
        </div>

        <div className="checkout-content">
          <div className="checkout-main">
            {/* Contact Section */}
            <div className="checkout-section">
              <h2>Contact</h2>
              <div className="form-group">
                <input 
                  type="email" 
                  placeholder="Email" 
                  className="form-input"
                />
              </div>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={newsletter}
                  onChange={(e) => setNewsletter(e.target.checked)}
                />
                <span>Email me with news and offers</span>
              </label>
            </div>

            {/* Delivery Section */}
            <div className="checkout-section">
              <h2>Delivery</h2>
              
              <div className="delivery-methods">
                <label className="delivery-method">
                  <input
                    type="radio"
                    name="delivery"
                    value="ship"
                    checked={deliveryMethod === "ship"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                  />
                  <span className="method-label">Ship</span>
                </label>

                <label className="delivery-method">
                  <input
                    type="radio"
                    name="delivery"
                    value="pickup"
                    checked={deliveryMethod === "pickup"}
                    onChange={(e) => setDeliveryMethod(e.target.value)}
                  />
                  <span className="method-label">Pickup</span>
                </label>
              </div>

              {deliveryMethod === "ship" && (
                <div className="shipping-address">
                  <div className="form-row">
                    <div className="form-group">
                      <label>Country/Region</label>
                      <select className="form-input">
                        <option>Sri Lanka</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>First name</label>
                      <input type="text" className="form-input" placeholder="First name" />
                    </div>
                    <div className="form-group">
                      <label>Last name</label>
                      <input type="text" className="form-input" placeholder="Last name" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Address</label>
                    <input type="text" className="form-input" placeholder="Address" />
                  </div>

                  <div className="form-group">
                    <label>Apartment, suite, etc. (optional)</label>
                    <input type="text" className="form-input" placeholder="Apartment, suite, etc." />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>City</label>
                      <input type="text" className="form-input" placeholder="City" />
                    </div>
                    <div className="form-group">
                      <label>Postal code (optional)</label>
                      <input type="text" className="form-input" placeholder="Postal code" />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Phone</label>
                    <input type="tel" className="form-input" placeholder="Phone" />
                  </div>

                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={saveInfo}
                      onChange={(e) => setSaveInfo(e.target.checked)}
                    />
                    <span>Save this information for next time</span>
                  </label>
                </div>
              )}
            </div>

            {/* Shipping Method Section */}
            {deliveryMethod === "ship" && (
              <div className="checkout-section">
                <h2>Shipping method</h2>
                <div className="shipping-option selected">
                  <div className="option-info">
                    <input
                      type="radio"
                      name="shipping"
                      checked
                      readOnly
                    />
                    <div className="option-details">
                      <span className="option-name">Standard</span>
                      <span className="option-time">5-7 business days</span>
                    </div>
                  </div>
                  <span className="option-price">Rs 500.00</span>
                </div>
              </div>
            )}

            {/* Payment Section */}
            <div className="checkout-section">
              <h2>Payment</h2>
              <div className="payment-methods">
                <div className="payment-option selected">
                  <input type="radio" name="payment" checked readOnly />
                  <span>Cash on Delivery</span>
                </div>
                <div className="payment-option">
                  <input type="radio" name="payment" />
                  <span>Credit/Debit Card</span>
                </div>
                <div className="payment-option">
                  <input type="radio" name="payment" />
                  <span>Bank Transfer</span>
                </div>
              </div>
            </div>

            <button className="back-to-cart-button" onClick={() => navigate("/cart")}>
              ← Return to cart
            </button>
          </div>

          {/* Order Summary Sidebar */}
          <div className="order-summary-sidebar">
            <h3>Order Summary</h3>

            <div className="summary-item">
              <div className="item-info">
                <img src="/product.png" alt="Low Rise Linen Pant" />
                <div>
                  <p className="item-name">LOW RISE LINEN PANT - WHITE</p>
                  <p className="item-variant">Size: S</p>
                </div>
              </div>
              <span className="item-price">Rs 5,500.00</span>
            </div>

            <div className="discount-section">
              <input 
                type="text" 
                placeholder="Discount code or gift card" 
                className="discount-input"
              />
              <button className="apply-button">Apply</button>
            </div>

            <div className="summary-totals">
              <div className="total-row">
                <span>Subtotal</span>
                <span>Rs 5,500.00</span>
              </div>
              <div className="total-row">
                <span>Shipping</span>
                <span>Rs 500.00</span>
              </div>
              <div className="total-row final">
                <span>Total</span>
                <span>LKR Rs 6,000.00</span>
              </div>
            </div>

            <button className="complete-order-button">
              Complete order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
