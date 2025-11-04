import { motion } from "framer-motion";
import styles from "./ProductCard.module.css";

export default function ProductCard({ product, addToCart }) {
  return (
    <motion.div
      className={styles.card}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <img src={product.image} alt={product.title} className={styles.image} />
      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.price}>${product.price.toFixed(2)}</p>
      <button
        className={styles.button}
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>
    </motion.div>
  );
}
