import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, clearCart } from '../redux/cartSlice'; // ✅ keep only once
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [quantities, setQuantities] = useState(
    cart.reduce((acc, item) => ({ ...acc, [item.id]: item.quantity || 1 }), {})
  );

  const handleQtyChange = (id, delta) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: Math.max(1, (prev[id] || 1) + delta),
    }));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * (quantities[item.id] || 1),
    0
  );

  return (
    <div className="cart-page">
      {cart.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <>
          {/* Left side */}
          <div className="cart-left">
            <h2>My Cart ({cart.length})</h2>

            {cart.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.title} />

                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p>₹{item.price}</p>

                  {/* Quantity controls */}
                  <div className="cart-item-controls">
                    <button
                      className="qty-btn"
                      onClick={() => handleQtyChange(item.id, -1)}
                    >
                      −
                    </button>
                    <span className="qty-value">{quantities[item.id] || 1}</span>
                    <button
                      className="qty-btn"
                      onClick={() => handleQtyChange(item.id, 1)}
                    >
                      +
                    </button>
                  </div>

                  {/* Cart buttons */}
                  <div className="cart-buttons">
                    <button className="secondary-btn">SAVE FOR LATER</button>
                    <button
                      className="secondary-btn"
                      onClick={() => dispatch(removeFromCart(item.id))}
                    >
                      REMOVE
                    </button>
                  </div>

                  {/* Extended warranty */}
                  <div className="extended-warranty">
                    <h4>Extended Warranty for Portable Bluetooth Speaker</h4>
                    <p>Extended Warranty for 1 Year — ₹149 (50% off)</p>
                    <p>
                      Save money on repair and maintenance services with an extra
                      warranty coverage.
                    </p>
                    <button className="add-item-btn">Add Item</button>
                  </div>
                </div>
              </div>
            ))}

            {/* Optional: clear cart button */}
            {cart.length > 0 && (
              <button
                className="clear-cart-btn"
                onClick={() => dispatch(clearCart())}
              >
                Clear Cart
              </button>
            )}
          </div>

          {/* Right side */}
          <div className="cart-right">
            <h3>PRICE DETAILS</h3>

            <div className="price-row">
              <span>Price ({cart.length} item)</span>
              <span>₹{(total * 1.1).toFixed(0)}</span>
            </div>

            <div className="price-row">
              <span>Discount</span>
              <span className="discount">− ₹{(total * 0.1).toFixed(0)}</span>
            </div>

            <div className="price-row">
              <span>Protect Promise Fee</span>
              <span>₹19</span>
            </div>

            <div className="price-row total">
              <span>Total Amount</span>
              <span>₹{(total + 19).toFixed(0)}</span>
            </div>

            <p className="total-savings">
              You will save ₹{(total * 0.1).toFixed(0)} on this order
            </p>

            <button
              className="place-order-btn"
              onClick={() => navigate('/payment')}
            >
              PLACE ORDER
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
