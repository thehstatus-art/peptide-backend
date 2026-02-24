import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "./redux/slices/cartSlice";
import axios from "axios";

function OrderConfirmation() {
  const dispatch = useDispatch();
  const location = useLocation();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  const orderData = location.state?.order || null;

  useEffect(() => {
    dispatch(clearCart());
    if (orderData) {
      setOrder(orderData);
    }
    setLoading(false);
  }, [orderData, dispatch]);

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle at 20% 10%, rgba(34,211,238,0.08), transparent 40%), #0a0f1c",
          color: "white",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "Inter, sans-serif",
        }}
      >
        <p>Loading order details...</p>
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 20% 10%, rgba(34,211,238,0.08), transparent 40%), #0a0f1c",
        color: "white",
        padding: "100px 60px",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <Link to="/" style={{ color: "#38bdf8", textDecoration: "none" }}>
        ← Back Home
      </Link>

      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          marginTop: "40px",
        }}
      >
        {/* SUCCESS HEADER */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div style={{ fontSize: "60px", marginBottom: "20px" }}>✅</div>
          <h1 style={{ fontSize: "36px", marginBottom: "10px" }}>
            Order Confirmed!
          </h1>
          <p style={{ color: "#94a3b8", fontSize: "16px" }}>
            Thank you for your purchase. Your order has been successfully placed.
          </p>
        </div>

        {/* ORDER DETAILS */}
        <div
          style={{
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(56,189,248,0.2)",
            borderRadius: "12px",
            padding: "40px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "40px",
              marginBottom: "40px",
            }}
          >
            {/* LEFT SIDE */}
            <div>
              <h3 style={{ color: "#38bdf8", marginBottom: "20px" }}>
                Order Details
              </h3>
              <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                <div>
                  <p style={{ color: "#94a3b8", fontSize: "13px" }}>Order ID</p>
                  <p style={{ fontWeight: "600", fontSize: "16px" }}>
                    #ORD-{Math.random().toString(36).substr(2, 9).toUpperCase()}
                  </p>
                </div>
                <div>
                  <p style={{ color: "#94a3b8", fontSize: "13px" }}>Order Date</p>
                  <p style={{ fontWeight: "600", fontSize: "16px" }}>
                    {new Date().toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
                <div>
                  <p style={{ color: "#94a3b8", fontSize: "13px" }}>Status</p>
                  <p
                    style={{
                      fontWeight: "600",
                      fontSize: "16px",
                      color: "#22d3ee",
                    }}
                  >
                    Processing
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE */}
            <div>
              <h3 style={{ color: "#38bdf8", marginBottom: "20px" }}>
                Shipping Information
              </h3>
              <div style={{ color: "#94a3b8", lineHeight: "1.8" }}>
                <p>Ship to:</p>
                <p style={{ color: "white", fontWeight: "600" }}>
                  {orderData?.shippingAddress || "Address on file"}
                </p>
                <p style={{ marginTop: "15px", fontSize: "13px" }}>
                  Estimated delivery: 5-7 business days
                </p>
              </div>
            </div>
          </div>

          {/* ORDER ITEMS */}
          <div style={{ borderTop: "1px solid rgba(56,189,248,0.1)", paddingTop: "40px" }}>
            <h3 style={{ color: "#38bdf8", marginBottom: "20px" }}>Order Items</h3>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr auto",
                gap: "40px",
              }}
            >
              {/* ITEMS LIST */}
              <div>
                {orderData?.items?.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      paddingBottom: "15px",
                      borderBottom: "1px solid rgba(56,189,248,0.05)",
                      marginBottom: "15px",
                    }}
                  >
                    <div>
                      <p style={{ fontWeight: "600" }}>{item.name}</p>
                      <p
                        style={{
                          color: "#94a3b8",
                          fontSize: "13px",
                          marginTop: "4px",
                        }}
                      >
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <p style={{ fontWeight: "600" }}>
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                      <p
                        style={{
                          color: "#94a3b8",
                          fontSize: "13px",
                          marginTop: "4px",
                        }}
                      >
                        ${item.price.toFixed(2)} each
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* TOTAL SUMMARY */}
              <div
                style={{
                  background: "rgba(56,189,248,0.1)",
                  padding: "20px",
                  borderRadius: "8px",
                  minWidth: "200px",
                  height: "fit-content",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                    paddingBottom: "10px",
                    borderBottom: "1px solid rgba(56,189,248,0.2)",
                  }}
                >
                  <span style={{ color: "#94a3b8" }}>Subtotal:</span>
                  <span>${orderData?.totalAmount?.toFixed(2) || "0.00"}</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "10px",
                  }}
                >
                  <span style={{ color: "#94a3b8" }}>Shipping:</span>
                  <span>FREE</span>
                </div>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    paddingTop: "10px",
                    borderTop: "1px solid rgba(56,189,248,0.2)",
                    fontSize: "18px",
                    fontWeight: "bold",
                  }}
                >
                  <span>Total:</span>
                  <span style={{ color: "#38bdf8" }}>
                    ${orderData?.totalAmount?.toFixed(2) || "0.00"}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* NEXT STEPS */}
        <div
          style={{
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(56,189,248,0.2)",
            borderRadius: "12px",
            padding: "30px",
            marginBottom: "40px",
          }}
        >
          <h3 style={{ marginBottom: "20px" }}>What's Next?</h3>
          <ul
            style={{
              color: "#94a3b8",
              lineHeight: "2",
              listStyle: "none",
              padding: 0,
            }}
          >
            <li>✓ We'll send a confirmation email with your order details</li>
            <li>✓ Your order will be packed and shipped within 24 hours</li>
            <li>✓ You'll receive tracking information via email</li>
            <li>✓ Expected delivery: 5-7 business days</li>
          </ul>
        </div>

        {/* ACTION BUTTONS */}
        <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
          <Link
            to="/"
            style={{
              padding: "14px 40px",
              background: "linear-gradient(90deg,#38bdf8,#22d3ee)",
              border: "none",
              borderRadius: "8px",
              color: "#0f172a",
              textDecoration: "none",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Continue Shopping
          </Link>
          <Link
            to="/orders"
            style={{
              padding: "14px 40px",
              background: "transparent",
              border: "1px solid rgba(56,189,248,0.5)",
              borderRadius: "8px",
              color: "#38bdf8",
              textDecoration: "none",
              fontWeight: "bold",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            View All Orders
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;
