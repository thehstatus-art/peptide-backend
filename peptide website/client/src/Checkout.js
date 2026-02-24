import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "./redux/slices/cartSlice";
import {
  PayPalScriptProvider,
  PayPalButtons,
  FUNDING,
} from "@paypal/react-paypal-js";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

function Checkout() {
  const cartItems = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const total = subtotal;

  if (cartItems.length === 0) {
    return (
      <div style={{ padding: "120px", color: "white" }}>
        Your cart is empty.
      </div>
    );
  }

  const handleStripeCheckout = async () => {
    try {
      const response = await fetch(
        "http://localhost:5001/api/stripe/create-checkout-session",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cartItems }),
        }
      );

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      }
    } catch (error) {
      console.error("Stripe error:", error);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.15), transparent 40%), radial-gradient(circle at 80% 80%, rgba(34,211,238,0.12), transparent 40%), #05080f",
        color: "white",
        padding: "120px 80px",
        fontFamily: "Inter, sans-serif",
        position: "relative",
      }}
    >
      {/* BACK BUTTON */}
      <div
        onClick={() => navigate(-1)}
        style={{
          position: "absolute",
          top: "40px",
          left: "80px",
          cursor: "pointer",
          color: "#38bdf8",
          fontWeight: "600",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <FaArrowLeft />
        Back
      </div>

      <h1 style={{ marginBottom: "60px", fontSize: "42px" }}>
        Secure Checkout
      </h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: "60px",
        }}
      >
        {/* LEFT SIDE — BILLING */}
        <div
          style={{
            background: "rgba(255,255,255,0.04)",
            padding: "50px",
            borderRadius: "24px",
            border: "1px solid rgba(255,255,255,0.08)",
            backdropFilter: "blur(20px)",
            boxShadow: "0 40px 100px rgba(0,0,0,0.7)",
          }}
        >
          <h3 style={{ marginBottom: "30px" }}>Billing Details</h3>

          <input
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <div style={{ display: "flex", gap: "20px" }}>
            <input placeholder="First name" style={inputStyle} />
            <input placeholder="Last name" style={inputStyle} />
          </div>

          <input placeholder="Street address" style={inputStyle} />
          <input placeholder="Town / City" style={inputStyle} />
          <input placeholder="ZIP Code" style={inputStyle} />
        </div>

        {/* RIGHT SIDE — SUMMARY + PAYMENT */}
        <div
          style={{
            background: "linear-gradient(145deg,#0d1117,#111827)",
            padding: "50px",
            borderRadius: "24px",
            border: "1px solid rgba(255,255,255,0.08)",
            boxShadow: "0 50px 120px rgba(0,0,0,0.8)",
          }}
        >
          <h3 style={{ marginBottom: "25px" }}>Your Order</h3>

          {cartItems.map((item) => (
            <div
              key={item.id}
              style={{
                marginBottom: "15px",
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}

          <hr style={{ margin: "30px 0", opacity: 0.2 }} />

          <div style={rowStyle}>
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>

          <div style={rowStyle}>
            <span>Shipping</span>
            <span>Free</span>
          </div>

          <div style={{ ...rowStyle, fontSize: "22px", fontWeight: "700" }}>
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          {/* PAYMENT SECTION */}
          <div style={{ marginTop: "40px" }}>
            <PayPalScriptProvider
              options={{
                "client-id":
                  "AVvGyNu01_70iydxb9owhmMV3MbD7r98_4RJUSG7V83Dr-IDVICIkWSrFq6KoGWao5PFmwv66yUzT8_b",
                currency: "USD",
                intent: "capture",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                {/* PAYPAL GOLD */}
                <PayPalButtons
                  fundingSource={FUNDING.PAYPAL}
                  style={{
                    layout: "vertical",
                    color: "gold",
                    height: 55,
                  }}
                  createOrder={(data, actions) =>
                    actions.order.create({
                      purchase_units: [
                        { amount: { value: total.toFixed(2) } },
                      ],
                    })
                  }
                  onApprove={(data, actions) =>
                    actions.order.capture().then(() => {
                      dispatch(clearCart());
                      navigate("/success");
                    })
                  }
                />

                {/* PAY LATER */}
                <PayPalButtons
                  fundingSource={FUNDING.PAYLATER}
                  style={{
                    layout: "vertical",
                    height: 55,
                  }}
                  createOrder={(data, actions) =>
                    actions.order.create({
                      purchase_units: [
                        { amount: { value: total.toFixed(2) } },
                      ],
                    })
                  }
                  onApprove={(data, actions) =>
                    actions.order.capture().then(() => {
                      dispatch(clearCart());
                      navigate("/success");
                    })
                  }
                />

                {/* STRIPE BUTTON */}
                <button
                  onClick={handleStripeCheckout}
                  style={{
                    width: "100%",
                    padding: "16px",
                    borderRadius: "14px",
                    border: "none",
                    background: "#635bff",
                    color: "white",
                    fontWeight: "600",
                    fontSize: "16px",
                    cursor: "pointer",
                    marginTop: "10px",
                  }}
                >
                  Pay with Debit or Credit Card
                </button>
              </div>
            </PayPalScriptProvider>
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "18px 20px",
  marginBottom: "25px",
  borderRadius: "14px",
  border: "1px solid rgba(255,255,255,0.15)",
  background: "rgba(255,255,255,0.08)",
  color: "white",
  fontSize: "15px",
  backdropFilter: "blur(10px)",
};

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "12px",
};

export default Checkout;