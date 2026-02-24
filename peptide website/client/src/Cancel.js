import React from "react";
import { Link } from "react-router-dom";

function Cancel() {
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
        padding: "20px",
      }}
    >
      <div style={{ textAlign: "center", maxWidth: "600px" }}>
        <div
          style={{
            fontSize: "80px",
            marginBottom: "20px",
          }}
        >
          ❌
        </div>

        <h1 style={{ fontSize: "36px", marginBottom: "20px" }}>
          Payment Cancelled
        </h1>

        <p style={{ color: "#94a3b8", fontSize: "16px", marginBottom: "30px" }}>
          Your payment has been cancelled. Your cart items are still saved.
          Feel free to review your order and try again.
        </p>

        <div
          style={{
            background: "rgba(15,23,42,0.8)",
            border: "1px solid rgba(56,189,248,0.2)",
            borderRadius: "12px",
            padding: "30px",
            marginBottom: "40px",
          }}
        >
          <p style={{ color: "#94a3b8" }}>
            If you have any questions or need assistance, please contact our
            support team at <strong>support@novapeptidelabs.com</strong>
          </p>
        </div>

        <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
          <Link
            to="/checkout"
            style={{
              display: "inline-block",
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
            Return to Checkout
          </Link>
          <Link
            to="/"
            style={{
              display: "inline-block",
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
            Back Home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Cancel;
