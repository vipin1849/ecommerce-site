import React, { useState } from "react";
import "./Payment.css";

const Payment = () => {
  const [emailOrMobile, setEmailOrMobile] = useState("");
  const [error, setError] = useState("");

  const handleContinue = () => {
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailOrMobile);
    const isMobile = /^[0-9]{10}$/.test(emailOrMobile);

    if (!isEmail && !isMobile) {
      setError("Please enter a valid Email or Mobile number");
    } else {
      setError("");
      alert("Login successful! Moving to next step...");
    }
  };

  return (
    <div className="payment-container">
      {/* Left section */}
      <div className="payment-left">
        {/* Step 1: Login or Signup */}
        <div className="step active">
          <div className="step-header">
            <span className="step-number">1</span>
            <span className="step-title">LOGIN OR SIGNUP</span>
          </div>
          <div className="step-body">
            <input
              type="text"
              placeholder="Enter Email/Mobile number"
              value={emailOrMobile}
              onChange={(e) => setEmailOrMobile(e.target.value)}
            />
            {error && <p className="error-msg">{error}</p>}
            <p className="terms">
              By continuing, you agree to our <a href="#">Terms of Use</a> and{" "}
              <a href="#">Privacy Policy</a>.
            </p>
            <button className="continue-btn" onClick={handleContinue}>
              CONTINUE
            </button>
          </div>
        </div>

        {/* Step 2: Delivery Address */}
        <div className="step">
          <div className="step-header">
            <span className="step-number">2</span>
            <span className="step-title">DELIVERY ADDRESS</span>
          </div>
        </div>

        {/* Step 3: Order Summary */}
        <div className="step">
          <div className="step-header">
            <span className="step-number">3</span>
            <span className="step-title">ORDER SUMMARY</span>
          </div>
        </div>

        {/* Step 4: Payment Options */}
        <div className="step">
          <div className="step-header">
            <span className="step-number">4</span>
            <span className="step-title">PAYMENT OPTIONS</span>
          </div>
        </div>
      </div>

      {/* Right section */}
      <div className="payment-right">
        <div className="secure-info">
          <p>
            <span className="secure-icon">✔️</span> Safe and Secure Payments.
            Easy returns. 100% Authentic products.
          </p>
          <ul>
            <li>📦 Easily Track Orders, Hassle free Returns</li>
            <li>🔔 Get Relevant Alerts and Recommendations</li>
            <li>⭐ Wishlist, Reviews, Ratings and more.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Payment;
