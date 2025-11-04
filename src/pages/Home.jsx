import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <motion.div
      style={{
        textAlign: "center",
        marginTop: "5rem",
        color: "white",
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
    >
      <h1 style={{ fontSize: "3rem", marginBottom: "1rem" }}>
        Welcome to <span style={{ color: "#00ffae" }}>NeoShop</span>
      </h1>
      <p style={{ color: "#aaa", marginBottom: "2rem" }}>
        Discover futuristic products with style.
      </p>
      <Link
        to="/shop"
        style={{
          background: "linear-gradient(90deg, #00d4ff, #00ffae)",
          padding: "0.8rem 1.5rem",
          borderRadius: "8px",
          color: "#0f172a",
          fontWeight: "600",
          textDecoration: "none",
        }}
      >
        Start Shopping
      </Link>
    </motion.div>
  );
}
