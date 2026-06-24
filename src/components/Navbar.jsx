function Navbar({ cartCount, setView }) {
  return (
    <div className="navbar">
      <div className="brand" onClick={() => setView("products")}>
        MyShop
      </div>

      <div className="nav-actions">
        <button onClick={() => setView("orders")}>
          Orders
        </button>

        <button onClick={() => setView("cart")}>
          Cart ({cartCount})
        </button>
      </div>
    </div>
  );
}

export default Navbar;