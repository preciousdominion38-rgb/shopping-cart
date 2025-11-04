
import styles from "./ProductGrid.module.css";

export default function ProductGrid({ products, addToCart }) {
  return (
    <div className={styles.grid}>
      {products.map((product) => (
        <div key={product.id} className={styles.card}>
          <div className={styles.imageWrapper}>
            <img src={product.image} alt={product.title} loading="lazy" />
          </div>
          <h3>{product.title}</h3>
          <p>${product.price.toFixed(2)}</p>
          <button onClick={() => addToCart(product)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
