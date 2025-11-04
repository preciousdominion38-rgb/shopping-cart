import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.app}>
      <nav className={styles.nav}>
        <h1 className={styles.logo}>NeoShop</h1>
        <div className={styles.links}>
          <Link to="/">Home</Link>
          <Link to="/shop">Shop</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
      </Routes>
    </div>
  );
}

export default App;

