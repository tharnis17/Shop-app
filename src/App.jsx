import { useState, useEffect, useMemo } from "react";
import productsData from "./data/products.js";

import Navbar from "./components/Navbar.jsx";
import ProductCard from "./components/ProductCard.jsx";
import Cart from "./components/Cart.jsx";
import Orders from "./components/Orders.jsx";
import Success from "./components/Success.jsx";

import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  const [view, setView] = useState("products");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  // ---------------- Load products ----------------
  useEffect(() => {
    setProducts(productsData);
  }, []);

  // ---------------- LocalStorage ----------------
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    const savedOrders = localStorage.getItem("orders");
    const savedWishlist = localStorage.getItem("wishlist");

    if (savedCart) setCart(JSON.parse(savedCart));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
  }, []);

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem("orders", JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  // ---------------- Cart calculations ----------------
  const { cartCount, total } = useMemo(() => {
    let count = 0;
    let sum = 0;

    for (const item of cart) {
      count += item.quantity;
      sum += item.price * item.quantity;
    }

    return { cartCount: count, total: sum };
  }, [cart]);

  // ---------------- Title ----------------
  useEffect(() => {
    document.title = cartCount ? `MyShop (${cartCount})` : "MyShop";
  }, [cartCount]);

  // ---------------- Wishlist ----------------
  function toggleWishlist(product) {
    setWishlist((prev) =>
      prev.find((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product]
    );
  }

  // ---------------- CART ----------------
  function addToCart(product) {
    const exists = cart.find((i) => i.id === product.id);

    if (exists) {
      setCart((prev) =>
        prev.map((i) =>
          i.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  }

  function increaseQty(id) {
    setCart((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    );
  }

  function decreaseQty(id) {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }

  // ---------------- ORDER ----------------
  function placeOrder() {
    const newOrder = {
      id: orders.length + 1,
      date: new Date().toLocaleString(),
      items: cart,
      total,
    };

    setOrders((prev) => [...prev, newOrder]);
    setCart([]);
    setView("success");
  }

  // ---------------- FILTERING ----------------
  const filteredProducts = products
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      category === "all" ? true : p.category === category
    );

  // ---------------- UI ----------------
  return (
    <div>
      <Navbar cartCount={cartCount} setView={setView} />

      {view === "products" && (
        <>
          {/* SEARCH + FILTER */}
          <div className="filter-bar">
            <input
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All</option>
              <option value="electronics">Electronics</option>
              <option value="fashion">Fashion</option>
              <option value="home">Home</option>
            </select>
          </div>

          <div className="product-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                addToCart={addToCart}
                toggleWishlist={toggleWishlist}
                isWished={wishlist.some(
                  (p) => p.id === product.id
                )}
              />
            ))}
          </div>
        </>
      )}

      {view === "cart" && (
        <Cart
          cart={cart}
          total={total}
          increaseQty={increaseQty}
          decreaseQty={decreaseQty}
          removeFromCart={removeFromCart}
          placeOrder={placeOrder}
          setView={setView}
        />
      )}

      {view === "orders" && (
        <Orders orders={orders} setView={setView} />
      )}

      {view === "success" && (
        <Success setView={setView} />
      )}
    </div>
  );
}

export default App;