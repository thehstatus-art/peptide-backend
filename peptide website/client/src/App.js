import React, { useEffect, useState } from "react";
import axios from "axios";
import { Routes, Route, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./redux/slices/cartSlice";
import { FaShoppingCart } from "react-icons/fa";
import logo from "./Novapeptidelabs-logo.png";

import Contact from "./Contact";
import Checkout from "./Checkout";
import Success from "./Success";
import Cancel from "./Cancel";
import OrderConfirmation from "./OrderConfirmation";
import OrderHistory from "./OrderHistory";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/success" element={<Success />} />
      <Route path="/cancel" element={<Cancel />} />
      <Route path="/order-confirmation" element={<OrderConfirmation />} />
      <Route path="/orders" element={<OrderHistory />} />
    </Routes>
  );
}

function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const cartTotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  useEffect(() => {
    axios
      .get("http://localhost:5001/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error(err));
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        background:
          "radial-gradient(circle at 20% 10%, rgba(34,211,238,0.1), transparent 40%), #0a0f1c",
        minHeight: "100vh",
        color: "white",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          padding: "30px 60px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* GLOW LOGO */}
        <Link to="/" style={{ textDecoration: "none" }}>
          <div style={{ position: "relative", display: "inline-flex" }}>
            <div
              style={{
                position: "absolute",
                width: "420px",
                height: "420px",
                background:
                  "radial-gradient(circle, rgba(34,211,238,0.6) 0%, rgba(34,211,238,0.2) 40%, transparent 70%)",
                filter: "blur(90px)",
                zIndex: 0,
              }}
            />
            <img
              src={logo}
              alt="NovaPeptide Labs"
              style={{
                height: "220px",
                position: "relative",
                zIndex: 2,
              }}
            />
          </div>
        </Link>

        {/* SEARCH + CART */}
        <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <input
            placeholder="Search compounds..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{
              padding: "12px 18px",
              borderRadius: "50px",
              border: "none",
              outline: "none",
              background: "white",
              color: "#0f172a",
              width: "240px",
              fontSize: "14px",
            }}
          />

          <Link
            to="/checkout"
            style={{
              color: "white",
              textDecoration: "none",
              fontSize: "16px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "rgba(255,255,255,0.05)",
              padding: "12px 20px",
              borderRadius: "14px",
              border: "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(10px)",
            }}
          >
            <FaShoppingCart />
            ${cartTotal.toFixed(2)}
          </Link>
        </div>
      </div>

      {/* HERO */}
      <div style={{ textAlign: "center", padding: "40px 20px 80px 20px" }}>
        <h1
          style={{
            fontSize: "52px",
            background: "linear-gradient(90deg,#38bdf8,#22d3ee)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "20px",
          }}
        >
          Advanced Research Peptides
        </h1>

        <p
          style={{
            color: "#94a3b8",
            fontSize: "18px",
            maxWidth: "650px",
            margin: "0 auto",
          }}
        >
          Pharmaceutical-grade compounds engineered for laboratory precision,
          purity, and research excellence.
        </p>
      </div>

      {/* PRODUCTS */}
      <div
        style={{
          padding: "0 60px 100px 60px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "40px",
        }}
      >
        {filteredProducts.map((product) => (
          <div
            key={product._id}
            style={{
              background: "rgba(255,255,255,0.04)",
              borderRadius: "20px",
              padding: "25px",
              border: "1px solid rgba(255,255,255,0.06)",
              backdropFilter: "blur(20px)",
              boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
            }}
          >
            <img
              src={`http://localhost:5001${product.image}`}
              alt={product.name}
              style={{
                width: "100%",
                height: "240px",
                objectFit: "cover",
                borderRadius: "14px",
              }}
            />

            <h3 style={{ marginTop: "18px" }}>{product.name}</h3>

            <p
              style={{
                color: "#38bdf8",
                fontWeight: "700",
                fontSize: "18px",
              }}
            >
              ${product.price.toFixed(2)}
            </p>

            {/* 🔥 PREMIUM BUTTON */}
            <button
              onClick={() =>
                dispatch(
                  addToCart({
                    id: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1,
                  })
                )
              }
              style={{
                marginTop: "18px",
                width: "100%",
                padding: "15px",
                background: "linear-gradient(90deg,#38bdf8,#22d3ee)",
                border: "none",
                borderRadius: "18px",
                color: "#0f172a",
                fontWeight: "800",
                letterSpacing: "0.5px",
                cursor: "pointer",
                transition: "all 0.3s ease",
                boxShadow: "0 12px 35px rgba(34,211,238,0.35)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform =
                  "translateY(-4px) scale(1.03)";
                e.currentTarget.style.boxShadow =
                  "0 20px 50px rgba(34,211,238,0.55)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform =
                  "translateY(0) scale(1)";
                e.currentTarget.style.boxShadow =
                  "0 12px 35px rgba(34,211,238,0.35)";
              }}
            >
              ADD TO CART
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;