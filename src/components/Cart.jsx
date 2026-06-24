function Cart({
  cart,
  total,
  increaseQty,
  decreaseQty,
  removeFromCart,
  placeOrder,
  setView,
}) {
  return (
    <div className="page">
      <h2>Your Cart</h2>

      {cart.length === 0 ? (
        <div className="empty">
          <p>Cart is empty</p>
          <button onClick={() => setView("products")}>
            Shop Now
          </button>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="cart-row">
              <img
                src={item.image}
                className="cart-img"
              />

              <div className="row-name">{item.name}</div>

              <div className="stepper">
                <button
                  onClick={() => decreaseQty(item.id)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  onClick={() => increaseQty(item.id)}
                >
                  +
                </button>
              </div>

              <div className="row-sub">
                ₹{item.price * item.quantity}
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
              >
                X
              </button>
            </div>
          ))}

          <div className="total-bar">
            <strong>Total: ₹{total}</strong>

            <button onClick={placeOrder}>
              Place Order
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;