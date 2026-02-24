import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { clearCart } from "./redux/slices/cartSlice";

function Success() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    // Redirect to order confirmation page after 1.5 seconds
    const timer = setTimeout(() => {
      navigate("/order-confirmation");
    }, 1500);

    return () => clearTimeout(timer);
  }, [navigate]);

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
      <div style={{ textAlign: "center" }}>
        <div
          style={{
            fontSize: "80px",
            marginBottom: "20px",
            animation: "spin 1s ease-in-out",
          }}
        >
          ✓
        </div>
        <h1 style={{ fontSize: "32px", marginBottom: "10px" }}>
          Payment Successful!
        </h1>
        <p style={{ color: "#94a3b8" }}>Redirecting to your order details...</p>

        <style>{`
          @keyframes spin {
            0% { transform: scale(0) rotate(0deg); }
            100% { transform: scale(1) rotate(360deg); }
          }
        `}</style>
      </div>
    </div>
  );
}

export default Success;
