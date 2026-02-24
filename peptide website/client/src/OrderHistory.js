import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function OrderHistory() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    // For now, show demo orders. In production, fetch from backend
    const demoOrders = [
      {
        id: "ORD-ABC123XYZ",
        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        status: "delivered",
        total: 180.0,
        items: [
          {
            name: "BPC-157",
            quantity: 2,
            price: 50,
          },
          {
            name: "Tesamorelin 10mg",
            quantity: 1,
            price: 60,
          },
        ],
      },
      {
        id: "ORD-DEF456UVW",
        date: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        status: "shipped",
        total: 240.0,
        items: [
          {
            name: "Retatrutide 10mg",
            quantity: 2,
            price: 80,
          },
          {
            name: "GHK-Cu 100mg",
            quantity: 1,
            price: 60,
          },
        ],
      },
      {
        id: "ORD-GHI789RST",
        date: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000),
        status: "delivered",
        total: 120.0,
        items: [
          {
            name: "MOTS-C 10mg",
            quantity: 2,
            price: 60,
          },
        ],
      },
    ];

    setOrders(demoOrders);
    setLoading(false);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case "delivered":
        return "#22d3ee";
      case "shipped":
        return "#38bdf8";
      case "processing":
        return "#fbbf24";
      case "pending":
        return "#f87171";
      case "cancelled":
        return "#94a3b8";
      default:
        return "#94a3b8";
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case "delivered":
        return "✓";
      case "shipped":
        return "📦";
      case "processing":
        return "⏳";
      case "pending":
        return "⏱️";
      case "cancelled":
        return "✕";
      default:
        return "•";
    }
  };

  const filteredOrders = orders.filter((order) => {
    if (filter === "all") return true;
    return order.status === filter;
  });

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

      <div style={{ maxWidth: "1000px", margin: "0 auto", marginTop: "40px" }}>
        <h1 style={{ fontSize: "36px", marginBottom: "40px" }}>Order History</h1>

        {/* FILTER TABS */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginBottom: "40px",
            borderBottom: "1px solid rgba(56,189,248,0.1)",
            paddingBottom: "20px",
          }}
        >
          {["all", "delivered", "shipped", "processing"].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status)}
              style={{
                padding: "8px 20px",
                background:
                  filter === status
                    ? "rgba(56,189,248,0.2)"
                    : "transparent",
                border:
                  filter === status
                    ? "1px solid #38bdf8"
                    : "1px solid rgba(56,189,248,0.2)",
                borderRadius: "8px",
                color: filter === status ? "#38bdf8" : "#94a3b8",
                cursor: "pointer",
                textTransform: "capitalize",
                fontWeight: filter === status ? "600" : "400",
              }}
            >
              {status}
            </button>
          ))}
        </div>

        {/* ORDERS LIST */}
        {loading ? (
          <p style={{ color: "#94a3b8" }}>Loading orders...</p>
        ) : filteredOrders.length === 0 ? (
          <div
            style={{
              background: "rgba(15,23,42,0.8)",
              border: "1px solid rgba(56,189,248,0.2)",
              borderRadius: "12px",
              padding: "60px 40px",
              textAlign: "center",
            }}
          >
            <p style={{ color: "#94a3b8", fontSize: "16px" }}>
              No orders found with status "{filter}"
            </p>
            <Link
              to="/"
              style={{
                marginTop: "20px",
                display: "inline-block",
                color: "#38bdf8",
                textDecoration: "none",
              }}
            >
              Continue Shopping →
            </Link>
          </div>
        ) : (
          <div style={{ display: "grid", gap: "20px" }}>
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                style={{
                  background: "rgba(15,23,42,0.8)",
                  border: "1px solid rgba(56,189,248,0.2)",
                  borderRadius: "12px",
                  padding: "20px",
                  cursor: "pointer",
                  transition: "all 0.2s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#38bdf8";
                  e.currentTarget.style.background = "rgba(15,23,42,0.95)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(56,189,248,0.2)";
                  e.currentTarget.style.background = "rgba(15,23,42,0.8)";
                }}
                onClick={() =>
                  setSelectedOrder(selectedOrder?.id === order.id ? null : order)
                }
              >
                {/* HEADER ROW */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr 1fr 1fr",
                    gap: "20px",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                      Order ID
                    </p>
                    <p style={{ fontWeight: "600", fontSize: "16px" }}>
                      {order.id}
                    </p>
                  </div>

                  <div>
                    <p style={{ color: "#94a3b8", fontSize: "13px" }}>Date</p>
                    <p style={{ fontWeight: "600", fontSize: "16px" }}>
                      {order.date.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>

                  <div>
                    <p style={{ color: "#94a3b8", fontSize: "13px" }}>
                      Status
                    </p>
                    <p
                      style={{
                        fontWeight: "600",
                        fontSize: "16px",
                        color: getStatusColor(order.status),
                      }}
                    >
                      {getStatusIcon(order.status)} {order.status}
                    </p>
                  </div>

                  <div style={{ textAlign: "right" }}>
                    <p style={{ color: "#94a3b8", fontSize: "13px" }}>Total</p>
                    <p style={{ fontWeight: "600", fontSize: "18px" }}>
                      ${order.total.toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* EXPANDED DETAILS */}
                {selectedOrder?.id === order.id && (
                  <div
                    style={{
                      marginTop: "20px",
                      paddingTop: "20px",
                      borderTop: "1px solid rgba(56,189,248,0.1)",
                    }}
                  >
                    <h4 style={{ marginBottom: "15px" }}>Order Items:</h4>
                    {order.items.map((item, index) => (
                      <div
                        key={index}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          paddingBottom: "10px",
                          color: "#94a3b8",
                        }}
                      >
                        <span>
                          {item.name} x{item.quantity}
                        </span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}

                    <div
                      style={{
                        marginTop: "15px",
                        paddingTop: "15px",
                        borderTop: "1px solid rgba(56,189,248,0.1)",
                        display: "flex",
                        gap: "10px",
                      }}
                    >
                      <button
                        style={{
                          padding: "8px 20px",
                          background: "transparent",
                          border: "1px solid rgba(56,189,248,0.3)",
                          borderRadius: "6px",
                          color: "#38bdf8",
                          cursor: "pointer",
                          fontSize: "13px",
                        }}
                      >
                        View Details
                      </button>
                      <button
                        style={{
                          padding: "8px 20px",
                          background: "transparent",
                          border: "1px solid rgba(56,189,248,0.3)",
                          borderRadius: "6px",
                          color: "#38bdf8",
                          cursor: "pointer",
                          fontSize: "13px",
                        }}
                      >
                        Track Shipment
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default OrderHistory;
