import styles from "./Cart.module.css";

export default function Cart({ cart, removeFromCart, updateQty }) {
  const total = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className={styles.cart}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p className={styles.empty}>Cart is empty</p>
      ) : (
        cart.map((item) => (
          <div key={item.id} className={styles.item}>
            <img src={item.image} alt={item.title} className={styles.image} />
            <div>
              <h4>{item.title}</h4>
              <p>${item.price.toFixed(2)}</p>
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => updateQty(item.id, parseInt(e.target.value))}
                className={styles.qty}
              />
              <button
                onClick={() => removeFromCart(item.id)}
                className={styles.remove}
              >
                Remove
              </button>
            </div>
          </div>
        ))
      )}
      <h3 className={styles.total}>Total: ${total.toFixed(2)}</h3>
    </div>
  );
}
